# Birth of the Electron

### [▶ Open the simulator: law.pajuhaan.com](https://law.pajuhaan.com)

**A live simulator of the Mother Law for the Electron.** It solves the paper's equation of motion in your browser. A rough cloud radiates its excess energy, closes into a single current ring and comes to rest with its clock still turning. The paper's observation rules then read the fine-structure constant, the magnetic anomaly and the mass from that cloud.

![The settled cloud, its current ring and the outgoing wave](docs/settled.jpg)

## The paper

> Mehrdad Pajuhaan, ***The Mother Law for the Electron: Mathematical Inevitability of the Single-Loop Ground State in C-Space*** (2026). Zenodo. [doi.org/10.5281/zenodo.25207793](https://doi.org/10.5281/zenodo.25207793)

This DOI always opens the latest version of the paper.

The equations, the observation rules, the proofs and the assumptions are in the paper. This repository holds only the simulator. The paper is a preprint, and the identification of this state with the electron is its proposal.

The law, with no incoming wave, for a two-component field $f(X,t)$ of unit norm on the complex plane:

$$
i\,\partial_t f=\frac{\delta E}{\delta f^*}+\frac12\,\mathcal J_f^*\,\partial_t D_0,
\qquad
E=\frac R2\int(|\nabla f|^2+|f|^2)\,d^2X
$$

The first term moves the cloud. The second is the reaction of the wave the cloud sends out, and it is what lets the cloud lose energy. No friction and no confining potential is added.

## Results

The main run starts from two separate peaks on the paper's 81² grid and ends at t = 32.

| Quantity | Simulator | Measured | Difference |
|---|---|---|---|
| α⁻¹ | 137.0359991632 | 137.035999177(21) | −1.4 × 10⁻⁸ |
| aₑ | 0.0011596521760 | 0.00115965218059(13) | −4.6 × 10⁻¹² |
| Mass | 510 995.811 eV | 510 998.95069(16) eV | −3.14 eV |

Two things to know when reading this table:

- **The value near 137 comes from the observation rules.** The same rules give 136.896 for a single point, 137.199 for an empty ring and 137.0359991635 for an exactly uniform disk. The job of the dynamics is to bring the cloud to the uniform disk.
- **The measured values are used only for comparison.** Newton's constant G enters only when the mass ratio mₑ/m_P is converted to eV.

![Readings and charts at the end of a 53² run](docs/readings.jpg)

*The pictures show a 53² run, so their last digits differ slightly from the 81² table.*

## What you can run

| Group | Starts |
|---|---|
| Free law | Two separate peaks, an algebraic tail, an ellipse with twisted spin, near equilibrium, a radial kick, a random cloud, a quiet vortex |
| Moving cloud | Wave fixed to the plane (the cloud radiates and stops), wave travelling with the cloud (constant speed, slower clock) |
| Ring acting back on the cloud | The paper's three starts, all reaching α⁻¹ = 137.0359991897 |
| Pulse to a second cloud | The birth of the first cloud, and weak pulses with aligned or opposite spins |

The ring model extends the cloud equation and uses a scalar response with 100 modes instead of 5, so its α⁻¹ differs from the free law's by design.

You can also kick a cloud, follow points inside it, move along the timeline or the charts, and enlarge any of the three views. The grid can be 41², 53² or 81². Pulse and ring runs use at most 53². An 81² run takes several minutes, and 41² is the quick choice.

The page is in English, Persian, German and Japanese, with light and dark themes. It needs a browser with WebGL2.

## Hopf view

The **Hopf** button next to the theme switch opens three linked pictures under the main views. You can also open it directly at [law.pajuhaan.com/#hopf](https://law.pajuhaan.com/#hopf).

![Circles of the Hopf fibration for several θ, the sphere CP¹ and the Eguchi–Hanson fibre surface](docs/hopf.jpg)

- **S³.** At each point of the cloud the two amplitudes, scaled to unit length, are a point of S³. All points with the same spin direction form a circle, and all circles with the same θ form a torus. The picture is a stereographic projection, with one θ or several nested tori. A bead runs along the chosen circle with the cloud's clock.
- **CP¹.** The sphere of spin directions. Drag the point or use the slider to change θ. The small points are the directions in the running cloud, and "Follow the cloud" sets θ to its mean direction.
- **Eguchi–Hanson.** The fibre circle at each radius y, embedded without distortion. It shrinks to a point at the bolt, y = 1. The orange ring is the equal-action cut y = 2^(1/4).

In the paper's proposal the electron is one occupied cycle of the A₁ geometry, whose metric is Eguchi–Hanson. This view only displays the state. It does not enter the calculation.

## Run it locally

Open `public/index.html` in a browser. It is one self-contained file. Only the web fonts are loaded from the network, and system fonts take over without them.

To rebuild it after a change, with Node.js and no packages to install:

```sh
node build.js
```

## Check the numbers without the page

```sh
node tools/verify.js 81 pair 32          # main run, printed at full precision
node tools/verify.js 41 pair 32          # the same on a small grid, a few seconds
node tools/verify-models.js joint        # ring acting back on the cloud
node tools/verify-models.js carried      # cloud moving with its wave
node tools/verify-models.js link 33      # pulse to a second cloud
node tools/verify-models.js dots         # points inside the cloud
```

## Structure

| Path | Contents |
|---|---|
| `src/engine.js` | The law of motion (8th-order derivatives, Runge–Kutta steps, 64-bit arithmetic) and the observation rules |
| `src/models.js` | Ring model, moving cloud, second cloud, points inside the cloud |
| `src/worker.js` | Two background threads: one integrates, one reads |
| `src/constants.json`, `src/joint.json` | Fixed constants of the observation rules, computed from the paper's formulas |
| `src/hopf.js` | The Hopf view |
| `src/page.html`, `src/strings.js` | Interface, WebGL views and the texts in four languages |
| `build.js` | Joins `src/` into `public/index.html` |
| `public/` | What the website serves |

## Deployment

Cloudflare Pages is connected to this repository, and every push to `main` is deployed.

- Framework preset: None
- Build command: `node build.js`
- Build output directory: `public`
- Production branch: `main`
- Custom domain: `law.pajuhaan.com`

## Citing

Please cite the paper:

```bibtex
@misc{pajuhaan2026motherlaw,
  author    = {Pajuhaan, Mehrdad},
  title     = {The Mother Law for the Electron: Mathematical Inevitability of the Single-Loop Ground State in C-Space},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25207793},
  url       = {https://doi.org/10.5281/zenodo.25207793}
}
```
