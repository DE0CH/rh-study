---
id: thm-analytic-continuation
title: Meromorphic continuation of ζ(s) to ℂ
type: thm
status: verified
depends_on:
  - def-zeta-dirichlet
  - def-gamma
  - lem-theta-modular
  - thm-identity-complex
symbols:
  - "\\operatorname{Res}_{s=1} \\zeta(s) = 1: residue at the unique pole"
---

## Intuition

To talk about zeros in the critical strip $0 < \operatorname{Re}(s) < 1$, we first have to extend $\zeta(s)$ past $\operatorname{Re}(s) = 1$. Writing $n^{-s}$ as a Mellin transform of $e^{-\pi n^2 x}$ turns $\zeta(s)$ into an integral of the theta sum $\psi_\theta(x)$; folding the $[0,1]$ part onto $[1,\infty)$ using [[lem-theta-modular]] isolates the poles explicitly and leaves an integral that converges for every $s \in \mathbb{C}$.

## Statement

The function $\zeta(s)$, initially defined on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ by [[def-zeta-dirichlet]], extends uniquely to a meromorphic function on $\mathbb{C}$ whose **only singularity** is a simple pole at $s = 1$ with residue $1$. Moreover, for all $s \in \mathbb{C} \setminus \{0, 1\}$,

$$\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = \frac{1}{s(s-1)} + \int_1^{\infty} \psi_\theta(x)\left(x^{s/2 - 1} + x^{(1-s)/2 - 1}\right)dx.$$

## Proof

- Express $\pi^{-s/2}\Gamma(s/2)n^{-s}$ as a Mellin integral for $\operatorname{Re}(s) > 1$. {
  - Substitute $t = \pi n^2 x$ into [[def-gamma]] at $s/2$:
    $$\Gamma\!\left(\frac{s}{2}\right) = \int_0^\infty (\pi n^2 x)^{s/2 - 1} e^{-\pi n^2 x} \pi n^2\,dx = \pi^{s/2} n^s \int_0^\infty x^{s/2 - 1} e^{-\pi n^2 x}\,dx.$$
  - Divide by $\pi^{s/2} n^s$ and sum over $n \ge 1$; Fubini/Tonelli justifies exchanging sum and integral for $\operatorname{Re}(s) > 1$:
    $$\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = \int_0^\infty x^{s/2 - 1} \psi_\theta(x)\,dx.$$
}
- Split the integral at $x = 1$ and substitute $x \mapsto 1/x$ on $(0, 1)$. {
  - On $(0, 1)$, change variables $u = 1/x$ and apply [[lem-theta-modular]] ($\psi_\theta(1/u) = u^{1/2}\psi_\theta(u) + \frac{1}{2}u^{1/2} - \frac{1}{2}$):
    $$\int_0^1 x^{s/2 - 1}\psi_\theta(x)\,dx = \int_1^\infty u^{-s/2 - 1}\left(u^{1/2}\psi_\theta(u) + \frac{u^{1/2} - 1}{2}\right)du.$$
  - Evaluate the elementary power terms for $\operatorname{Re}(s) > 1$:
    $$\frac{1}{2}\int_1^\infty \left(u^{(1-s)/2 - 1} - u^{-s/2 - 1}\right)du = \frac{1}{s-1} - \frac{1}{s} = \frac{1}{s(s-1)}.$$
}
- Observe global convergence of the remaining integral and extract the pole structure of $\zeta(s)$. {
  - Since $\psi_\theta(x) = O(e^{-\pi x})$ as $x \to \infty$, the integral $\int_1^\infty \psi_\theta(x)(x^{s/2-1} + x^{(1-s)/2-1})\,dx$ converges uniformly on every vertical strip $|\operatorname{Re}(s)| \le R$, hence defines an **entire** function of $s$.
  - Dividing by $\pi^{-s/2}\Gamma(s/2)$ (which is non-vanishing by [[def-gamma]]) gives a meromorphic continuation of $\zeta(s)$ to $\mathbb{C}$, unique by [[thm-identity-complex]].
  - At $s = 0$, the simple pole of $\frac{1}{s(s-1)}$ cancels the simple pole of $\Gamma(s/2)$, leaving $\zeta(0) = -\frac{1}{2}$ holomorphic.
  - At $s = 1$, $\pi^{-1/2}\Gamma(1/2) = 1$, so $\zeta(s)$ has a simple pole with residue $1$.
}

## Notes

- Notice that the right-hand side is manifestly invariant under $s \mapsto 1 - s$. That single observation immediately yields [[thm-functional-equation]].
- Cross-checked numerically in `toys/check_functional_eq.py`.
