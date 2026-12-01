---
id: def-holomorphic
title: Holomorphic (and entire) function
type: def
status: verified
depends_on: []
symbols:
  - "f'(z_0): complex derivative \\lim_{h \\to 0} \\frac{f(z_0+h)-f(z_0)}{h}"
  - "\\mathcal{O}(\\Omega): ring of holomorphic functions on an open set \\Omega \\subset \\mathbb{C}"
---

## Intuition

A **holomorphic** function is complex-differentiable on an open set. Requiring the difference quotient $(f(z_0 + h) - f(z_0))/h$ to have the same limit as $h \to 0$ from **all complex directions** (not just left and right on $\mathbb{R}$) is vastly stronger than real differentiability: once complex-differentiable once on an open set, $f$ is automatically infinitely differentiable and locally equal to its Taylor series.

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set and $f : \Omega \to \mathbb{C}$.

1. $f$ is **complex-differentiable at $z_0 \in \Omega$** if the limit
   $$f'(z_0) = \lim_{\substack{h \to 0 \\ h \in \mathbb{C} \setminus \{0\}}} \frac{f(z_0 + h) - f(z_0)}{h}$$
   exists in $\mathbb{C}$.
2. $f$ is **holomorphic on $\Omega$** (written $f \in \mathcal{O}(\Omega)$) if $f$ is complex-differentiable at every point $z_0 \in \Omega$.
3. $f$ is **entire** if $f$ is holomorphic on all of $\mathbb{C}$.

## Proof

- **Equivalent characterizations (classical Cauchy–Goursat / Taylor theory, refresher):** {
  - *Cauchy–Riemann equations:* Writing $z = x + iy$ and $f = u + iv$, $f$ is holomorphic on $\Omega$ iff $u, v$ are real-differentiable (in fact $C^1$) and satisfy
    $$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x} \qquad \left(\text{equivalently } \frac{\partial f}{\partial \bar z} = 0\right).$$
  - *Complex analyticity (power series):* $f$ is holomorphic on $\Omega$ iff around every $z_0 \in \Omega$ there is a disc $D(z_0, r) \subset \Omega$ on which $f(z) = \sum_{n=0}^\infty a_n (z - z_0)^n$ converges, with $a_n = f^{(n)}(z_0)/n!$.
  - *Uniform limits:* By Morera's theorem / Cauchy's integral formula, a locally uniform limit of holomorphic functions is holomorphic (used in [[def-zeta-dirichlet]] to prove $\sum n^{-s}$ is holomorphic on $\operatorname{Re}(s) > 1$).
}

## Notes

- Why complex analysis feels so different from real analysis: holomorphy implies local power-series expansion, which immediately drives [[thm-identity-complex]] (rigidity and uniqueness of analytic continuation).
- Examples in these notes: $\sum_{n=1}^\infty n^{-s}$ is holomorphic on $\{\operatorname{Re}(s) > 1\}$ ([[def-zeta-dirichlet]]); the completed zeta function $\xi(s)$ is **entire** ([[def-completed-xi]]).
