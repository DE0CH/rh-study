---
id: def-riemann-zeta
title: Riemann zeta function ζ(s)
type: def
status: verified
depends_on:
  - def-zeta-dirichlet
  - thm-analytic-continuation
  - thm-identity-complex
symbols:
  - "\\zeta(s): Riemann zeta function, meromorphic on \\mathbb{C} with a unique simple pole at s = 1"
  - "\\eta(s): Dirichlet eta (alternating zeta) function \\sum_{n=1}^\\infty (-1)^{n-1} n^{-s}"
---

## Intuition

The Dirichlet series $\sum_{n=1}^\infty n^{-s}$ only converges for $\operatorname{Re}(s) > 1$, yet by [[thm-identity-complex]] there is a **unique** meromorphic function on all of $\mathbb{C}$ agreeing with it there. That globally extended function is the Riemann zeta function $\zeta(s)$—the object whose zeros [[conj-riemann-hypothesis]] describes.

## Statement

The **Riemann zeta function** $\zeta : \mathbb{C} \setminus \{1\} \to \mathbb{C}$ is the unique [[def-meromorphic|meromorphic]] function on $\mathbb{C}$ satisfying:

1. **Dirichlet series (half-plane $\operatorname{Re}(s) > 1$):**
   $$\zeta(s) = \sum_{n=1}^{\infty} n^{-s} \qquad (\operatorname{Re}(s) > 1),$$
   as defined in [[def-zeta-dirichlet]].
2. **Meromorphic continuation:** $\zeta(s)$ is [[def-holomorphic|holomorphic]] on $\mathbb{C} \setminus \{1\}$ with a single [[def-isolated-singularity|simple pole]] at $s = 1$ of residue $1$ (established in [[thm-analytic-continuation]]).

On the half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$ (which contains the critical strip $\{s \in \mathbb{C} : 0 < \operatorname{Re}(s) < 1\}$), $\zeta(s)$ also admits the explicit alternating-series representation

$$\zeta(s) = \frac{1}{1 - 2^{1-s}} \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^s} = \frac{\eta(s)}{1 - 2^{1-s}} \qquad \left(\operatorname{Re}(s) > 0,\; s \ne 1 + \frac{2\pi i k}{\log 2}\ \forall k \in \mathbb{Z}\right).$$

## Well-definedness (uniqueness & eta formula)

- **Uniqueness of $\zeta(s)$ on $\mathbb{C}$:** {
  - Any two meromorphic functions on the connected open set $\mathbb{C}$ that agree on the non-empty open half-plane $\{s \in \mathbb{C} : \operatorname{Re}(s) > 1\}$ must coincide identically on $\mathbb{C}$ by [[thm-identity-complex]].
  - Existence is provided by [[thm-analytic-continuation]].
}
- **Validity of the Dirichlet eta representation on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$:** {
  - For all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$, split $\sum_{n=1}^\infty n^{-s}$ into odd and even indices:
    $$\eta(s) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^s} = \sum_{n=1}^{\infty} \frac{1}{n^s} - 2\sum_{m=1}^{\infty} \frac{1}{(2m)^s} = \left(1 - 2^{1-s}\right)\zeta(s).$$
  - By summation by parts (Dirichlet's test for uniform convergence), $\eta(s) = \sum_{n=1}^\infty (-1)^{n-1} n^{-s}$ converges locally uniformly—hence defines a holomorphic function—on $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$.
  - By [[thm-identity-complex]], $\eta(s) = (1 - 2^{1-s})\zeta(s)$ holds for all $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 0$ ($s \ne 1$), giving an elementary continuation of $\zeta(s)$ to $\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$ without needing [[lem-theta-modular]].
}

## Notes

- **Key special values:**
  - $\zeta(2) = \frac{\pi^2}{6}$ (Basel problem), $\zeta(2k) = \frac{(-1)^{k+1} B_{2k} (2\pi)^{2k}}{2(2k)!}$ for $k \in \mathbb{Z}_{\ge 1}$.
  - $\zeta(0) = -\frac{1}{2}$ and $\zeta(-n) = -\frac{B_{n+1}}{n+1}$ for $n \in \mathbb{Z}_{\ge 1}$ (in particular $\zeta(-1) = -\frac{1}{12}$ and $\zeta(-2k) = 0$; see [[cor-trivial-zeros]]).
  - Laurent expansion as $s \to 1$: $\zeta(s) = \frac{1}{s - 1} + \gamma_0 + O(s - 1)$, where $\gamma_0 \approx 0.5772156649$ is the Euler–Mascheroni constant.
- **Completed form:** Multiplying by $\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)$ produces the entire function [[def-completed-xi]] satisfying [[thm-functional-equation]].
