import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chebyshevPsi,
  dirichletPartialSums,
  explicitFormulaPsi,
  FIRST_50_ZEROS,
  findHardyZeros,
  hardyZ,
  zetaEulerMaclaurin,
} from '../src/lib/math.mjs';

test('chebyshevPsi matches exact values for small x', () => {
  // Primes/powers <= 10: 2, 3, 4(2^2), 5, 7, 8(2^3), 9(3^2)
  // => 3*log(2) + 2*log(3) + log(5) + log(7)
  const expected = 3 * Math.log(2) + 2 * Math.log(3) + Math.log(5) + Math.log(7);
  assert.ok(Math.abs(chebyshevPsi(10) - expected) < 1e-12);
});

test('explicitFormulaPsi approximates psi(x) closely under RH and degrades when beta > 0.5', () => {
  let maxErrRh = 0;
  let maxErrOff = 0;
  for (let x = 10.5; x <= 80; x += 1) {
    const exact = chebyshevPsi(x);
    const errRh = Math.abs(explicitFormulaPsi(x, 50, 0.5) - exact);
    const errOff = Math.abs(explicitFormulaPsi(x, 50, 0.85) - exact);
    if (errRh > maxErrRh) maxErrRh = errRh;
    if (errOff > maxErrOff) maxErrOff = errOff;
  }

  assert.ok(maxErrRh < 3.5, `expected tight RH max error, got ${maxErrRh}`);
  assert.ok(maxErrOff > maxErrRh * 1.5, `off-line zero should enlarge max error (${maxErrOff} vs ${maxErrRh})`);
});

test('findHardyZeros locates the first five critical-line zeros accurately', () => {
  const found = findHardyZeros(10, 35, 400);
  assert.equal(found.length, 5);
  for (let i = 0; i < 5; i += 1) {
    assert.ok(
      Math.abs(found[i] - FIRST_50_ZEROS[i]) < 0.03,
      `zero #${i + 1}: got ${found[i]}, expected ${FIRST_50_ZEROS[i]}`
    );
  }
  assert.ok(Math.abs(hardyZ(FIRST_50_ZEROS[0])) < 0.05);
});

test('zetaEulerMaclaurin matches exact values and first non-trivial zero', () => {
  const z2 = zetaEulerMaclaurin(2, 0);
  assert.ok(Math.abs(z2.re - (Math.PI * Math.PI) / 6) < 1e-12);
  assert.ok(Math.abs(z2.im) < 1e-12);

  const z0 = zetaEulerMaclaurin(0, 0);
  assert.ok(Math.abs(z0.re + 0.5) < 1e-11);

  const rho1 = zetaEulerMaclaurin(0.5, FIRST_50_ZEROS[0]);
  assert.ok(rho1.abs < 1e-6, `expected near-zero at rho_1, got ${rho1.abs}`);
});

test('dirichletPartialSums converges toward zeta(s) for Re(s) > 1', () => {
  const trueVal = zetaEulerMaclaurin(1.5, 4.0);
  const s10 = dirichletPartialSums(1.5, 4.0, 10);
  const s300 = dirichletPartialSums(1.5, 4.0, 300);
  const err10 = Math.hypot(s10.re - trueVal.re, s10.im - trueVal.im);
  const err300 = Math.hypot(s300.re - trueVal.re, s300.im - trueVal.im);
  assert.ok(err300 < err10, `expected error to shrink (${err300} vs ${err10})`);
  assert.ok(err300 < 0.08, `expected tight partial sum at N=300, got ${err300}`);
});
