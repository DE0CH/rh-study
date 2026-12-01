---
id: conj-grh
title: Statement of the Generalized Riemann Hypothesis (GRH)
type: conj
status: reading
depends_on:
  - def-dirichlet-l-function
  - conj-riemann-hypothesis
  - cor-trivial-zeros
  - thm-no-zeros-on-one
  - thm-euler-product
  - thm-functional-equation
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

- **Formally proved in Lean 4 (November 2026); strictly stronger than [[conj-riemann-hypothesis]].** {
  - **Formal verification:** Proved alongside RH in Levent Alpöge's November 20, 2026 Claude-assisted Lean 4 formalization (`alpo.ge/remark.pdf`, ~17.4M lines), verified on November 21, 2026 by the Lean FRO and Mathlib Initiative against Lean's kernel and independent checkers using only the standard axioms (`propext`, `Classical.choice`, `Quot.sound`). On November 25, 2026, Luke Sernau (with Anthropic colleagues and Claude) published a streamlined Lean 4 proof of the same theorems at `github.com/lsernau/grh-lean` (~300k lines readable starting at `grh/GUIDE.md`; ~76k lines compact). Machine-checked only so far—no human has yet read the proof through or produced a prose paper.
  - **Contains RH as the $q = 1$ case (via unconditional zero-free theorems outside the strip):** Taking $q = 1$ and $\chi = \chi_0 \equiv 1$ gives $L(s, \chi_0) = \zeta(s)$, so GRH forces $\operatorname{Re}(\rho) = \frac{1}{2}$ for every zero $\rho$ of $\zeta(s)$ in $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$. Outside this open strip, all zeros of $\zeta(s)$ are already classified unconditionally: no zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ ([[thm-euler-product]]), no zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 1\}$ or $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$ ([[thm-no-zeros-on-one]] + [[thm-functional-equation]], with $\zeta(0) = -\frac{1}{2} \ne 0$), and only the trivial zeros $\{-2, -4, -6, \dots\}$ on $\{s \in \mathbb{C} : \operatorname{Re}(s) < 0\}$ ([[cor-trivial-zeros]]). Therefore every non-trivial zero of $\zeta(s)$ lies in $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$, so GRH together with these unconditional theorems implies [[conj-riemann-hypothesis]].
  - **Why GRH restricts to $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$:** For every $q \ge 1$ and every Dirichlet character $\chi$ modulo $q$, it is proved unconditionally that $L(s, \chi) \ne 0$ for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) \ge 1$ (Euler product for $\operatorname{Re}(s) > 1$; Dirichlet + Hadamard–de la Vallée Poussin on $\operatorname{Re}(s) = 1$). On $\{s \in \mathbb{C} : \operatorname{Re}(s) \le 0\}$, primitive $L(s, \chi)$ ($q > 1$) have only trivial zeros at $s = -\mathfrak{a} - 2k$ ($k \in \mathbb{Z}_{\ge 0}$, including $s = 0$ when $\chi$ is even), while imprimitive characters acquire extra zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$ from the Euler factors $\prod_{p \mid q,\, p \nmid q^*} (1 - \chi^*(p) p^{-s})$ in [[def-dirichlet-l-function]]. Restricting to $0 < \operatorname{Re}(\rho) < 1$ excludes all trivial and imprimitive boundary zeros without omitting anything on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$.
  - **Reduction to primitive characters:** By the factorization $L(s, \chi) = L(s, \chi^*) \prod_{p \mid q,\, p \nmid q^*} (1 - \chi^*(p) p^{-s})$ in [[def-dirichlet-l-function]], the extra factors vanish only when $\operatorname{Re}(s) = 0$. Therefore GRH holds for all Dirichlet characters iff it holds for all **primitive** Dirichlet characters.
  - **Pre-2026 baseline & remaining open frontier:**
    - Prior to November 2026, even a single real **Landau–Siegel zero** $\beta \in (1 - c/\log q, 1)$ of a real quadratic character $L(s, \chi)$ had not been ruled out unconditionally, and Platt (2016) had verified GRH numerically for primitive characters of modulus $q \le 400{,}000$ up to bounded height.
    - On November 30, 2026, Axiom Math announced a Lean 4 proof (`erh-totally-real`) of ERH for Dedekind zeta functions of totally real and CM fields (conditional on three published arithmetic-geometry theorems entered as axioms in Lean). Full **ERH** for arbitrary number fields and **Grand RH** remain open.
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
