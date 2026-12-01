---
id: cor-trivial-zeros
title: Trivial zeros and localization to the critical strip
type: cor
status: verified
depends_on:
  - thm-functional-equation
  - thm-euler-product
  - def-gamma
symbols:
  - "\\text{critical strip}: \\{s \\in \\mathbb{C} : 0 < \\operatorname{Re}(s) < 1\\}"
---

## Intuition

Once we know $\zeta(s) \ne 0$ for $\operatorname{Re}(s) > 1$, the functional equation reflects that zero-free region to $\operatorname{Re}(s) < 0$—*except* at the negative even integers where the factor $\sin(\pi s/2)$ forces $\zeta$ to vanish. Everything unknown is trapped inside the strip $0 \le \operatorname{Re}(s) \le 1$.

## Statement

1. For $\operatorname{Re}(s) > 1$, $\zeta(s) \ne 0$.
2. For $\operatorname{Re}(s) < 0$, the **only** zeros of $\zeta(s)$ are simple zeros at the negative even integers $s = -2, -4, -6, \dots$ (the **trivial zeros**).
3. Consequently, every other zero of $\zeta(s)$—the **non-trivial zeros**—lies in the closed strip $0 \le \operatorname{Re}(s) \le 1$.

## Proof

- Statement (1) is [[thm-euler-product]]. {
  - The Euler product converges absolutely to a nonzero value on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$.
}
- For $\operatorname{Re}(s) < 0$, analyze $\zeta(s) = 2^s \pi^{s-1} \sin(\frac{\pi s}{2})\Gamma(1-s)\zeta(1-s)$ from [[thm-functional-equation]]. {
  - Since $\operatorname{Re}(1 - s) > 1$, [[thm-euler-product]] gives $\zeta(1-s) \ne 0$, and [[def-gamma]] gives that $\Gamma$ is holomorphic and non-vanishing on $\{w \in \mathbb{C} : \operatorname{Re}(w) > 1\}$, so $\Gamma(1-s) \ne 0$.
  - The factors $2^s \pi^{s-1}$ never vanish.
  - Thus $\zeta(s) = 0 \iff \sin(\frac{\pi s}{2}) = 0 \iff s = -2k$ for $k \in \mathbb{Z}_{\ge 1}$, and each zero is simple because $\sin(\frac{\pi s}{2})$ has simple zeros.
}
- Combining (1) and (2) implies every non-trivial zero $\rho$ satisfies $0 \le \operatorname{Re}(\rho) \le 1$. {
  - The boundary lines $\operatorname{Re}(s) = 1$ and $\operatorname{Re}(s) = 0$ are ruled out separately by [[thm-no-zeros-on-one]] plus [[thm-functional-equation]].
}
