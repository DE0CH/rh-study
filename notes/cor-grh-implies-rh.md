---
id: cor-grh-implies-rh
title: GRH implies RH
type: cor
status: verified
depends_on:
  - conj-grh
  - conj-riemann-hypothesis
  - def-dirichlet-character
  - def-dirichlet-l-function
  - thm-euler-product
  - thm-functional-equation
  - cor-trivial-zeros
  - thm-no-zeros-on-one
symbols: []
---

## Intuition

Specializing [[conj-grh|GRH]] to modulus $q = 1$ (where $L(s, \chi_0) = \zeta(s)$) pins down every zero of $\zeta(s)$ in the open strip $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$. On its own, GRH says nothing about zeros outside this open strip—so deducing [[conj-riemann-hypothesis|RH]] also relies on the unconditional theorems classifying all zeros of $\zeta(s)$ on $\{s \in \mathbb{C} : \operatorname{Re}(s) \le 0\} \cup \{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$.

## Statement

Assuming the [[conj-grh|Generalized Riemann Hypothesis (GRH)]], the [[conj-riemann-hypothesis|Riemann Hypothesis (RH)]] holds: every non-trivial zero $\rho \in \mathbb{C}$ of $\zeta(s)$ satisfies

$$\operatorname{Re}(\rho) = \frac{1}{2}.$$

## Proof

- Specialize [[conj-grh|GRH]] to $q = 1$ and identify $L(s, \chi_0) = \zeta(s)$. {
  - For $q = 1$, there is a unique [[def-dirichlet-character|Dirichlet character]] modulo $1$: the principal character $\chi_0(n) = 1$ for all $n \in \mathbb{Z}$.
  - By [[def-dirichlet-l-function]], $L(s, \chi_0) = \zeta(s) \prod_{p \mid 1} (1 - p^{-s}) = \zeta(s)$ as meromorphic functions on $\mathbb{C}$ (the empty product equals $1$).
  - Applying [[conj-grh]] to $q = 1$ and $\chi = \chi_0$ gives: for every $\rho \in \mathbb{C}$ with $\zeta(\rho) = 0$ and $0 < \operatorname{Re}(\rho) < 1$, we have $\operatorname{Re}(\rho) = \frac{1}{2}$.
}
- Classify all zeros of $\zeta(s)$ outside $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$ unconditionally. {
  - **Half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$:** $\zeta(s) \ne 0$ for every $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$ by [[thm-euler-product]].
  - **Line $\{s \in \mathbb{C} : \operatorname{Re}(s) = 1\}$:** $s = 1$ is a pole of $\zeta(s)$, and $\zeta(1 + it) \ne 0$ for every $t \in \mathbb{R} \setminus \{0\}$ by [[thm-no-zeros-on-one]].
  - **Line $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$:** $\zeta(0) = -\frac{1}{2} \ne 0$, and for every $t \in \mathbb{R} \setminus \{0\}$, [[thm-functional-equation]] combined with $\zeta(1 - it) \ne 0$ (from [[thm-no-zeros-on-one]]) implies $\zeta(it) \ne 0$.
  - **Half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) < 0\}$:** By [[cor-trivial-zeros]], the only zeros of $\zeta(s)$ with $\operatorname{Re}(s) < 0$ are the trivial zeros $s = -2k$ ($k \in \mathbb{Z}_{\ge 1}$).
}
- Conclude [[conj-riemann-hypothesis|RH]]. {
  - By Step 2, every non-trivial zero $\rho \in \mathbb{C}$ of $\zeta(s)$ satisfies $0 < \operatorname{Re}(\rho) < 1$.
  - By Step 1, every such $\rho$ satisfies $\operatorname{Re}(\rho) = \frac{1}{2}$.
}

## Notes

- **Why GRH restricts to $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$:** For every $q \ge 1$ and every Dirichlet character $\chi$ modulo $q$, unconditional non-vanishing on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$ still holds, whereas on $\{s \in \mathbb{C} : \operatorname{Re}(s) \le 0\}$ primitive even characters ($q > 1$) have a trivial zero at $s = 0$ and imprimitive characters acquire extra zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$ from the Euler factors $\prod_{p \mid q,\, p \nmid q^*} (1 - \chi^*(p) p^{-s})$ in [[def-dirichlet-l-function]]. Restricting the hypothesis to $0 < \operatorname{Re}(\rho) < 1$ excludes all trivial and imprimitive boundary zeros in one stroke while omitting nothing on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$.
