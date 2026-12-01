---
id: thm-functional-equation
title: Functional equation ξ(s) = ξ(1 - s)
type: thm
status: verified
depends_on:
  - def-completed-xi
  - thm-analytic-continuation
symbols:
  - "\\chi(s): asymmetric functional equation factor \\zeta(s) = \\chi(s)\\zeta(1-s)"
---

## Intuition

The completed function $\xi(s)$ is completely symmetric across the vertical line $\operatorname{Re}(s) = \frac{1}{2}$. Combined with Schwarz reflection $\xi(\bar{s}) = \overline{\xi(s)}$, this forces zeros to appear in symmetric pairs (on the line) or symmetric quadruples $\{\rho, 1-\rho, \bar{\rho}, 1-\bar{\rho}\}$ (off the line).

## Statement

For all $s \in \mathbb{C}$,

$$\xi(s) = \xi(1 - s).$$

In terms of $\zeta(s)$ directly,

$$\zeta(s) = \chi(s)\,\zeta(1 - s), \qquad \chi(s) = 2^s \pi^{s-1} \sin\!\left(\frac{\pi s}{2}\right)\Gamma(1 - s).$$

## Proof

- Symmetry of $\xi(s)$ is immediate from the integral representation in [[def-completed-xi]]. {
  - Under $s \mapsto 1 - s$, the factor $s(s-1)$ is fixed and the integrand $x^{s/2-1} + x^{(1-s)/2-1}$ swaps its two terms.
}
- Derive the asymmetric form $\zeta(s) = \chi(s)\zeta(1-s)$ from $\pi^{-s/2}\Gamma(s/2)\zeta(s) = \pi^{-(1-s)/2}\Gamma((1-s)/2)\zeta(1-s)$. {
  - Apply the Legendre duplication formula $\Gamma(z)\Gamma(z + \frac{1}{2}) = 2^{1-2z}\sqrt{\pi}\,\Gamma(2z)$ with $z = \frac{1-s}{2}$ and Euler's reflection formula $\Gamma(\frac{s}{2})\Gamma(1 - \frac{s}{2}) = \frac{\pi}{\sin(\pi s/2)}$ from [[def-gamma]].
  - Simplifying yields $\chi(s) = \pi^{s - 1/2} \frac{\Gamma((1-s)/2)}{\Gamma(s/2)} = 2^s \pi^{s-1}\sin\!\left(\frac{\pi s}{2}\right)\Gamma(1-s)$.
}

## Notes

- Important conceptual check (see [[q-why-half]]): **symmetry alone does not imply RH**. Any sum of shifted symmetrized functions can satisfy $f(s) = f(1-s)$ and still have zeros $s \in \mathbb{C}$ with $\operatorname{Re}(s) \ne \frac{1}{2}$ (e.g., the Davenport–Heilbronn function satisfies a functional equation of the same shape yet has zeros with $\operatorname{Re}(s) > 1$ because it lacks an Euler product).
- Numerically verified on a grid in `toys/check_functional_eq.py`.
