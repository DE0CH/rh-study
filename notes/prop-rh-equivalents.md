---
id: prop-rh-equivalents
title: Equivalent formulations of the Riemann Hypothesis
type: prop
status: reading
depends_on:
  - conj-riemann-hypothesis
  - thm-explicit-formula
symbols:
  - "\\pi(x): prime counting function \\#\\{p \\le x\\}"
  - "\\operatorname{Li}(x): logarithmic integral \\int_2^x \\frac{dt}{\\log t}"
  - "M(x): Mertens function \\sum_{n \\le x} \\mu(n)"
---

## Intuition

Because [[conj-riemann-hypothesis]] is a statement about where a complex analytic function vanishes, it translates into wildly different domains—prime counting error bounds, cancellation of the Möbius function, positivity of quadratic forms, and elementary divisor-sum inequalities. Keeping these equivalences side-by-side clarifies what any purported proof actually has to establish.

## Statement

The following statements are each **equivalent** to [[conj-riemann-hypothesis]]:

1. **Chebyshev error bound (von Koch 1901):**
   $$\psi(x) = x + O\!\left(x^{1/2}\log^2 x\right) \qquad (x \ge 2).$$
2. **Prime counting error bound:**
   $$\pi(x) = \operatorname{Li}(x) + O\!\left(x^{1/2}\log x\right) \qquad (x \ge 2).$$
3. **Möbius cancellation (Littlewood 1912):** for every $\varepsilon > 0$,
   $$M(x) = \sum_{n \le x} \mu(n) = O_\varepsilon\!\left(x^{1/2 + \varepsilon}\right).$$
4. **Li's criterion (1997):** for every $n \ge 1$,
   $$\lambda_n = \sum_{\rho} \left[1 - \left(1 - \frac{1}{\rho}\right)^n\right] \ge 0.$$
5. **Weil's explicit positivity criterion:** the Weil distribution $W(f * \tilde{f}) \ge 0$ for every compactly supported smooth test function $f$ on $\mathbb{R}_+^\times$.

## Proof

- (RH $\iff$ 1 $\iff$ 2): Forward direction follows from [[thm-explicit-formula]] using the Riemann–von Mangoldt zero count $N(T) \sim \frac{T}{2\pi}\log\frac{T}{2\pi e}$ and partial summation from $\psi(x)$ to $\pi(x)$. {
  - Reverse direction: if $\psi(x) = x + O(x^{1/2+\varepsilon})$, then $-\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s-1} = s \int_1^\infty (\psi(x) - x) x^{-s-1}\,dx$ converges and defines a function holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > \frac{1}{2}\}$, forbidding poles of $\zeta'/\zeta$ (hence zeros of $\zeta$) in that half-plane.
}
- (RH $\iff$ 3): Uses the identity $1/\zeta(s) = \sum_{n=1}^\infty \mu(n) n^{-s} = s \int_1^\infty M(x) x^{-s-1}\,dx$. {
  - If $M(x) = O(x^{1/2+\varepsilon})$, the integral extends $1/\zeta(s)$ to a function holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > \frac{1}{2}\}$, so $\zeta(s) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > \frac{1}{2}$.
  - The converse (RH $\implies M(x) = O(x^{1/2+\varepsilon})$) is much subtler: it requires Lindelöf-type bounds for $1/\zeta(s)$ on vertical lines under RH.
}
- (RH $\iff$ 4 & 5): Deferred to separate notes once we see which formulation a proof attempt targets. {
  - Notice that (4) and (5) are pure **positivity** criteria—the standard entry point for spectral / Hilbert–Pólya and arithmetic-geometry approaches.
}
