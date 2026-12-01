---
id: thm-identity-complex
title: Identity theorem of complex analysis
type: thm
status: verified
depends_on:
  - def-holomorphic
  - def-meromorphic
  - def-accumulation-point
symbols:
  - "\\Omega \\subset \\mathbb{C}: connected open domain in the complex plane"
---

## Intuition

Unlike smooth real functions—which can agree on an entire interval and then diverge via a bump function—holomorphic functions are **rigid**. Knowing a holomorphic function on any subset $S \subset \Omega$ with an accumulation point $z_0 \in \Omega$ pins down every Taylor coefficient at $z_0$, and connectedness propagates equality across all of $\Omega$. This is why analytic/meromorphic continuation is **unique**, making [[def-riemann-zeta]] well-defined.

## Statement

Let $\Omega \subset \mathbb{C}$ be a **connected** open set, and let $f, g : \Omega \to \mathbb{C}$ be [[def-holomorphic|holomorphic]] functions. If the coincidence set

$$S = \{z \in \Omega : f(z) = g(z)\}$$

has an **[[def-accumulation-point|accumulation point]]** $z_0 \in \Omega$ (i.e. $S' \cap \Omega \ne \emptyset$), then $f(z) = g(z)$ for all $z \in \Omega$.

**Meromorphic corollary.** If $f, g$ are [[def-meromorphic|meromorphic]] on a connected open set $\Omega$ and agree on a subset $S \subset \Omega$ (away from poles) having an accumulation point $z_0 \in \Omega$ that is not a pole, then $f \equiv g$ as meromorphic functions on $\Omega$ (same poles and identical values everywhere else).

## Proof

- Replace $f, g$ by $h = f - g$, so it suffices to show that if $h$ is holomorphic on $\Omega$ and its zero set $Z(h) = \{z \in \Omega : h(z) = 0\}$ satisfies $Z(h)' \cap \Omega \ne \emptyset$, then $h \equiv 0$. {
  - Define the set of points where $h$ vanishes to infinite order:
    $$U = \{z \in \Omega : h^{(n)}(z) = 0 \text{ for all } n \ge 0\}.$$
  - We will show $U$ is **non-empty**, **closed** in $\Omega$, and **open** in $\Omega$; by connectedness of $\Omega$, $U = \Omega$, so $h \equiv 0$.
}
- **$U$ is non-empty:** let $z_0 \in \Omega$ be an accumulation point of $Z(h)$; then $z_0 \in U$. {
  - Choose a sequence $z_k \in Z(h) \setminus \{z_0\}$ with $z_k \to z_0$. By continuity, $h(z_0) = 0$.
  - Expand $h$ in its Taylor series $h(z) = \sum_{n=0}^\infty a_n (z - z_0)^n$ on an open disc $D(z_0, r) \subset \Omega$.
  - If not all $a_n = 0$, let $m \ge 1$ be the least index with $a_m \ne 0$, and write $h(z) = (z - z_0)^m \phi(z)$ where $\phi$ is holomorphic on $D(z_0, r)$ and $\phi(z_0) = a_m \ne 0$.
  - By continuity of $\phi$, there exists $\delta > 0$ such that $\phi(z) \ne 0$ on $D(z_0, \delta)$, so $h(z) \ne 0$ for all $0 < |z - z_0| < \delta$—contradicting $z_k \to z_0$ with $h(z_k) = 0$.
  - Hence $a_n = 0$ for all $n \ge 0$, so $z_0 \in U$.
}
- **$U$ is open in $\Omega$:** {
  - If $a \in U$, then all Taylor coefficients of $h$ at $a$ vanish, so $h \equiv 0$ on some open disc $D(a, r) \subset \Omega$.
  - Therefore every derivative $h^{(n)}$ vanishes identically on $D(a, r)$, giving $D(a, r) \subset U$.
}
- **$U$ is closed in $\Omega$:** {
  - Each derivative $h^{(n)} : \Omega \to \mathbb{C}$ is continuous, so $(h^{(n)})^{-1}(\{0\})$ is closed in $\Omega$.
  - Thus $U = \bigcap_{n=0}^\infty (h^{(n)})^{-1}(\{0\})$ is an intersection of closed sets, hence closed in $\Omega$.
}
- **Meromorphic corollary:** {
  - Let $P \subset \Omega$ be the union of the pole sets of $f$ and $g$. Since poles are isolated, $P$ is discrete in $\Omega$, so $\Omega' = \Omega \setminus P$ is still a **connected** open subset of $\mathbb{C}$ (removing discrete points from a connected open set in $\mathbb{R}^2$ preserves connectedness).
  - Applying the holomorphic theorem to $f, g$ on $\Omega'$ forces $f = g$ everywhere on $\Omega'$, and by continuity/Laurent uniqueness their poles and principal parts at every point of $P$ also coincide.
}

## Notes

- **Three hypotheses that cannot be dropped:**
  - *Connectedness of $\Omega$:* on two disjoint open discs, $f$ can be $0$ on one and $1$ on the other.
  - *Condition $S' \cap \Omega \ne \emptyset$:* $\sin(\pi / z)$ vanishes on $S = \{1/n : n \in \mathbb{Z}_{\ge 1}\} \subset \Omega = \mathbb{C} \setminus \{0\}$, whose derived set is $S' = \{0\}$, so $S' \cap \Omega = \emptyset$.
  - *Holomorphy (complex differentiability):* fails for $C^\infty(\mathbb{R})$ functions (e.g., $e^{-1/x^2}$ extended by $0$ on $x \le 0$ vanishes on $(-\infty, 0]$ without vanishing identically).
- **Direct corollary used throughout analytic number theory:** for any non-identically-zero holomorphic function $f$ on $\Omega$, its zero set $Z(f)$ satisfies $Z(f)' \cap \Omega = \emptyset$ (a [[def-discrete-set|closed discrete subset]] of $\Omega$). In particular, the non-trivial zeros of [[def-riemann-zeta]] have empty derived set in $\mathbb{C}$, so there are only finitely many in any bounded region $0 \le \operatorname{Im}(s) \le T$.
