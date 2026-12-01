---
id: def-dirichlet-l-function
title: Dirichlet L-function L(s, χ)
type: def
status: verified
depends_on:
  - def-dirichlet-character
  - def-riemann-zeta
  - def-holomorphic
  - def-meromorphic
  - def-pole
  - thm-identity-complex
symbols:
  - "L(s, \\chi): Dirichlet L-function associated to a Dirichlet character \\chi modulo q"
---

## Intuition

A **Dirichlet $L$-function** $L(s, \chi)$ twists the Riemann zeta function by a [[def-dirichlet-character|Dirichlet character]] $\chi$ modulo $q$: instead of summing $n^{-s}$, we sum $\chi(n) n^{-s}$. When $q = 1$, $L(s, \chi_0) = \zeta(s)$. For any non-principal character $\chi \ne \chi_0$, the cancellation $\sum_{n=1}^q \chi(n) = 0$ removes the pole at $s = 1$, so $L(s, \chi)$ extends to an **entire** function on $\mathbb{C}$ whose zeros control primes in arithmetic progressions.

## Statement

Let $q \in \mathbb{Z}_{\ge 1}$ and let $\chi : \mathbb{Z} \to \mathbb{C}$ be a [[def-dirichlet-character|Dirichlet character]] modulo $q$.

1. **Dirichlet series and Euler product on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$:**
   For all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$, define
   $$L(s, \chi) = \sum_{n=1}^{\infty} \frac{\chi(n)}{n^s} = \prod_{p \text{ prime}} \left(1 - \frac{\chi(p)}{p^s}\right)^{-1}.$$
2. **Global continuation to $\mathbb{C}$ (unique by [[thm-identity-complex]]):**
   - If $\chi = \chi_0$ (principal modulo $q$), then
     $$L(s, \chi_0) = \zeta(s) \prod_{p \mid q} \left(1 - p^{-s}\right),$$
     which is [[def-meromorphic|meromorphic]] on $\mathbb{C}$ with a unique [[def-pole|simple pole]] at $s = 1$ (residue $\varphi(q)/q$).
   - If $\chi \ne \chi_0$ (non-principal), then $L(s, \chi)$ extends uniquely to an **entire** function ([[def-holomorphic|holomorphic]] on $\mathbb{C}$).

3. **Non-trivial zeros:** Every zero $\rho \in \mathbb{C}$ of $L(s, \chi)$ satisfying $0 < \operatorname{Re}(\rho) < 1$ is called a **non-trivial zero** of $L(s, \chi)$.

## Well-definedness & zero localization

- **Convergence on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ and Euler product:** {
  - Since $|\chi(n)| \le 1$, the series converges absolutely and uniformly on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1 + \delta\}$ for every $\delta > 0$, hence defines a function holomorphic on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$.
  - Complete multiplicativity of $\chi$ gives the Euler product exactly as in [[thm-euler-product]], proving $L(s, \chi) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$.
}
- **Elementary continuation to $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$ when $\chi \ne \chi_0$:** {
  - Since the partial sums $\sum_{n=1}^N \chi(n)$ are uniformly bounded by $\varphi(q)$, summation by parts shows $\sum_{n=1}^\infty \chi(n) n^{-s}$ converges locally uniformly on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$, defining a holomorphic function there with no pole at $s = 1$.
}
- **Functional equation and trivial zeros (primitive $\chi$ modulo $q > 1$):** {
  - Let $\mathfrak{a} \in \{0, 1\}$ satisfy $\chi(-1) = (-1)^{\mathfrak{a}}$. The completed $L$-function
    $$\Lambda(s, \chi) = \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2} \Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) L(s, \chi)$$
    is entire and satisfies $\Lambda(s, \chi) = \varepsilon(\chi)\,\Lambda(1 - s, \bar{\chi})$ for a root number $\varepsilon(\chi) \in \mathbb{C}$ with $|\varepsilon(\chi)| = 1$ (proved via twisted theta functions / Poisson summation, generalizing [[thm-analytic-continuation]] and [[thm-functional-equation]]).
  - Combining the functional equation with non-vanishing on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$ shows that for every primitive character $\chi$ modulo $q > 1$, the zeros of $L(s, \chi)$ with $\operatorname{Re}(s) \le 0$ are precisely the simple **trivial zeros** at $s = -\mathfrak{a} - 2k$ for all $k \in \mathbb{Z}_{\ge 0}$ (including $s = 0$ when $\mathfrak{a} = 0$, where the pole of $\Gamma(s/2)$ cancels the zero of $L(s, \chi)$ so that $\Lambda(0, \chi) = \varepsilon(\chi)\Lambda(1, \bar{\chi}) \ne 0$).
  - Non-vanishing on the boundary line $\{s \in \mathbb{C} : \operatorname{Re}(s) = 1\}$ (Dirichlet for $s = 1$; Hadamard–de la Vallée Poussin for $s = 1 + it$, $t \ne 0$) forces all remaining zeros of primitive $L(s, \chi)$ into the open strip $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$.
}
- **Imprimitive characters:** {
  - If $\chi$ modulo $q$ is induced by a primitive character $\chi^*$ modulo $q^* \mid q$, then
    $$L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \mid q \\ p \nmid q^*}} \left(1 - \frac{\chi^*(p)}{p^s}\right).$$
  - Each extra factor $1 - \chi^*(p) p^{-s}$ vanishes only at points with $\operatorname{Re}(s) = 0$ (since $|\chi^*(p)| = 1$), so $L(s, \chi)$ and $L(s, \chi^*)$ have the **exact same non-trivial zeros** in $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$.
}

## Notes

- The non-vanishing $L(1, \chi) \ne 0$ for all $\chi \ne \chi_0$ is the key ingredient in **Dirichlet's theorem on primes in arithmetic progressions**.
- Notice that unlike $\zeta(s)$, for a **non-real** character $\chi \ne \bar{\chi}$, the functional equation pairs zeros of $L(s, \chi)$ with zeros of $L(s, \bar{\chi})$ rather than reflecting the zeros of $L(s, \chi)$ across the real axis.
