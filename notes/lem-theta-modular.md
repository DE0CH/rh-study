---
id: lem-theta-modular
title: Jacobi theta transformation via Poisson summation
type: lemma
status: blackbox
depends_on: []
symbols:
  - "\\vartheta(x): Jacobi theta function \\sum_{n \\in \\mathbb{Z}} e^{-\\pi n^2 x}"
  - "\\psi_\\theta(x): half-theta sum \\sum_{n=1}^\\infty e^{-\\pi n^2 x}"
---

## Intuition

The Gaussian $f(u) = e^{-\pi x u^2}$ is its own Fourier transform up to scaling $x \mapsto 1/x$. Applying Poisson summation turns that self-duality into a functional equation for the theta series $\vartheta(x)$, which becomes the exact engine behind [[thm-analytic-continuation]] and [[thm-functional-equation]].

## Statement

For real $x > 0$, set

$$\vartheta(x) = \sum_{n=-\infty}^{\infty} e^{-\pi n^2 x} = 1 + 2\psi_\theta(x), \qquad \psi_\theta(x) = \sum_{n=1}^{\infty} e^{-\pi n^2 x}.$$

Then

$$\vartheta\!\left(\frac{1}{x}\right) = \sqrt{x}\,\vartheta(x), \qquad\text{equivalently}\qquad \psi_\theta\!\left(\frac{1}{x}\right) = \sqrt{x}\,\psi_\theta(x) + \frac{\sqrt{x} - 1}{2}.$$

## Proof

- Apply Poisson summation $\sum_{n \in \mathbb{Z}} f(n) = \sum_{k \in \mathbb{Z}} \hat{f}(k)$ to $f(u) = e^{-\pi x u^2}$. {
  - The Fourier transform is $\hat{f}(\xi) = \int_{-\infty}^\infty e^{-\pi x u^2} e^{-2\pi i u \xi}\,du = x^{-1/2} e^{-\pi \xi^2 / x}$.
  - Summing over integers gives $\vartheta(x) = x^{-1/2} \vartheta(1/x)$.
}
- Substitute $\vartheta(x) = 1 + 2\psi_\theta(x)$ to isolate the one-sided sum $\psi_\theta(x)$. {
  - $1 + 2\psi_\theta(1/x) = \sqrt{x}(1 + 2\psi_\theta(x)) \implies \psi_\theta(1/x) = \sqrt{x}\,\psi_\theta(x) + \frac{\sqrt{x}-1}{2}$.
}

## Notes

- Note that $\psi_\theta(x)$ decays super-exponentially as $x \to \infty$ ($\psi_\theta(x) = O(e^{-\pi x})$), which is why splitting the Mellin integral at $x = 1$ in [[thm-analytic-continuation]] produces an integral that converges for **all** $s \in \mathbb{C}$.
