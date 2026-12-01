---
id: thm-no-zeros-on-one
title: Non-vanishing on the boundary line Re(s) = 1
type: thm
status: reading
depends_on:
  - thm-euler-product
  - thm-analytic-continuation
symbols:
  - "\\Lambda(n): von Mangoldt function (\\log p \\text{ if } n = p^k, \\text{ else } 0)"
---

## Intuition

A pole at $s = 1$ plus the non-negative trigonometric identity $3 + 4\cos\theta + \cos 2\theta = 2(1+\cos\theta)^2 \ge 0$ creates a tension: if $\zeta(1 + it)$ vanished, the triple product $|\zeta(\sigma)^3 \zeta(\sigma+it)^4 \zeta(\sigma+2it)|$ would collapse to $0$ as $\sigma \to 1^+$, contradicting the fact that its logarithm is non-negative.

## Statement

For every real $t \ne 0$,

$$\zeta(1 + it) \ne 0.$$

By [[thm-functional-equation]], $\zeta(it) \ne 0$ for all $t \in \mathbb{R}$ as well (since $\zeta(0) = -\frac{1}{2} \ne 0$). Hence every non-trivial zero belongs to the **open** critical strip $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$.

## Proof

- For $\sigma > 1$ and $t \in \mathbb{R}$, show $\log |\zeta(\sigma)^3 \zeta(\sigma + it)^4 \zeta(\sigma + 2it)| \ge 0$. {
  - From [[thm-euler-product]], $\log \zeta(s) = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^s \log n}$ for $\operatorname{Re}(s) > 1$.
  - Taking real parts: $\log|\zeta(\sigma + it)| = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma \log n} \cos(t \log n)$.
  - Combining with weights $3, 4, 1$ gives
    $$\log\!\left|\zeta(\sigma)^3 \zeta(\sigma+it)^4 \zeta(\sigma+2it)\right| = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma \log n}\bigl(3 + 4\cos(t\log n) + \cos(2t\log n)\bigr) \ge 0,$$
    because $\Lambda(n) \ge 0$ and $3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$.
  - Exponentiating yields $|\zeta(\sigma)^3 \zeta(\sigma + it)^4 \zeta(\sigma + 2it)| \ge 1$ for all $\sigma > 1$.
}
- Derive a contradiction if $\zeta(1 + it) = 0$ for some $t \ne 0$. {
  - By [[thm-analytic-continuation]], $\zeta(\sigma)$ has a simple pole at $\sigma = 1$, so $|\zeta(\sigma)|^3 = O((\sigma - 1)^{-3})$ as $\sigma \to 1^+$.
  - If $\zeta(1 + it) = 0$, holomorphy gives $|\zeta(\sigma + it)|^4 = O((\sigma - 1)^4)$ (order at least $4$), while $|\zeta(\sigma + 2it)| = O(1)$ since $1 + 2it \ne 1$.
  - Multiplying gives $|\zeta(\sigma)^3 \zeta(\sigma+it)^4 \zeta(\sigma+2it)| = O(\sigma - 1) \to 0$ as $\sigma \to 1^+$, contradicting $\ge 1$.
}

## Notes

- Todo while reading: check how the quantitative version of this exact trick yields the classical de la Vallée Poussin zero-free region $\sigma > 1 - \frac{c}{\log(|t| + 2)}$, and why $3 + 4\cos\theta + \cos 2\theta$ cannot push past $\sigma = 1$ into the interior of the strip.
- This single theorem is equivalent (via Tauberian / contour methods) to the **Prime Number Theorem** $\psi(x) \sim x$.
