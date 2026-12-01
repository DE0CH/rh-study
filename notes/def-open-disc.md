---
id: def-open-disc
title: Open disc D(z₀, r) and punctured disc D*(z₀, r)
type: def
status: verified
depends_on: []
symbols:
  - "D(z_0, r): open disc \\{z \\in \\mathbb{C} : |z - z_0| < r\\}"
  - "D^*(z_0, r): punctured open disc \\{z \\in \\mathbb{C} : 0 < |z - z_0| < r\\}"
---

## Intuition

$D(z_0, r)$ is the open circle of radius $r$ centered at $z_0$ in $\mathbb{C}$—the complex-plane version of an open interval $(x_0 - r, x_0 + r)$. Removing the center gives the **punctured open disc** $D^*(z_0, r)$, which is how we talk about points arbitrarily close to $z_0$ *without* evaluating at $z_0$ itself (essential for limits, [[def-accumulation-point|accumulation points]], and [[def-isolated-singularity|isolated singularities]]).

## Statement

For a center $z_0 \in \mathbb{C}$ and a real radius $r > 0$:

1. The **open disc** of radius $r$ centered at $z_0$ is
   $$D(z_0, r) = \{z \in \mathbb{C} : |z - z_0| < r\}.$$
2. The **punctured open disc** (or deleted neighborhood) of radius $r$ centered at $z_0$ is
   $$D^*(z_0, r) = D(z_0, r) \setminus \{z_0\} = \{z \in \mathbb{C} : 0 < |z - z_0| < r\}.$$

## Basic topological properties

- **Neighborhood basis for $\mathbb{C}$:** A subset $\Omega \subset \mathbb{C}$ is open iff for every $z_0 \in \Omega$ there exists $r > 0$ such that $D(z_0, r) \subset \Omega$.
- **Connectedness:** Both $D(z_0, r)$ and $D^*(z_0, r)$ are connected open subsets of $\mathbb{C}$ (though $D(z_0, r)$ is simply connected while $D^*(z_0, r)$ has a hole at $z_0$, which is why winding numbers around $z_0$ and residues at $z_0$ can be nonzero).
- **Related notation:** The **closed disc** is $\overline{D}(z_0, r) = \{z \in \mathbb{C} : |z - z_0| \le r\}$ and its **boundary circle** is $\partial D(z_0, r) = \{z \in \mathbb{C} : |z - z_0| = r\}$.

## Notes

- **Where $D$ and $D^*$ appear in these notes:**
  - [[def-holomorphic]]: a function $f$ holomorphic on $\Omega$ satisfies that for every $z_0 \in \Omega$, there exists $r > 0$ with $D(z_0, r) \subset \Omega$ on which $f$ equals a convergent Taylor series centered at $z_0$.
  - [[def-accumulation-point]]: $z_0$ is an accumulation point of $S$ iff $D^*(z_0, \varepsilon) \cap S \ne \emptyset$ for every $\varepsilon > 0$.
  - [[def-isolated-singularity]]: $z_0$ is an isolated singularity of $f$ iff $f$ is holomorphic on some punctured disc $D^*(z_0, r)$, where $f$ admits a Laurent expansion.
