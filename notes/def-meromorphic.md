---
id: def-meromorphic
title: Meromorphic function
type: def
status: verified
depends_on:
  - def-holomorphic
  - def-isolated-singularity
  - def-discrete-set
symbols:
  - "\\mathcal{M}(\\Omega): field of meromorphic functions on a connected open set \\Omega \\subset \\mathbb{C}"
  - "\\widehat{\\mathbb{C}}: Riemann sphere \\mathbb{C} \\cup \\{\\infty\\}"
---

## Intuition

A function **meromorphic on $\Omega$** is holomorphic on $\Omega$ except at a [[def-discrete-set|closed discrete subset]] $P \subset \Omega$ of poles—no essential singularities, no branch cuts, and no element of $\Omega$ belongs to $P'$. Meromorphic functions are to holomorphic functions what rational functions $p(z)/q(z)$ are to polynomials: on a connected open set $\Omega$, they form a **field** (you can divide by any non-identically-zero $h \in \mathcal{O}(\Omega)$ without leaving $\mathcal{M}(\Omega)$).

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set. A function $f$ is **meromorphic on $\Omega$** (written $f \in \mathcal{M}(\Omega)$) if there exists a subset $P \subset \Omega$ such that:

1. $P$ is a [[def-discrete-set|closed discrete subset]] of $\Omega$.
2. $f$ is [[def-holomorphic|holomorphic]] on $\Omega \setminus P$.
3. Every point $z_0 \in P$ is a **pole** of $f$ (not an essential singularity; see [[def-isolated-singularity]]).

## Equivalent viewpoints

- **Equivalent viewpoints:** {
  - *Riemann-sphere map:* $f$ is meromorphic on $\Omega$ iff extending $f(z_0) = \infty$ at each pole $z_0 \in P$ yields a holomorphic map $f : \Omega \to \widehat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$ (not identically $\infty$ on any connected component).
  - *Local quotients:* $f$ is meromorphic on $\Omega$ iff for every $z_0 \in \Omega$, there exist $r > 0$ with $D(z_0, r) \subset \Omega$ and functions $g, h \in \mathcal{O}(D(z_0, r))$ with $h \not\equiv 0$ such that $f(z) = g(z)/h(z)$ for all $z \in D(z_0, r) \setminus P$ (and globally on $\Omega$, $f$ is a quotient of two functions in $\mathcal{O}(\Omega)$ via Weierstrass factorization).
  - *Field structure:* On a connected open set $\Omega$, $\mathcal{M}(\Omega)$ is a field (sums, products, derivatives, and reciprocals of non-identically-zero meromorphic functions remain meromorphic; the zero set $Z(h)$ of any non-identically-zero $h \in \mathcal{O}(\Omega)$ is a closed discrete subset of $\Omega$ by [[thm-identity-complex]], so $1/h$ only introduces poles forming a closed discrete subset of $\Omega$).
}

## Notes

- **Why $P' \cap \Omega = \emptyset$ matters:** $\Gamma(s)$ has infinitely many poles $P = \{0, -1, -2, \dots\}$, yet is still meromorphic on all of $\mathbb{C}$ because $P' = \emptyset$. By contrast, $\frac{1}{\sin(\pi/z)}$ has pole set $P = \{1/n : n \in \mathbb{Z} \setminus \{0\}\}$ with derived set $P' = \{0\}$, so it is meromorphic on $\mathbb{C} \setminus \{0\}$ ($P' \cap (\mathbb{C}\setminus\{0\}) = \emptyset$) but **not** on $\mathbb{C}$ ($0 \in P' \cap \mathbb{C}$).
- **Inventory of meromorphic functions in our RH notes:**
  - [[def-completed-xi|ξ(s)]]: entire (meromorphic with $P = \emptyset$).
  - [[def-riemann-zeta|ζ(s)]]: meromorphic on $\mathbb{C}$ with $P = \{1\}$ (one simple pole).
  - [[def-gamma|Γ(s)]]: meromorphic on $\mathbb{C}$ with $P = \{0, -1, -2, \dots\}$.
  - $-\zeta'(s)/\zeta(s)$: meromorphic on $\mathbb{C}$ with simple poles at $s = 1$ (residue $+1$) and at every zero of $\zeta(s)$ (residue $-m_\rho$), which is why [[thm-explicit-formula]] can pick up all zeros via the residue theorem.
