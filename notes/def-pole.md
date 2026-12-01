---
id: def-pole
title: Pole (and simple pole) of a complex function
type: def
status: verified
depends_on:
  - def-isolated-singularity
  - def-holomorphic
  - def-open-disc
symbols:
  - "m \\ge 1: order (multiplicity) of a pole"
---

## Intuition

A **pole** is the tamest kind of blow-up a complex function can have at an [[def-isolated-singularity|isolated singularity]] $z_0$: $|f(z)| \to +\infty$ at a finite integer power rate $|z - z_0|^{-m}$ (unlike an essential singularity such as $e^{1/z}$, which oscillates wildly). Multiplying $f(z)$ by $(z - z_0)^m$ completely removes the singularity and leaves a nonzero holomorphic function on $D(z_0, r)$. A **simple pole** is the case $m = 1$.

## Statement

Let $z_0 \in \mathbb{C}$ be an [[def-isolated-singularity|isolated singularity]] of $f$, so there exists $r > 0$ such that $f$ is [[def-holomorphic|holomorphic]] on $D^*(z_0, r)$ with unique Laurent expansion

$$f(z) = \sum_{n=-\infty}^{\infty} a_n (z - z_0)^n \qquad \forall z \in D^*(z_0, r).$$

1. For an integer $m \ge 1$, $z_0$ is a **pole of $f$ of order $m$** if $a_{-m} \ne 0$ and $a_n = 0$ for all integers $n < -m$; equivalently,
   $$f(z) = \frac{a_{-m}}{(z - z_0)^m} + \cdots + \frac{a_{-1}}{z - z_0} + \sum_{n=0}^{\infty} a_n (z - z_0)^n \qquad \forall z \in D^*(z_0, r).$$
2. $z_0$ is a **pole of $f$** if there exists an integer $m \ge 1$ such that $z_0$ is a pole of $f$ of order $m$.
3. $z_0$ is a **simple pole of $f$** if $z_0$ is a pole of $f$ of order $m = 1$ (i.e. $a_{-1} \ne 0$ and $a_n = 0$ for all integers $n \le -2$).
4. The finite sum $\sum_{k=1}^{m} a_{-k}(z - z_0)^{-k}$ is the **principal part** of $f$ at $z_0$, and $a_{-1} = \operatorname{Res}_{z = z_0} f(z)$ is the **residue** of $f$ at $z_0$.

## Equivalent characterizations

Let $z_0 \in \mathbb{C}$ be an isolated singularity of $f$ with $f \in \mathcal{O}(D^*(z_0, r))$.

- **Holomorphic factorization:** $z_0$ is a pole of $f$ of order $m \ge 1$ iff there exists $g \in \mathcal{O}(D(z_0, r))$ with $g(z_0) \ne 0$ such that
  $$f(z) = \frac{g(z)}{(z - z_0)^m} \qquad \forall z \in D^*(z_0, r).$$
- **Limit criterion for order $m$:** $z_0$ is a pole of $f$ of order $m \ge 1$ iff $\lim_{z \to z_0} (z - z_0)^m f(z)$ exists in $\mathbb{C} \setminus \{0\}$.
- **Reciprocal criterion:** $z_0$ is a pole of $f$ of order $m \ge 1$ iff there exists $\delta \in (0, r]$ such that $f(z) \ne 0$ for all $z \in D^*(z_0, \delta)$ and the function $h : D(z_0, \delta) \to \mathbb{C}$ defined by $h(z) = 1/f(z)$ for $z \in D^*(z_0, \delta)$ and $h(z_0) = 0$ is holomorphic on $D(z_0, \delta)$ with a zero of order $m$ at $z_0$.
- **Blow-up criterion (order-free):** $z_0$ is a pole of $f$ iff $\lim_{z \to z_0} |f(z)| = +\infty$.

## Notes

- **Simple pole residue formula:** If $z_0$ is a simple pole of $f$, then $\operatorname{Res}_{z = z_0} f(z) = a_{-1} = \lim_{z \to z_0} (z - z_0) f(z)$.
- **Poles in our RH notes:**
  - [[def-riemann-zeta|ζ(s)]]: unique simple pole at $s = 1$ with residue $1$.
  - [[def-gamma|Γ(s)]]: simple poles at $s = -n$ ($n \in \mathbb{Z}_{\ge 0}$) with residue $\frac{(-1)^n}{n!}$.
  - $-\zeta'(s)/\zeta(s)$: simple pole at $s = 1$ (residue $+1$) and a simple pole at every zero $\rho$ of $\zeta$ of multiplicity $m_\rho$ (residue $-m_\rho$), used in [[thm-explicit-formula]].
