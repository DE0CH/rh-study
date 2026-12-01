---
id: def-completed-xi
title: Completed zeta function ξ(s)
type: def
status: verified
depends_on:
  - thm-analytic-continuation
  - def-gamma
symbols:
  - "\\xi(s): Riemann's completed entire zeta function"
---

## Intuition

$\zeta(s)$ has two "cosmetic" blemishes: a pole at $s = 1$ and the trivial zeros at $s = -2, -4, \dots$ coming from the poles of $\Gamma(s/2)$. Multiplying by $\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)$ strips away both—leaving an **entire** function $\xi(s)$ whose zeros are *exactly* the non-trivial zeros of $\zeta(s)$.

## Statement

The **completed zeta function** is defined for all $s \in \mathbb{C}$ by

$$\xi(s) = \frac{1}{2} s(s-1)\,\pi^{-s/2}\,\Gamma\!\left(\frac{s}{2}\right)\zeta(s).$$

Equivalently, from [[thm-analytic-continuation]],

$$\xi(s) = \frac{1}{2} + \frac{s(s-1)}{2}\int_1^\infty \psi_\theta(x)\left(x^{s/2 - 1} + x^{(1-s)/2 - 1}\right)dx.$$

## Well-definedness (entirety & zero correspondence)

- $\xi$ is **entire** (holomorphic on $\mathbb{C}$). {
  - Direct from the integral representation in [[thm-analytic-continuation]]: multiplying by $\frac{1}{2}s(s-1)$ removes the poles at $s = 0$ and $s = 1$, while the integral is entire.
}
- The zeros of $\xi(s)$ coincide (with multiplicity) with the **non-trivial zeros** of $\zeta(s)$ in $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$. {
  - At $s = 1$, $(s-1)$ cancels the simple pole of $\zeta(s)$, giving $\xi(1) = \frac{1}{2} \ne 0$.
  - At $s = 0$, $s$ cancels the simple pole of $\Gamma(s/2)$, giving $\xi(0) = \frac{1}{2} \ne 0$.
  - At $s = -2k$ ($k \in \mathbb{Z}_{\ge 1}$), the simple poles of $\Gamma(s/2)$ cancel the trivial zeros of $\zeta(s)$ (see [[cor-trivial-zeros]]), and by [[thm-functional-equation]] + [[thm-euler-product]], $\xi(-2k) = \xi(1+2k) \ne 0$.
  - For all $s \in \mathbb{C} \setminus \{1, 0, -2, -4, \dots\}$, the factor $\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)$ is holomorphic and non-vanishing, so $\xi(s) = 0 \iff \zeta(s) = 0$.
}

## Notes

- Because $\xi(s)$ is entire and satisfies $\xi(s) = \xi(1-s)$, [[conj-riemann-hypothesis]] can be stated cleanly with no qualifiers: **every zero of $\xi(s)$ has $\operatorname{Re}(s) = \frac{1}{2}$**.
- Setting $s = \frac{1}{2} + it$ defines $\Xi(t) = \xi(\frac{1}{2} + it)$, which is **real-valued and even** for $t \in \mathbb{R}$. Thus RH is equivalent to saying all zeros of the entire function $\Xi(t)$ are **real**.
