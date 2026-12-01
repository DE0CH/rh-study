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

Holomorphy is always stated **relative to an open set** $\Omega \subset \mathbb{C}$ (or an open neighborhood of a point): $f$ is **holomorphic on $\Omega$** iff it is complex-differentiable at **every** point of $\Omega$. Requiring the difference quotient $(f(z_0 + h) - f(z_0))/h$ to have the same limit as $h \to 0$ from **all complex directions** at every point of an open set is vastly stronger than real differentiability: once complex-differentiable everywhere on $\Omega$, $f$ is automatically infinitely differentiable and locally equal to its Taylor series on $\Omega$.

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set and $f : \Omega \to \mathbb{C}$.

1. $f$ is **complex-differentiable at a point $z_0 \in \Omega$** if the limit
   $$f'(z_0) = \lim_{\substack{h \to 0 \\ h \in \mathbb{C} \setminus \{0\}}} \frac{f(z_0 + h) - f(z_0)}{h}$$
   exists in $\mathbb{C}$.
2. $f$ is **holomorphic on $\Omega$** (written $f \in \mathcal{O}(\Omega)$) if $f$ is complex-differentiable at **every** point $z_0 \in \Omega$.
3. $f$ is **holomorphic at a point $z_0$** if there exists an **open neighborhood** $U \ni z_0$ on which $f$ is holomorphic (i.e. complex-differentiable at every point of $U$, not merely at $z_0$ alone).
4. $f$ is **entire** if $f$ is holomorphic on all of $\mathbb{C}$.

## Equivalent characterizations

- **Cauchy–Riemann equations:** Writing $z = x + iy$ and $f = u + iv$, $f$ is holomorphic on $\Omega$ iff $u, v$ are real-differentiable (in fact $C^1$) on $\Omega$ and satisfy
  $$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x} \qquad \left(\text{equivalently } \frac{\partial f}{\partial \bar z} = 0\right).$$
- **Complex analyticity (power series):** $f$ is holomorphic on $\Omega$ iff for every $z_0 \in \Omega$, there exists $r > 0$ with [[def-open-disc|open disc]] $D(z_0, r) \subset \Omega$ such that $f(z) = \sum_{n=0}^\infty a_n (z - z_0)^n$ converges for all $z \in D(z_0, r)$, with $a_n = f^{(n)}(z_0)/n!$.
- **Uniform limits:** By Morera's theorem / Cauchy's integral formula, a locally uniform limit of functions holomorphic on $\Omega$ is holomorphic on $\Omega$ (used in [[def-zeta-dirichlet]] to show $\sum_{n=1}^\infty n^{-s}$ is holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$).

## Notes

- **Why the open-neighborhood quantifier matters:** Complex-differentiability at a single point is strictly weaker than holomorphy at that point. For example, $f(z) = |z|^2 = z\bar{z}$ has $\frac{f(h) - f(0)}{h} = \bar{h} \to 0$, so $f$ is complex-differentiable at $z = 0$, yet fails the Cauchy–Riemann equations at every $z \ne 0$—hence $f$ is **not** holomorphic at $0$ (nor on any open set).
- Why complex analysis feels so different from real analysis: holomorphy on an open set implies local power-series expansion, which immediately drives [[thm-identity-complex]] (rigidity and uniqueness of analytic continuation).
- Examples in these notes: $\sum_{n=1}^\infty n^{-s}$ is holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ ([[def-zeta-dirichlet]]); the completed zeta function $\xi(s)$ is **entire** ([[def-completed-xi]]).
