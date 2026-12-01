---
id: thm-euler-product
title: Euler product and zero-free half-plane Re(s) > 1
type: thm
status: verified
depends_on:
  - def-zeta-dirichlet
symbols:
  - "p: rational prime (2, 3, 5, 7, \\dots)"
---

## Intuition

Unique prime factorization turns the additive sum over all integers $n \ge 1$ into a product over primes $p$. Because a convergent infinite product of nonzero factors cannot vanish, $\zeta(s) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$.

## Statement

For $\operatorname{Re}(s) > 1$, the Riemann zeta function satisfies the absolutely convergent **Euler product**

$$\zeta(s) = \prod_{p \text{ prime}} \left(1 - p^{-s}\right)^{-1},$$

and consequently $\zeta(s) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$.

## Proof

- Expand each local factor as a geometric series and multiply over primes $p \le X$. {
  - Since $|p^{-s}| = p^{-\sigma} < 1$, $(1 - p^{-s})^{-1} = \sum_{k=0}^\infty p^{-ks}$ converges absolutely.
  - Multiplying finitely many absolutely convergent series yields $\prod_{p \le X} (1 - p^{-s})^{-1} = \sum_{n \in S(X)} n^{-s}$, where $S(X)$ is the set of $X$-smooth positive integers (all prime factors $\le X$), by the Fundamental Theorem of Arithmetic.
}
- Bound the tail as $X \to \infty$. {
  - Every integer $n \le X$ lies in $S(X)$, so
    $$\left| \zeta(s) - \prod_{p \le X} (1 - p^{-s})^{-1} \right| = \left| \sum_{n \notin S(X)} n^{-s} \right| \le \sum_{n > X} n^{-\sigma} \longrightarrow 0 \quad (X \to \infty).$$
}
- Deduce non-vanishing for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$. {
  - Write $\prod_p (1 - p^{-s})^{-1} = \exp\!\left(\sum_p -\log(1 - p^{-s})\right)$.
  - Since $|\log(1 - z)| \le 2|z|$ for $|z| \le \frac{1}{2}$ and $\sum_p p^{-\sigma} < \infty$, the exponent converges absolutely to a finite complex number, so its exponential cannot be $0$.
}

## Notes

- Taking logarithmic derivatives gives the link to the von Mangoldt function $\Lambda(n)$ used in [[thm-explicit-formula]] and [[thm-no-zeros-on-one]]:
  $$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^{\infty} \frac{\Lambda(n)}{n^s} \qquad (\operatorname{Re}(s) > 1).$$
