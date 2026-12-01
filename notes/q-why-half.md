---
id: q-why-half
title: Why doesn't the functional equation alone force Re(ρ) = 1/2?
type: question
status: question
depends_on:
  - conj-riemann-hypothesis
  - thm-functional-equation
  - thm-euler-product
symbols: []
---

## Intuition

At first glance, $\xi(s) = \xi(1-s)$ and $\xi(\bar{s}) = \overline{\xi(s)}$ look very restrictive. Why can't we prove [[conj-riemann-hypothesis]] directly from [[thm-functional-equation]] and standard complex analysis?

## Statement

**Guiding question for auditing any proposed proof of RH:**
Where does the argument use **both** the [[thm-functional-equation]] *and* the [[thm-euler-product]] (or another genuinely arithmetic input)?

## Proof

- **Obstruction 1 — Davenport–Heilbronn counterexample (1936):** {
  - There exists a Dirichlet series $f(s)$ (a linear combination of two Dirichlet $L$-functions mod $5$) that satisfies a Riemann-type functional equation $F(s) = F(1-s)$ with the exact same $\Gamma$-factor, yet has **infinitely many zeros $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 1$** (hence $\operatorname{Re}(s) \ne \frac{1}{2}$).
  - What $f(s)$ lacks is an **Euler product** ([[thm-euler-product]]).
  - **Audit check:** Any purported proof that only invokes analytic continuation, order-1 growth, and $\xi(s) = \xi(1-s)$ *must* contain a hidden gap, because it would also apply to Davenport–Heilbronn.
}
- **Obstruction 2 — Euler products alone aren't enough either:** {
  - Many Dirichlet series with Euler products but no functional equation fail RH.
  - Even combining both, in the function-field analogue (Weil conjectures / Deligne), the critical ingredient that pins zeros to the line is a **positivity / intersection-form / Frobenius-eigenvalue** mechanism—not bare complex analysis.
}

## Notes

- Keep this node pinned when reading any new proof attempt: mark which step genuinely couples the multiplicative structure (Euler product / primes) with the additive/spectral structure (functional equation / Fourier duality).
