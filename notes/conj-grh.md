---
id: conj-grh
title: Statement of the Generalized Riemann Hypothesis (GRH)
type: conj
status: reading
depends_on:
  - def-dirichlet-l-function
  - conj-riemann-hypothesis
symbols:
  - "\\psi(x; q, a): Chebyshev function in an arithmetic progression \\sum_{\\substack{n \\le x \\\\ n \\equiv a \\pmod q}} \\Lambda(n)"
---

## Intuition

Just as [[conj-riemann-hypothesis]] asserts that every non-trivial zero of $\zeta(s)$ lies on the critical line $\{s \in \mathbb{C} : \operatorname{Re}(s) = \frac{1}{2}\}$ (giving square-root error in counting all primes), the **Generalized Riemann Hypothesis (GRH)** asserts the exact same statement simultaneously for **every [[def-dirichlet-l-function|Dirichlet L-function]] $L(s, \chi)$**—giving square-root error in counting primes in every arithmetic progression $p \equiv a \pmod q$ ($\gcd(a, q) = 1$).

## Statement

**Generalized Riemann Hypothesis (GRH).** For every integer $q \ge 1$, every [[def-dirichlet-character|Dirichlet character]] $\chi$ modulo $q$, and every complex number $\rho \in \mathbb{C}$ satisfying

$$L(\rho, \chi) = 0 \qquad\text{and}\qquad 0 < \operatorname{Re}(\rho) < 1,$$

we have

$$\operatorname{Re}(\rho) = \frac{1}{2}.$$

## Proof

- **Open problem** (strictly stronger than [[conj-riemann-hypothesis]]). {
  - **Contains RH as the $q = 1$ case:** Taking $q = 1$ and $\chi = \chi_0 \equiv 1$ gives $L(s, \chi_0) = \zeta(s)$, so GRH immediately implies [[conj-riemann-hypothesis]].
  - **Reduction to primitive characters:** By the factorization $L(s, \chi) = L(s, \chi^*) \prod_{p \mid q,\, p \nmid q^*} (1 - \chi^*(p) p^{-s})$ in [[def-dirichlet-l-function]], the extra factors vanish only when $\operatorname{Re}(s) = 0$. Therefore GRH holds for all Dirichlet characters iff it holds for all **primitive** Dirichlet characters.
  - **Known unconditional status:**
    - For every $q \ge 1$ and $\chi$ modulo $q$, $L(s, \chi) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) \ge 1$.
    - Even a single real zero $\beta \in (1 - c/\log q, 1)$ of a real quadratic character $L(s, \chi)$—a hypothetical **Landau–Siegel zero**—has not been ruled out unconditionally; GRH rules out all Siegel zeros at once.
    - Numerically, Platt (2016) verified GRH for all primitive characters of modulus $q \le 400{,}000$ up to bounded height.
}

## Notes

- **Key arithmetic consequences of GRH:**
  - *Primes in arithmetic progressions:* For all $q \ge 1$ and $a \in \mathbb{Z}$ with $\gcd(a, q) = 1$,
    $$\psi(x; q, a) = \frac{x}{\varphi(q)} + O\!\left(x^{1/2} \log^2(qx)\right) \qquad (x \ge 2).$$
  - *Least prime in a progression (Linnik's bound sharpened):* Under GRH, the smallest prime $p \equiv a \pmod q$ satisfies $p = O(\varphi(q)^2 \log^2 q)$.
  - *Deterministic primality testing:* Miller's algorithm runs in deterministic polynomial time $O((\log n)^4)$ assuming GRH (later replaced unconditionally by AKS, though Miller–Rabin + GRH remains far faster in theory).
- **Terminology map (GRH vs. ERH vs. Grand RH):**
  - **GRH (Generalized Riemann Hypothesis):** for all Dirichlet $L$-functions $L(s, \chi)$ (this note).
  - **ERH (Extended Riemann Hypothesis):** for all Dedekind zeta functions $\zeta_K(s)$ (and Hecke $L$-functions) of number fields $K / \mathbb{Q}$.
  - **Grand RH:** for all automorphic $L$-functions $L(s, \pi)$ (e.g. $L$-functions of modular forms and higher-rank automorphic representations).
