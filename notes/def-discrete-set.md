---
id: def-discrete-set
title: Discrete set (and closed discrete subset of Ω)
type: def
status: verified
depends_on:
  - def-accumulation-point
  - def-open-disc
symbols: []
---

## Intuition

A set $P$ is **discrete** if every point of $P$ sits alone inside some small disc containing no other points of $P$. In complex analysis, we usually need the slightly stronger condition that points of $P$ also cannot pile up at any point of the ambient domain $\Omega$—that is, **$P$ is closed and discrete in $\Omega$** (for example, the poles of a [[def-meromorphic|meromorphic]] function or the zeros of a nonzero [[def-holomorphic|holomorphic]] function).

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set, let $P \subset \Omega$, and let $P'$ denote the [[def-accumulation-point|derived set]] of $P$ (the set of all accumulation points of $P$ in $\mathbb{C}$).

1. $P$ is **discrete** (in the subspace topology) if every $p \in P$ is an [[def-accumulation-point|isolated point]] of $P$:
   $$\forall p \in P,\ \exists r > 0 \quad\text{such that}\quad D(p, r) \cap P = \{p\}$$
   (equivalently, $P' \cap P = \emptyset$).
2. $P$ is a **closed discrete subset of $\Omega$** (often abbreviated "discrete in $\Omega$" in complex analysis) if $P$ has no [[def-accumulation-point|accumulation point]] in $\Omega$:
   $$\forall z_0 \in \Omega,\ \exists r > 0 \quad\text{such that}\quad D^*(z_0, r) \cap P = \emptyset$$
   (equivalently, $P' \cap \Omega = \emptyset$, i.e. $P$ is both discrete and relatively closed in $\Omega$).

## Equivalent characterizations

- **Finite on compacta (in $\mathbb{C}$):** A subset $P \subset \Omega$ is closed discrete in $\Omega$ iff $P \cap K$ is **finite** for every compact subset $K \subset \Omega$ (by Bolzano–Weierstrass: an infinite subset of a compact set $K \subset \Omega$ has an accumulation point in $K \subset \Omega$).
- **Countability:** Since every open set $\Omega \subset \mathbb{C}$ is a countable union of compact subsets, every closed discrete subset of $\Omega$ is finite or countably infinite.

## Notes

- **Why "discrete" alone is weaker than "closed discrete in $\Omega$":**
  - Take $P = \{1/n : n \in \mathbb{Z}_{\ge 1}\}$. Every $1/n$ is isolated in $P$, so $P$ is **discrete** in the subspace topology ($P' \cap P = \emptyset$).
  - However, $P' = \{0\}$, so $P$ is **closed discrete in $\mathbb{C} \setminus \{0\}$** ($P' \cap (\mathbb{C} \setminus \{0\}) = \emptyset$) yet **not** closed discrete in $\mathbb{C}$ ($0 \in P' \cap \mathbb{C}$).
- **Where this is used:**
  - [[def-meromorphic]]: the pole set $P$ of a meromorphic function on $\Omega$ must be a closed discrete subset of $\Omega$.
  - [[thm-identity-complex]]: the zero set of any non-identically-zero holomorphic function on a connected open set $\Omega$ is a closed discrete subset of $\Omega$.
