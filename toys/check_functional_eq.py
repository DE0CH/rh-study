"""
Disposable numerical falsification / sanity-check template.

Run with:
    uv run --project toys python toys/check_functional_eq.py

Demonstrates the workflow for auditing a claimed lemma or inequality:
evaluate both sides on a grid in the critical strip at high precision and report
the worst relative/absolute discrepancy.
"""

from __future__ import annotations

import mpmath as mp


def xi(s: mp.mpc) -> mp.mpc:
    return mp.mpf("0.5") * s * (s - 1) * mp.power(mp.pi, -s / 2) * mp.gamma(s / 2) * mp.zeta(s)


def check_functional_equation() -> None:
    mp.mp.dps = 30
    sigmas = [mp.mpf(k) / 10 for k in range(1, 10)]
    ts = [mp.mpf(t) for t in [0.5, 5, 14.13472514173469379, 25, 50]]

    max_rel = mp.mpf("0")
    worst = None
    for sigma in sigmas:
        for t in ts:
            s = mp.mpc(sigma, t)
            lhs = xi(s)
            rhs = xi(1 - s)
            denom = max(abs(lhs), mp.mpf("1e-30"))
            rel = abs(lhs - rhs) / denom
            if rel > max_rel:
                max_rel = rel
                worst = (sigma, t, rel)

    print(f"Checked {len(sigmas) * len(ts)} grid points at {mp.mp.dps} dps.")
    print(f"Max relative error |xi(s) - xi(1-s)| / |xi(s)|: {mp.nstr(max_rel, 6)} at s={worst[:2]}")


def check_first_zeros(n: int = 10) -> None:
    mp.mp.dps = 25
    print(f"\nFirst {n} critical-line zeros via mpmath.zetazero:")
    for k in range(1, n + 1):
        rho = mp.zetazero(k)
        val = abs(mp.zeta(rho))
        print(f"  rho_{k:2d} = 0.5 + {mp.nstr(rho.imag, 12)}i   |zeta(rho)| = {mp.nstr(val, 4)}")


if __name__ == "__main__":
    check_functional_equation()
    check_first_zeros(10)
