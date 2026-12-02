---
id: thm-zeta-zeros-outside-strip
title: Classification of zeros of ζ(s) outside the open critical strip
type: thm
status: verified
depends_on:
  - def-riemann-zeta
  - def-gamma
  - thm-euler-product
  - thm-analytic-continuation
  - thm-functional-equation
  - cor-trivial-zeros
  - thm-no-zeros-on-one
symbols: []
---

## Intuition

Everything known unconditionally about the zeros of $\zeta(s)$ outside $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$ comes from four complementary regions: the Euler product clears $\operatorname{Re}(s) > 1$, Hadamard–de la Vallée Poussin clears $\operatorname{Re}(s) = 1$, and the functional equation reflects those two regions to $\operatorname{Re}(s) < 0$ (producing the trivial zeros $s = -2, -4, -6, \dots$) and $\operatorname{Re}(s) = 0$ (no zeros).

## Statement

Let

$$U = \{s \in \mathbb{C} : \operatorname{Re}(s) \le 0\} \cup \{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$$

be the complement of the open critical strip $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$. Then the set of zeros of the [[def-riemann-zeta|Riemann zeta function]] $\zeta(s)$ in $U$ is precisely the set of negative even integers:

$$\{s \in U : \zeta(s) = 0\} = \{-2k : k \in \mathbb{Z}_{\ge 1}\},$$

and every zero $s = -2k$ ($k \in \mathbb{Z}_{\ge 1}$) is simple.

Equivalently, every non-trivial zero $\rho \in \mathbb{C}$ of $\zeta(s)$ satisfies $0 < \operatorname{Re}(\rho) < 1$.

## Proof

- **Half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$:** $\zeta(s) \ne 0$ for every $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$. {
  - By [[thm-euler-product]], $\zeta(s) = \prod_{p \text{ prime}} (1 - p^{-s})^{-1}$ converges absolutely to a nonzero value for every $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$.
}
- **Boundary line $\{s \in \mathbb{C} : \operatorname{Re}(s) = 1\}$:** $\zeta(s)$ has no zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 1\}$. {
  - At $s = 1$, $\zeta(s)$ has a simple pole ([[thm-analytic-continuation]]), so $s = 1$ is not a zero.
  - For every $t \in \mathbb{R} \setminus \{0\}$, $\zeta(1 + it) \ne 0$ by [[thm-no-zeros-on-one]].
}
- **Boundary line $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$:** $\zeta(s)$ has no zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$. {
  - At $s = 0$: from [[thm-functional-equation]], $\zeta(s) = 2^s \pi^{s-1} \sin\!\left(\frac{\pi s}{2}\right)\Gamma(1 - s)\,\zeta(1 - s)$. As $s \to 0$, $2^s \to 1$, $\pi^{s-1} \to \pi^{-1}$, $\sin(\frac{\pi s}{2}) = \frac{\pi}{2}s + O(s^3)$, $\Gamma(1 - s) \to \Gamma(1) = 1$ ([[def-gamma]]), and $\zeta(1 - s) = \frac{1}{(1-s) - 1} + O(1) = -\frac{1}{s} + O(1)$ (simple pole of residue $1$ at $w = 1$ from [[thm-analytic-continuation]]). Taking the limit gives $\zeta(0) = \pi^{-1} \cdot \frac{\pi}{2} \cdot 1 \cdot (-1) = -\frac{1}{2} \ne 0$.
  - For every $t \in \mathbb{R} \setminus \{0\}$: substituting $s = it$ into [[thm-functional-equation]] gives
    $$\zeta(it) = 2^{it} \pi^{it-1} \sin\!\left(\frac{\pi i t}{2}\right)\Gamma(1 - it)\,\zeta(1 - it).$$
    All five factors are nonzero: $2^{it} \ne 0$, $\pi^{it-1} \ne 0$, $\sin(\frac{\pi i t}{2}) = i\sinh(\frac{\pi t}{2}) \ne 0$ since $t \ne 0$, $\Gamma(1 - it) \ne 0$ since $\Gamma$ has no zeros on $\mathbb{C}$ ([[def-gamma]]), and $\zeta(1 - it) \ne 0$ by Step 2 applied to $-t \ne 0$. Hence $\zeta(it) \ne 0$.
}
- **Half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) < 0\}$:** The zeros of $\zeta(s)$ with $\operatorname{Re}(s) < 0$ are precisely the simple zeros $s = -2k$ ($k \in \mathbb{Z}_{\ge 1}$). {
  - This is proved in [[cor-trivial-zeros]] from [[thm-functional-equation]], [[thm-euler-product]], and [[def-gamma]].
}
- Combining Steps 1–4 partitions $U$ completely and yields $\{s \in U : \zeta(s) = 0\} = \{-2k : k \in \mathbb{Z}_{\ge 1}\}$.

## Notes

- **Role in [[cor-grh-implies-rh]]:** This theorem is the exact unconditional bridge from the $q = 1$ case of [[conj-grh|GRH]] (which only constrains zeros in $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$) to [[conj-riemann-hypothesis|RH]].
- **Analogue for general Dirichlet $L$-functions $L(s, \chi)$ ([[def-dirichlet-l-function]]):** For every $q \ge 1$ and every Dirichlet character $\chi$ modulo $q$, unconditional non-vanishing still holds on $\{s \in \mathbb{C} : \operatorname{Re}(s) \ge 1\}$. On $\{s \in \mathbb{C} : \operatorname{Re}(s) \le 0\}$, primitive $L(s, \chi)$ ($q > 1$) have only simple trivial zeros at $s = -\mathfrak{a} - 2k$ ($k \in \mathbb{Z}_{\ge 0}$, including $s = 0$ when $\chi(-1) = 1$), while imprimitive characters also acquire zeros on $\{s \in \mathbb{C} : \operatorname{Re}(s) = 0\}$ from the Euler factors $\prod_{p \mid q,\, p \nmid q^*} (1 - \chi^*(p) p^{-s})$.
