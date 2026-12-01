"""
Disposable reactive Marimo notebook template for poking analytic estimates.

Run with:
    uv run --project toys marimo edit toys/explicit_formula_marimo.py
"""

import marimo

__generated_with = "0.10.0"
app = marimo.App()


@app.cell
def _():
    import marimo as mo
    import mpmath as mp
    return mo, mp


@app.cell
def _(mo):
    t_slider = mo.ui.slider(start=10.0, stop=100.0, step=0.25, value=14.13, label="Height t on Re(s) = 1/2")
    sigma_slider = mo.ui.slider(start=0.05, stop=0.95, step=0.05, value=0.50, label="Real part σ")
    mo.vstack([sigma_slider, t_slider])
    return sigma_slider, t_slider


@app.cell
def _(mo, mp, sigma_slider, t_slider):
    mp.mp.dps = 25
    s = mp.mpc(sigma_slider.value, t_slider.value)
    z_val = mp.zeta(s)
    hardy_val = mp.siegelz(t_slider.value)
    mo.md(
        f"""
        ### Point probe at $s = {sigma_slider.value:.2f} + {t_slider.value:.2f}i$

        - $|\\zeta(s)| = {mp.nstr(abs(z_val), 8)}$
        - $\\zeta(s) = {mp.nstr(z_val.real, 8)} + {mp.nstr(z_val.imag, 8)}i$
        - Hardy $Z(t) = {mp.nstr(hardy_val, 8)}$
        """
    )
    return hardy_val, s, z_val


if __name__ == "__main__":
    app.run()
