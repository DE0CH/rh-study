---
id: def-zeta-dirichlet
title: Dirichlet series definition of ζ(s)
type: def
status: verified
depends_on:
  - def-holomorphic
symbols:
  - "s = \\sigma + it: complex variable with \\sigma, t \\in \\mathbb{R}"
---

## Intuition

For real $s > 1$, $\zeta(s) = \sum_{n=1}^\infty n^{-s}$ is the $p$-series from calculus. Allowing $s = \sigma + it \in \mathbb{C}$ turns it into an analytic function on the half-plane $\sigma > 1$, where the series converges absolutely and encodes multiplicative arithmetic via [[thm-euler-product]].

## Statement

For $s = \sigma + it \in \mathbb{C}$ with $\sigma = \operatorname{Re}(s) > 1$, the **Riemann zeta function** is defined by the Dirichlet series

$$\zeta(s) = \sum_{n=1}^{\infty} n^{-s} = \sum_{n=1}^{\infty} e^{-s \log n}.$$

## Well-definedness (convergence & holomorphy)

- The series converges absolutely and uniformly on every half-plane $\operatorname{Re}(s) \ge 1 + \delta$ ($\delta > 0$). {
  - Since $|n^{-s}| = |e^{-(\sigma + it)\log n}| = n^{-\sigma} \le n^{-(1+\delta)}$, the Weierstrass M-test applies against $\sum_{n=1}^\infty n^{-(1+\delta)} < \infty$.
}
- Each term $s \mapsto n^{-s}$ is entire, so uniform convergence on compact subsets of $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ implies $\zeta(s)$ is holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ and may be differentiated termwise. {
  - In particular, $\zeta'(s) = -\sum_{n=1}^\infty (\log n)\, n^{-s}$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$.
}

## Notes

- At $s = 1$ the series is the harmonic series and diverges; the pole at $s = 1$ is simple with residue $1$ (see [[thm-analytic-continuation]] and [[def-riemann-zeta]]).
- This half-plane series alone cannot even state [[conj-riemann-hypothesis]]: the critical strip $0 < \operatorname{Re}(s) < 1$ lies outside $\operatorname{Re}(s) > 1$, which is why the global definition [[def-riemann-zeta]] requires meromorphic continuation.
