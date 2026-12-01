---
id: def-meromorphic
title: Meromorphic function
type: def
status: verified
depends_on:
  - def-holomorphic
  - def-isolated-singularity
  - def-accumulation-point
symbols:
  - "\\mathcal{M}(\\Omega): field of meromorphic functions on a connected open set \\Omega \\subset \\mathbb{C}"
  - "\\widehat{\\mathbb{C}}: Riemann sphere \\mathbb{C} \\cup \\{\\infty\\}"
---

## Intuition

A **meromorphic** function is "holomorphic except for isolated poles"—no essential singularities, no branch cuts, and poles are never allowed to pile up inside the domain. Meromorphic functions are to holomorphic functions what rational functions $p(z)/q(z)$ are to polynomials: they form a **field** (you can divide by any non-identically-zero holomorphic function without leaving the class).

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set. A function $f$ is **meromorphic on $\Omega$** (written $f \in \mathcal{M}(\Omega)$) if there exists a subset $P \subset \Omega$ such that:

1. $P$ is **[[def-accumulation-point|discrete]]** in $\Omega$: no element $z_0 \in \Omega$ is an [[def-accumulation-point|accumulation point]] of $P$ (equivalently, $P' \cap \Omega = \emptyset$).
2. $f$ is [[def-holomorphic|holomorphic]] on $\Omega \setminus P$.
3. Every point $z_0 \in P$ is a **pole** of $f$ (not an essential singularity; see [[def-isolated-singularity]]).

## Equivalent viewpoints

- **Equivalent viewpoints:** {
  - *Riemann-sphere map:* $f$ is meromorphic on $\Omega$ iff extending $f(z_0) = \infty$ at each pole $z_0 \in P$ yields a holomorphic map $f : \Omega \to \widehat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$ (not identically $\infty$ on any connected component).
  - *Local quotients:* Every meromorphic function on $\Omega$ is locally a quotient $g(z)/h(z)$ of holomorphic functions with $h \not\equiv 0$ (and on any domain $\Omega \subset \mathbb{C}$, globally a quotient of holomorphic functions via Weierstrass factorization).
  - *Field structure:* On a connected open set $\Omega$, $\mathcal{M}(\Omega)$ is a field (sums, products, derivatives, and reciprocals of non-zero meromorphic functions remain meromorphic; non-zero holomorphic functions have isolated zeros by [[thm-identity-complex]], so their reciprocals only introduce isolated poles).
}

## Notes

- **Why "no accumulation point of poles in $\Omega$" matters:** $\Gamma(s)$ has infinitely many poles at $0, -1, -2, \dots$, yet is still meromorphic on all of $\mathbb{C}$ because those poles have no finite limit point. By contrast, $\frac{1}{\sin(\pi/z)}$ has poles at $z = 1/n \to 0$, so it is meromorphic on $\mathbb{C} \setminus \{0\}$ but **not** on $\mathbb{C}$.
- **Inventory of meromorphic functions in our RH notes:**
  - [[def-completed-xi|ξ(s)]]: entire (meromorphic with $P = \emptyset$).
  - [[def-riemann-zeta|ζ(s)]]: meromorphic on $\mathbb{C}$ with $P = \{1\}$ (one simple pole).
  - [[def-gamma|Γ(s)]]: meromorphic on $\mathbb{C}$ with $P = \{0, -1, -2, \dots\}$.
  - $-\zeta'(s)/\zeta(s)$: meromorphic on $\mathbb{C}$ with simple poles at $s = 1$ (residue $+1$) and at every zero of $\zeta(s)$ (residue $-m_\rho$), which is why [[thm-explicit-formula]] can pick up all zeros via the residue theorem.
