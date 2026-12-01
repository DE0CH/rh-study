---
id: def-accumulation-point
title: Accumulation point (limit point)
type: def
status: verified
depends_on:
  - def-open-disc
symbols:
  - "S': derived set (set of all accumulation points of S)"
---

## Intuition

An **accumulation point** of a set $S \subset \mathbb{C}$ is a point $z_0 \in \mathbb{C}$ where points of $S$ pile up arbitrarily closely—even after throwing $z_0$ itself away. Note that $z_0$ does **not** have to belong to $S$ (for example, $0$ is an accumulation point of $\{1/n : n \ge 1\}$ even though $0 \notin S$). A subset $P \subset \Omega$ with $P' \cap \Omega = \emptyset$ is a [[def-discrete-set|closed discrete subset]] of $\Omega$.

## Statement

Let $S \subset \mathbb{C}$ (more generally, a subset of a metric or topological space $X$) and let $z_0 \in \mathbb{C}$.

1. $z_0$ is an **accumulation point** (also called a **limit point** or **cluster point**) of $S$ if every [[def-open-disc|punctured open disc]] centered at $z_0$ meets $S$:
   $$\forall \varepsilon > 0,\qquad D^*(z_0, \varepsilon) \cap S = \{z \in S : 0 < |z - z_0| < \varepsilon\} \ne \emptyset.$$
   (In a general topological space $X$: for every open set $U \subset X$ with $z_0 \in U$, $(U \setminus \{z_0\}) \cap S \ne \emptyset$.)
2. The **derived set** of $S$, denoted $S'$, is the set of all accumulation points of $S$:
   $$S' = \{z_0 \in \mathbb{C} : z_0 \text{ is an accumulation point of } S\}.$$
3. A point $z_0 \in S$ that is **not** an accumulation point of $S$ (i.e. $z_0 \in S \setminus S'$) is an **isolated point** of $S$: there exists $\varepsilon > 0$ such that $D(z_0, \varepsilon) \cap S = \{z_0\}$.

## Equivalent characterizations

- **Sequential form (in $\mathbb{C}$ / metric spaces):** $z_0$ is an accumulation point of $S$ iff there exists a sequence $(z_k)_{k=1}^\infty$ of points in $S \setminus \{z_0\}$ such that $\lim_{k \to \infty} z_k = z_0$.
- **Infinitely many points (in $T_1$ spaces, hence $\mathbb{C}$):** $z_0$ is an accumulation point of $S$ iff every open neighborhood $U \ni z_0$ contains **infinitely many** distinct points of $S$.
- **Closure:** The closure $\overline{S}$ equals $S \cup S'$, where $S'$ is the set of all accumulation points of $S$. In particular, $S$ is closed iff $S' \subset S$.

## Notes

- **Three concrete examples ($S \subset \mathbb{C}$):**
  - $S = \{1/n : n \in \mathbb{Z}_{\ge 1}\}$: its derived set is $S' = \{0\}$ (note $0 \notin S$). Thus $S' \cap (\mathbb{C} \setminus \{0\}) = \emptyset$ (a closed discrete subset of $\mathbb{C} \setminus \{0\}$), whereas $S' \cap \mathbb{C} = \{0\} \ne \emptyset$ (not a closed discrete subset of $\mathbb{C}$).
  - $S = \{0, -1, -2, \dots\}$ (the poles of [[def-gamma|Γ(s)]]): $S' = \emptyset$, so $S$ is a closed discrete subset of $\mathbb{C}$.
  - $S = \{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ (or any non-empty open subset of $\mathbb{C}$, or any open interval $(a, b) \subset \mathbb{R}$): $S' = \overline{S}$.
- **Where this enters RH:**
  - [[thm-identity-complex]]: agreement of two holomorphic functions on a set $S \subset \Omega$ with $S' \cap \Omega \ne \emptyset$ forces them to be equal everywhere on $\Omega$—and forces zeros of a non-zero holomorphic function to satisfy $Z(f)' \cap \Omega = \emptyset$.
  - [[def-meromorphic]]: the pole set $P \subset \Omega$ of a meromorphic function on $\Omega$ must satisfy $P' \cap \Omega = \emptyset$ (a [[def-discrete-set|closed discrete subset]] of $\Omega$).
