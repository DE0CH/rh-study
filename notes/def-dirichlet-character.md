---
id: def-dirichlet-character
title: Dirichlet character modulo q
type: def
status: verified
depends_on: []
symbols:
  - "\\chi : \\mathbb{Z} \\to \\mathbb{C}: Dirichlet character modulo q"
  - "\\chi_0: principal Dirichlet character modulo q"
  - "\\varphi(q): Euler totient function \\#(\\mathbb{Z}/q\\mathbb{Z})^\\times"
---

## Intuition

A **Dirichlet character modulo $q$** is a periodic, completely multiplicative function on the integers that detects residue classes coprime to $q$. Characters are the Fourier basis on the multiplicative group $(\mathbb{Z}/q\mathbb{Z})^\times$: summing over all $\varphi(q)$ characters modulo $q$ isolates any single arithmetic progression $n \equiv a \pmod q$ with $\gcd(a, q) = 1$.

## Statement

Let $q \in \mathbb{Z}_{\ge 1}$. A function $\chi : \mathbb{Z} \to \mathbb{C}$ is a **Dirichlet character modulo $q$** if it satisfies all three conditions:

1. **Periodicity:** $\chi(n + q) = \chi(n)$ for all $n \in \mathbb{Z}$.
2. **Complete multiplicativity:** $\chi(mn) = \chi(m)\chi(n)$ for all $m, n \in \mathbb{Z}$.
3. **Support on units:** $\chi(n) = 0$ if $\gcd(n, q) > 1$, and $\chi(n) \ne 0$ if $\gcd(n, q) = 1$.

Equivalently, $\chi$ is obtained by taking a group homomorphism $\tilde{\chi} : (\mathbb{Z}/q\mathbb{Z})^\times \to \mathbb{C}^\times$ and setting $\chi(n) = \tilde{\chi}(n \bmod q)$ when $\gcd(n, q) = 1$ and $\chi(n) = 0$ when $\gcd(n, q) > 1$.

- The **principal character modulo $q$**, denoted $\chi_0$, is defined by $\chi_0(n) = 1$ if $\gcd(n, q) = 1$ and $\chi_0(n) = 0$ if $\gcd(n, q) > 1$. (When $q = 1$, $\chi_0(n) = 1$ for all $n \in \mathbb{Z}$.)
- A Dirichlet character $\chi$ modulo $q$ is **induced** by a character $\chi^*$ modulo a divisor $d \mid q$ if $\chi(n) = \chi^*(n)$ for all $n \in \mathbb{Z}$ with $\gcd(n, q) = 1$. If no proper divisor $d \mid q$ ($d < q$) induces $\chi$, then $\chi$ is **primitive** (and $q$ is its **conductor**).
- The **parity** of $\chi$ is $\mathfrak{a} \in \{0, 1\}$ determined by $\chi(-1) = (-1)^{\mathfrak{a}}$ ($\chi$ is **even** if $\chi(-1) = 1$, **odd** if $\chi(-1) = -1$).

## Key algebraic properties

- **Roots of unity:** For every $n \in \mathbb{Z}$ with $\gcd(n, q) = 1$, Euler's theorem gives $n^{\varphi(q)} \equiv 1 \pmod q$, so $\chi(n)^{\varphi(q)} = 1$ and hence $|\chi(n)| = 1$.
- **Orthogonality (cancellation of non-principal characters):**
  $$\sum_{n=1}^{q} \chi(n) = \begin{cases} \varphi(q) & \text{if } \chi = \chi_0, \\ 0 & \text{if } \chi \ne \chi_0. \end{cases}$$
  In particular, for any non-principal character $\chi \ne \chi_0$, the partial sums $\sum_{n=1}^{N} \chi(n)$ are uniformly bounded by $\varphi(q)$ for all $N \ge 1$.
- **Isolating an arithmetic progression:** For all $n, a \in \mathbb{Z}$ with $\gcd(a, q) = 1$,
  $$\frac{1}{\varphi(q)} \sum_{\chi \bmod q} \overline{\chi(a)}\,\chi(n) = \begin{cases} 1 & \text{if } n \equiv a \pmod q, \\ 0 & \text{otherwise.} \end{cases}$$

## Notes

- Because $\sum_{n=1}^N \chi(n)$ is bounded for $\chi \ne \chi_0$, the Dirichlet series $L(s, \chi) = \sum_{n=1}^\infty \chi(n) n^{-s}$ in [[def-dirichlet-l-function]] automatically converges for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 0$—unlike $\zeta(s)$, it has no pole at $s = 1$.
