---
id: def-isolated-singularity
title: Isolated singularities, poles, and residues
type: def
status: verified
depends_on:
  - def-holomorphic
  - def-open-disc
symbols:
  - "\\operatorname{Res}_{z=z_0} f(z): residue of f at z_0 (coefficient a_{-1} of (z-z_0)^{-1})"
---

## Intuition

When a function $f$ is [[def-holomorphic|holomorphic]] on $D^*(z_0, r)$ for some $r > 0$ (an open disc centered at $z_0$ with the single point $z_0$ removed), $z_0$ is an **isolated singularity** of $f$. Expanding $f$ in a Laurent series $\sum_{n=-\infty}^\infty a_n (z - z_0)^n$ on $D^*(z_0, r)$ splits every isolated singularity into three mutually exclusive types: harmless (**removable**), algebraic blow-up like $(z - z_0)^{-m}$ (**pole**), or wild oscillation (**essential**). A **simple pole** is the mildest blow-up ($m = 1$), as with $\zeta(s) \sim \frac{1}{s-1}$ as $s \to 1$.

## Statement

A point $z_0 \in \mathbb{C}$ is an **isolated singularity** of $f$ if there exists $r > 0$ such that $f$ is holomorphic on the [[def-open-disc|punctured open disc]] $D^*(z_0, r) = \{z \in \mathbb{C} : 0 < |z - z_0| < r\}$.

On $D^*(z_0, r)$, $f$ admits a unique **Laurent expansion**

$$f(z) = \sum_{n=-\infty}^{\infty} a_n (z - z_0)^n,$$

which classifies $z_0$ into three mutually exclusive types:

1. **Removable singularity:** $a_n = 0$ for all $n < 0$. Setting $f(z_0) = a_0$ yields a function holomorphic on the full open disc $D(z_0, r)$.
2. **Pole of order $m \ge 1$:** $a_{-m} \ne 0$ and $a_n = 0$ for all $n < -m$ (finitely many negative powers). In particular:
   - A **simple pole** is a pole of order $m = 1$:
     $$f(z) = \frac{a_{-1}}{z - z_0} + a_0 + a_1 (z - z_0) + \cdots \qquad (a_{-1} \ne 0).$$
3. **Essential singularity:** $a_n \ne 0$ for infinitely many $n < 0$ (e.g. $e^{1/z}$ at $z = 0$).

The coefficient $a_{-1}$ is the **residue** of $f$ at $z_0$, denoted $\operatorname{Res}_{z = z_0} f(z)$.

## Diagnostic criteria & properties

- **Quick diagnostic criteria (without computing the full Laurent series):** {
  - *Removable (Riemann's theorem):* $z_0$ is removable iff there exist $\delta \in (0, r]$ and $M > 0$ such that $|f(z)| \le M$ for all $z \in D^*(z_0, \delta)$ (or even $\lim_{z \to z_0} (z - z_0) f(z) = 0$).
  - *Pole of order $m$:* $z_0$ is a pole of order $m$ iff $\lim_{z \to z_0} (z - z_0)^m f(z)$ exists and is finite and nonzero (equivalently, there exists $\delta \in (0, r]$ such that $1/f$ extends to a function holomorphic on $D(z_0, \delta)$ with a zero of order $m$ at $z_0$).
  - *Simple pole residue formula:* When $z_0$ is a simple pole, $\operatorname{Res}_{z = z_0} f(z) = \lim_{z \to z_0} (z - z_0) f(z)$.
  - *Essential (Casorati–Weierstrass):* $z_0$ is essential iff the image $f(D^*(z_0, \delta))$ is dense in $\mathbb{C}$ for every $\delta \in (0, r]$.
}
- **Logarithmic derivative rule (key for [[thm-explicit-formula]]):** {
  - If $f$ has a zero of order $m$ at $z_0$, write $f(z) = (z - z_0)^m g(z)$ with $g(z_0) \ne 0$. Then
    $$\frac{f'(z)}{f(z)} = \frac{m}{z - z_0} + \frac{g'(z)}{g(z)},$$
    so $f'/f$ has a **simple pole** at $z_0$ with residue $+m$.
  - If $f$ has a pole of order $m$ at $z_0$, the same algebra gives a **simple pole** of $f'/f$ with residue $-m$.
}

## Notes

- **Warning on non-isolated singularities:** $\log z$ at $z = 0$ (branch point) and $\csc(\pi/z)$ at $z = 0$ (whose pole set $P = \{1/n : n \in \mathbb{Z} \setminus \{0\}\}$ has $0 \in P'$) are *not* isolated singularities and have no Laurent expansion on any punctured open disc $D^*(0, r)$.
- In our RH notes: $\zeta(s)$ has a **simple pole** at $s = 1$ with residue $1$ ([[def-riemann-zeta]]), and $\Gamma(s)$ has **simple poles** at $s = 0, -1, -2, \dots$ ([[def-gamma]]).
