---
id: def-gamma
title: Gamma function Γ(s) and its poles
type: def
status: blackbox
depends_on: []
symbols:
  - "\\Gamma(s): Euler Gamma function"
---

## Intuition

$\Gamma(s)$ smoothly interpolates $(n-1)!$ to the complex plane. For the statement of the Riemann Hypothesis we only need three facts: its Mellin integral representation, its simple poles at the non-positive integers, and that it **never vanishes**.

## Statement

For all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 0$, define

$$\Gamma(s) = \int_0^\infty t^{s-1} e^{-t}\,dt.$$

There is a unique function meromorphic on $\mathbb{C}$ agreeing with this integral on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$, with the following properties:
1. **Functional equation:** $\Gamma(s+1) = s\,\Gamma(s)$ for all $s \in \mathbb{C} \setminus \{0, -1, -2, \dots\}$, with $\Gamma(1) = 1$ and $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$.
2. **Poles:** Simple poles at $s = 0, -1, -2, \dots$ with $\operatorname{Res}_{s=-n} \Gamma(s) = \frac{(-1)^n}{n!}$, and holomorphic on $\mathbb{C} \setminus \{0, -1, -2, \dots\}$.
3. **No zeros:** $1/\Gamma(s)$ is entire (by the Weierstrass product or Euler's reflection formula $\Gamma(s)\Gamma(1-s) = \frac{\pi}{\sin(\pi s)}$).

## Reference

- Treated as standard background (`blackbox`). See Ahlfors Ch. 5 or Titchmarsh Ch. 4 for the Weierstrass product and reflection formula. {
  - Quick check of pole cancellation later: in [[def-completed-xi]], $\Gamma(s/2)$ has simple poles at $s = 0, -2, -4, -6, \dots$. Since $\xi(s)$ is entire, $\zeta(s)$ must vanish at $s = -2, -4, -6, \dots$ (see [[cor-trivial-zeros]]).
}
