/**
 * Pure numerical routines for interactive Riemann Hypothesis study toys.
 * No external runtime dependencies; deterministic and unit-tested.
 */

/**
 * First 50 imaginary parts gamma_n of the non-trivial zeros rho_n = 1/2 + i*gamma_n
 * of zeta(s) (Odlyzko / LMFDB, rounded to 9 decimal places).
 */
export const FIRST_50_ZEROS = [
  14.134725142, 21.022039639, 25.010857580, 30.424876126, 32.935061588,
  37.586178159, 40.918719012, 43.327073281, 48.005150881, 49.773832478,
  52.970321478, 56.446247697, 59.347044003, 60.831778525, 65.112544048,
  67.079810529, 69.546401711, 72.067157674, 75.704690699, 77.144840069,
  79.337375020, 82.910380854, 84.735492981, 87.425274613, 88.809111208,
  92.491899271, 94.651344041, 95.870634228, 98.831194218, 101.317851006,
  103.725538040, 105.446623052, 107.168611184, 111.029535543, 111.874659177,
  114.320220915, 116.226680321, 118.790782866, 121.370125002, 122.946829294,
  124.256818554, 127.516683880, 129.578704200, 131.087688531, 133.497737203,
  134.756509753, 138.116042055, 139.736208952, 141.123707404, 143.111845808,
];

/**
 * Exact Chebyshev prime-power counting function psi(x) = sum_{p^k <= x} log(p).
 */
export function chebyshevPsi(x) {
  if (x < 2) return 0;
  const limit = Math.floor(x);
  const isComposite = new Uint8Array(limit + 1);
  let total = 0;

  for (let p = 2; p <= limit; p += 1) {
    if (isComposite[p]) continue;
    const logP = Math.log(p);
    for (let pk = p; pk <= limit; pk *= p) {
      total += logP;
    }
    if (p * p <= limit) {
      for (let m = p * p; m <= limit; m += p) {
        isComposite[m] = 1;
      }
    }
  }
  return total;
}

/**
 * Contribution of a conjugate pair {beta + i*gamma, beta - i*gamma} to
 * - (x^rho / rho + x^{bar(rho)} / bar(rho)) in the explicit formula.
 */
export function zeroPairContribution(x, beta, gamma) {
  const logX = Math.log(x);
  const amp = Math.pow(x, beta);
  const denom = beta * beta + gamma * gamma;
  const c = Math.cos(gamma * logX);
  const s = Math.sin(gamma * logX);
  // 2 * Re( x^{beta + i*gamma} / (beta + i*gamma) )
  return (2 * amp * (beta * c + gamma * s)) / denom;
}

/**
 * Truncated Riemann-von Mangoldt explicit formula approximation for psi(x)
 * using the first `numZeros` conjugate pairs of non-trivial zeros.
 *
 * Optional `perturbationBeta` moves the first zero pair off the critical line
 * (and adds its functional-equation reflection 1 - beta if beta != 0.5,
 * preserving xi(s) = xi(1-s)) so the user can directly observe how an off-line
 * zero quadruple destroys the O(x^{1/2}) error bound.
 */
export function explicitFormulaPsi(x, numZeros = 20, perturbationBeta = 0.5) {
  if (x <= 1) return 0;
  const n = Math.max(0, Math.min(numZeros, FIRST_50_ZEROS.length));
  let zeroSum = 0;

  for (let i = 0; i < n; i += 1) {
    const gamma = FIRST_50_ZEROS[i];
    if (i === 0 && Math.abs(perturbationBeta - 0.5) > 1e-9) {
      // Replace rho_1 = 1/2 +- i*gamma_1 with a functional-equation symmetric
      // quadruple of simple zeros {beta +- i*gamma_1, (1-beta) +- i*gamma_1}.
      zeroSum += zeroPairContribution(x, perturbationBeta, gamma);
      zeroSum += zeroPairContribution(x, 1 - perturbationBeta, gamma);
    } else {
      zeroSum += zeroPairContribution(x, 0.5, gamma);
    }
  }

  const trivial = -Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x));
  return x - zeroSum + trivial;
}

/**
 * Asymptotic Riemann-Siegel theta function theta(t) for t >= 1:
 *   theta(t) = arg(Gamma(1/4 + i*t/2)) - (t/2)*log(pi)
 * Stirling expansion accurate to < 1e-8 for t >= 6.
 */
export function riemannSiegelTheta(t) {
  if (t <= 0) return 0;
  return (
    (t / 2) * Math.log(t / (2 * Math.PI)) -
    t / 2 -
    Math.PI / 8 +
    1 / (48 * t) +
    7 / (5760 * Math.pow(t, 3)) +
    31 / (80640 * Math.pow(t, 5))
  );
}

/**
 * Riemann-Siegel formula for Hardy's real-valued function
 *   Z(t) = exp(i * theta(t)) * zeta(1/2 + i*t).
 * Z(t) is real for real t, |Z(t)| = |zeta(1/2 + i*t)|, and every sign change
 * of Z(t) proves a zero of zeta(s) on the critical line Re(s) = 1/2.
 * Includes the leading C_0(p) remainder term for crisp accuracy across t >= 10.
 */
