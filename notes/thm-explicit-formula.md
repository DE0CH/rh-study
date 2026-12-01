---
id: thm-explicit-formula
title: Riemann–von Mangoldt explicit formula for ψ(x)
type: thm
status: reading
depends_on:
  - conj-riemann-hypothesis
  - thm-analytic-continuation
  - thm-euler-product
symbols:
  - "\\psi(x): Chebyshev prime-power counting function \\sum_{n \\le x} \\Lambda(n)"
  - "\\psi_0(x): normalized step function \\tfrac{1}{2}(\\psi(x^+) + \\psi(x^-))"
---

## Intuition

This is the bridge from complex analysis back to the primes. Applying Perron's contour integral to $-\zeta'(s)/\zeta(s)$ and pushing the vertical contour to the left picks up a main term $x$ from the pole at $s = 1$, and an oscillatory wave $-x^\rho / \rho$ from **each non-trivial zero $\rho = \beta + i\gamma$**. Since $|x^\rho| = x^\beta$, the largest real part $\beta$ directly dictates the size of the error $\psi(x) - x$.

## Statement

For every real $x > 1$,

$$\psi_0(x) = x - \sum_{\rho} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log\!\left(1 - x^{-2}\right),$$

where $\psi_0(x) = \frac{1}{2}(\psi(x^+) + \psi(x^-))$ and the sum over non-trivial zeros $\rho$ is taken symmetrically as $\lim_{T \to \infty} \sum_{|\operatorname{Im}(\rho)| < T} \frac{x^\rho}{\rho}$.

## Proof

- Start from the logarithmic derivative identity $-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \Lambda(n) n^{-s}$ ([[thm-euler-product]]) and apply truncated Perron's formula. {
  - For $c > 1$, $\psi_0(x) = \frac{1}{2\pi i} \int_{c - i\infty}^{c + i\infty} \left(-\frac{\zeta'(s)}{\zeta(s)}\right) \frac{x^s}{s}\,ds$.
  - Truncating to $[c - iT, c + iT]$ introduces a quantitative error controlled by how close $x$ is to a prime power.
}
- Shift the vertical contour left to $\operatorname{Re}(s) = -M$ (avoiding trivial zeros and choosing horizontal heights $T$ between zeros) and collect residues. {
  - At $s = 1$: simple pole of $-\zeta'(s)/\zeta(s)$ with residue $+1$ gives residue $x$.
  - At each non-trivial zero $\rho$ (multiplicity $m_\rho$): simple pole of $-\zeta'(s)/\zeta(s)$ with residue $-m_\rho$ gives $-m_\rho \frac{x^\rho}{\rho}$.
  - At $s = 0$: simple pole of $1/s$ gives $-\zeta'(0)/\zeta(0) = -\log(2\pi)$.
  - At trivial zeros $s = -2k$ ($k \ge 1$): residues $-\frac{x^{-2k}}{-2k}$ sum to $-\frac{1}{2}\log(1 - x^{-2})$.
}
- Bound the horizontal and far-left contour integrals as $T \to \infty$ and $M \to \infty$. {
  - Requires zero-density / vertical spacing estimates for $N(T)$ to find good heights $T$ where $|\zeta'(\sigma + iT)/\zeta(\sigma + iT)| = O(\log^2 T)$. (Details to be split into separate lemmas when auditing Perron steps.)
}

## Notes

- Interactive check: open the **Toys** tab → **Explicit Formula** to vary the number of zeros $N$ up to $50$ and test what happens when one zero moves off $\beta = \frac{1}{2}$.
- Notice the dual role of $\rho = \beta + i\gamma$: $\beta$ controls the **amplitude** ($x^\beta$), while $\gamma$ controls the **log-frequency** ($\cos(\gamma \log x)$).
