---
id: def-accumulation-point
title: Accumulation point (limit point) and discrete set
type: def
status: verified
depends_on:
  - def-open-disc
symbols:
  - "S': derived set (set of all accumulation points of S)"
---

## Intuition

An **accumulation point** of a set $S \subset \mathbb{C}$ is a point $z_0$ where points of $S$ pile up arbitrarily closely—even after throwing $z_0$ itself away. Note that $z_0$ does **not** have to belong to $S$ (for example, $0$ is an accumulation point of $\{1/n : n \ge 1\}$ even though $0 \notin S$). Conversely, a set with **no** accumulation point inside a domain $\Omega$ is **discrete** in $\Omega$.

## Statement

Let $S \subset \mathbb{C}$ (more generally, a subset of a metric or topological space $X$) and let $z_0 \in \mathbb{C}$.

1. $z_0$ is an **accumulation point** (also called a **limit point** or **cluster point**) of $S$ if every [[def-open-disc|punctured open disc]] around $z_0$ meets $S$:
   $$\forall \varepsilon > 0,\qquad D^*(z_0, \varepsilon) \cap S = \{z \in S : 0 < |z - z_0| < \varepsilon\} \ne \emptyset.$$
   (In a general topological space $X$: every open neighborhood $U \ni z_0$ satisfies $(U \setminus \{z_0\}) \cap S \ne \emptyset$.)
   For a subset $\Omega \subset \mathbb{C}$, saying that **$S$ has an accumulation point in $\Omega$** means simply that there exists an element $z_0 \in \Omega$ which is an accumulation point of $S$—equivalently, $S' \cap \Omega \ne \emptyset$.
2. A point $z_0 \in S$ that is **not** an accumulation point of $S$ is an **isolated point** of $S$: there exists $\varepsilon > 0$ such that $D(z_0, \varepsilon) \cap S = \{z_0\}$.
3. A subset $P \subset \Omega$ is **discrete in $\Omega$** if no element $z_0 \in \Omega$ is an accumulation point of $P$—equivalently, $P' \cap \Omega = \emptyset$ (any accumulation point of $P$ in $\mathbb{C}$ must lie outside $\Omega$, e.g. on $\partial\Omega$).

## Equivalent characterizations

- **Sequential form (in $\mathbb{C}$ / metric spaces):** $z_0$ is an accumulation point of $S$ iff there exists a sequence $(z_k)_{k=1}^\infty$ of points in $S \setminus \{z_0\}$ such that $\lim_{k \to \infty} z_k = z_0$.
- **Infinitely many points (in $T_1$ spaces, hence $\mathbb{C}$):** $z_0$ is an accumulation point of $S$ iff every open neighborhood $U \ni z_0$ contains **infinitely many** distinct points of $S$.
- **Closure:** The closure $\overline{S}$ equals $S \cup S'$, where $S'$ is the set of all accumulation points of $S$. In particular, $S$ is closed iff $S' \subset S$.

## Notes

- **Three concrete examples in $\mathbb{C}$:**
  - $S = \{1/n : n \in \mathbb{Z}_{\ge 1}\}$: its unique accumulation point in $\mathbb{C}$ is $z_0 = 0 \notin S$. Thus $S$ is **discrete in $\mathbb{C} \setminus \{0\}$**, but **not** discrete in $\mathbb{C}$.
  - $S = \{0, -1, -2, \dots\}$ (the poles of [[def-gamma|Γ(s)]]): has **no** accumulation point in $\mathbb{C}$ ($S' = \emptyset$), so $S$ is discrete in $\mathbb{C}$.
  - $S = \{\operatorname{Re}(s) > 1\}$ (or any non-empty open set, or any interval $(a, b) \subset \mathbb{R}$): **every** point of $\overline{S}$ is an accumulation point of $S$.
- **Where this enters RH:**
  - [[thm-identity-complex]]: agreement of two holomorphic functions on a set with an accumulation point **inside** $\Omega$ forces them to be equal everywhere on $\Omega$—and forces zeros of a non-zero holomorphic function to be isolated.
  - [[def-meromorphic]]: poles of a meromorphic function on $\Omega$ must form a discrete subset of $\Omega$ (no accumulation point of poles inside $\Omega$).
