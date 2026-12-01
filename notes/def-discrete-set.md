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

A set $P \subset \mathbb{C}$ is **discrete** if for every $p \in P$ there exists $r > 0$ such that $D(p, r) \cap P = \{p\}$. In complex analysis, we usually need the stronger condition that points of $P$ also cannot accumulate at any point of the ambient open set $\Omega$—that is, **$P$ is a closed discrete subset of $\Omega$** (for example, the poles of a [[def-meromorphic|meromorphic]] function on $\Omega$ or the zeros of a non-identically-zero [[def-holomorphic|holomorphic]] function on $\Omega$).

## Statement

Let $\Omega \subset \mathbb{C}$ be an open set, let $P \subset \Omega$, and let $P'$ denote the [[def-accumulation-point|derived set]] of $P$.

1. $P$ is **discrete** (in the subspace topology) if every $p \in P$ is an [[def-accumulation-point|isolated point]] of $P$:
   $$\forall p \in P,\ \exists r > 0 \quad\text{such that}\quad D(p, r) \cap P = \{p\}$$
   (equivalently, $P' \cap P = \emptyset$).
2. $P$ is a **closed discrete subset of $\Omega$** if no element $z_0 \in \Omega$ is an [[def-accumulation-point|accumulation point]] of $P$:
   $$\forall z_0 \in \Omega,\ \exists r > 0 \quad\text{such that}\quad D^*(z_0, r) \cap P = \emptyset$$
   (equivalently, $P' \cap \Omega = \emptyset$, i.e. $P$ is both discrete and closed in the subspace topology of $\Omega$).

## Equivalent characterizations

- **Finite on compacta:** A subset $P \subset \Omega$ is a closed discrete subset of $\Omega$ iff $P \cap K$ is **finite** for every compact subset $K \subset \Omega$ (by Bolzano–Weierstrass: any infinite subset of a compact set $K \subset \Omega$ has an element $z_0 \in K \subset \Omega$ belonging to $P'$).
- **Countability:** Since every open set $\Omega \subset \mathbb{C}$ is a countable union of compact subsets, every closed discrete subset of $\Omega$ is finite or countably infinite.

## Notes

- **Why "discrete" alone is weaker than "closed discrete subset of $\Omega$":**
  - Take $P = \{1/n : n \in \mathbb{Z}_{\ge 1}\}$. Every $1/n$ is an isolated point of $P$, so $P$ is **discrete** in the subspace topology ($P' \cap P = \emptyset$).
  - However, $P' = \{0\}$, so $P$ is a **closed discrete subset of $\mathbb{C} \setminus \{0\}$** ($P' \cap (\mathbb{C} \setminus \{0\}) = \emptyset$) yet **not** a closed discrete subset of $\mathbb{C}$ ($0 \in P' \cap \mathbb{C}$).
- **Where this is used:**
  - [[def-meromorphic]]: the pole set $P$ of a meromorphic function on $\Omega$ must be a closed discrete subset of $\Omega$.
  - [[thm-identity-complex]]: the zero set of any non-identically-zero holomorphic function on a connected open set $\Omega$ is a closed discrete subset of $\Omega$.
