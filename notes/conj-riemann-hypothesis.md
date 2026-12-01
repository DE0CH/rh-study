---
id: conj-riemann-hypothesis
title: Statement of the Riemann Hypothesis
type: conj
status: reading
depends_on:
  - def-riemann-zeta
  - cor-trivial-zeros
  - thm-no-zeros-on-one
  - def-completed-xi
symbols:
  - "\\rho = \\beta + i\\gamma: non-trivial zero of \\zeta(s) with 0 < \\beta < 1, \\gamma \\in \\mathbb{R}"
  - "\\text{critical line}: \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) = \\tfrac{1}{2}\\}"
---

## Intuition

We already know all non-trivial zeros of $\zeta(s)$ live in the open strip $0 < \operatorname{Re}(s) < 1$ and are symmetric about $\operatorname{Re}(s) = \frac{1}{2}$. The Riemann Hypothesis asserts that **every single one lies directly on the axis of symmetry** $\operatorname{Re}(s) = \frac{1}{2}$—meaning the prime-counting error term in [[thm-explicit-formula]] achieves square-root cancellation.

## Statement

**Riemann Hypothesis (RH).** Every non-trivial zero $\rho = \beta + i\gamma$ of the [[def-riemann-zeta]] satisfies

$$\beta = \operatorname{Re}(\rho) = \frac{1}{2}.$$

Equivalently (via [[def-completed-xi]]), every zero of the entire function $\xi(s)$ lies on the critical line $\operatorname{Re}(s) = \frac{1}{2}$, or equivalently every zero of $\Xi(t) = \xi(\frac{1}{2} + it)$ is real.

## Proof

- **Open problem** (and target of future audit notes when studying specific proof attempts). {
  - What is established unconditionally:
    - All non-trivial zeros $\rho$ satisfy $0 < \operatorname{Re}(\rho) < 1$ ([[cor-trivial-zeros]] + [[thm-no-zeros-on-one]]).
    - Infinitely many zeros satisfy $\operatorname{Re}(\rho) = \frac{1}{2}$ (Hardy 1914); a positive proportion $> 41\%$ do (Conrey / Pratt–Robles–Zaharescu–Zeindler).
    - The first $3 \times 10^{12}$ zeros (with $0 < \gamma \lesssim 3 \times 10^{12}$) have been verified numerically to satisfy $\operatorname{Re}(\rho) = \frac{1}{2}$ (Platt–Trudgian 2021).
  - Explore live in the **Toys** tab: see Hardy's $Z(t)$ locate the first zeros on the critical line $\{s \in \mathbb{C} : \operatorname{Re}(s) = \frac{1}{2}\}$, and drag a single hypothetical zero off $\beta = \frac{1}{2}$ in the Explicit Formula explorer to watch $\psi(x) - x$ blow up like $x^\beta$.
}

## Notes

- Why $\frac{1}{2}$ is the sharpest possible bound: by [[thm-functional-equation]], if $\rho = \beta + i\gamma$ is a zero with $\beta \ne \frac{1}{2}$, then $1 - \beta + i\gamma$ is also a zero, so $\max(\beta, 1-\beta) > \frac{1}{2}$. Thus $\sup_\rho \operatorname{Re}(\rho) \ge \frac{1}{2}$ unconditionally, and RH says equality holds.
- See [[prop-rh-equivalents]] for equivalent arithmetic statements and [[q-why-half]] for why functional symmetry alone is nowhere near enough.