export function hardyZ(t) {
  const absT = Math.abs(t);
  if (absT < 1) return -0.5;

  const theta = riemannSiegelTheta(absT);
  const a = Math.sqrt(absT / (2 * Math.PI));
  const N = Math.floor(a);
  const p = a - N;

  let mainSum = 0;
  for (let n = 1; n <= N; n += 1) {
    mainSum += Math.cos(theta - absT * Math.log(n)) / Math.sqrt(n);
  }
  mainSum *= 2;

  // Leading Riemann-Siegel remainder term (-1)^{N-1} * (t/(2*pi))^{-1/4} * Psi(p)
  const psi = Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / Math.cos(2 * Math.PI * p);
  const sign = (N - 1) % 2 === 0 ? 1 : -1;
  const remainder = sign * Math.pow(absT / (2 * Math.PI), -0.25) * psi;

  return mainSum + remainder;
}

/**
 * Find sign-change brackets of Hardy's Z(t) on [tMin, tMax] and refine via bisection.
 */
export function findHardyZeros(tMin, tMax, steps = 400) {
  const zeros = [];
  const dt = (tMax - tMin) / steps;
  let prevT = tMin;
  let prevZ = hardyZ(prevT);

  for (let i = 1; i <= steps; i += 1) {
    const currT = tMin + i * dt;
    const currZ = hardyZ(currT);
    if (prevZ === 0) {
      zeros.push(prevT);
    } else if (prevZ * currZ < 0) {
      let lo = prevT;
      let hi = currT;
      let zlo = prevZ;
      for (let iter = 0; iter < 32; iter += 1) {
        const mid = 0.5 * (lo + hi);
        const zmid = hardyZ(mid);
        if (zlo * zmid <= 0) {
          hi = mid;
        } else {
          lo = mid;
          zlo = zmid;
        }
      }
      zeros.push(0.5 * (lo + hi));
    }
    prevT = currT;
    prevZ = currZ;
  }
  return zeros;
}

/**
 * Compute partial sums S_k(s) = sum_{n=1}^k n^{-s} for k = 1..N, where s = sigma + i*t.
 * Returns array of { n, re, im, termMag } plus the final value.
 */
export function dirichletPartialSums(sigma, t, N) {
  const count = Math.max(1, Math.min(2000, Math.floor(N)));
  const points = [];
  let re = 0;
  let im = 0;

  for (let n = 1; n <= count; n += 1) {
    const logN = Math.log(n);
    const mag = Math.exp(-sigma * logN);
    const angle = -t * logN;
    re += mag * Math.cos(angle);
    im += mag * Math.sin(angle);
    points.push({ n, re, im, termMag: mag });
  }

  return {
    points,
    re,
    im,
    abs: Math.hypot(re, im),
    lastTermMag: points[points.length - 1].termMag,
  };
}

// Complex arithmetic helpers for Euler-Maclaurin evaluation of zeta(s)
function cAdd(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}
function cMul(a, b) {
  return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
}
function cDiv(a, b) {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
}
function cPowRealBase(base, expRe, expIm) {
  const ln = Math.log(base);
  const mag = Math.exp(expRe * ln);
  const ang = expIm * ln;
  return [mag * Math.cos(ang), mag * Math.sin(ang)];
}

// B_{2k} / (2k)! for k = 1..6
const BERNOULLI_OVER_FACT = [
  1 / 12,          // B_2 / 2!
  -1 / 720,        // B_4 / 4!
  1 / 30240,       // B_6 / 6!
  -1 / 1209600,    // B_8 / 8!
  1 / 47900160,    // B_10 / 10!
  -691 / 1307674368000, // B_12 / 12!
];

/**
 * High-accuracy evaluation of zeta(sigma + i*t) via Euler-Maclaurin summation
 * (valid for all s != 1, accurate to < 1e-10 for |t| <= 40, sigma >= -1).
 */
export function zetaEulerMaclaurin(sigma, t) {
  if (Math.abs(sigma - 1) < 1e-12 && Math.abs(t) < 1e-12) {
    return { re: NaN, im: NaN, abs: Infinity };
  }
  const M = 24;
  let sum = [0, 0];
  for (let n = 1; n < M; n += 1) {
    sum = cAdd(sum, cPowRealBase(n, -sigma, -t));
  }

  // M^{1-s} / (s - 1)
  const m1ms = cPowRealBase(M, 1 - sigma, -t);
  sum = cAdd(sum, cDiv(m1ms, [sigma - 1, t]));

  // 0.5 * M^{-s}
  const mms = cPowRealBase(M, -sigma, -t);
  sum = cAdd(sum, [0.5 * mms[0], 0.5 * mms[1]]);

  // Bernoulli correction terms: sum_{k=1}^6 (B_{2k}/(2k)!) * s(s+1)...(s+2k-2) * M^{-s-2k+1}
  let rising = [sigma, t]; // starts at s for k=1
  const invM2 = 1 / (M * M);
  let mFactor = [mms[0] / M, mms[1] / M]; // M^{-s - 1} for k=1

  for (let k = 1; k <= BERNOULLI_OVER_FACT.length; k += 1) {
    if (k > 1) {
      rising = cMul(rising, [sigma + 2 * k - 3, t]);
      rising = cMul(rising, [sigma + 2 * k - 2, t]);
      mFactor = [mFactor[0] * invM2, mFactor[1] * invM2];
    }
    const c = BERNOULLI_OVER_FACT[k - 1];
    const prod = cMul(rising, mFactor);
    sum = cAdd(sum, [c * prod[0], c * prod[1]]);
  }

  return { re: sum[0], im: sum[1], abs: Math.hypot(sum[0], sum[1]) };
}
