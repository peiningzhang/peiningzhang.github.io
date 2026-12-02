---
layout: paper
title: PocketVE
description: Stable and property-guided structure-based drug design with variance-exploding diffusion.
img: assets/img/projects/pocketve/denoised.gif
img_avoid_scaling: true
importance: 0
github: https://github.com/peiningzhang/PocketVE
category: research
---

<div class="paper-showcase" markdown="1">

<header class="pv-hero">
  <span class="pv-venue">NeurIPS 2026</span>
  <h1>PocketVE: Stable and Property-Guided Structure-Based Drug Design with Variance-Exploding Diffusion</h1>
  <p class="pv-authors">Peining Zhang · Jinbo Bi</p>
  <p>University of Connecticut</p>
  <nav class="pv-links" aria-label="Paper resources">
    <a href="https://github.com/peiningzhang/PocketVE"><i class="fa-brands fa-github" aria-hidden="true"></i>Code</a>
    <a href="https://arxiv.org/abs/2609.08101"><i class="fa-solid fa-book-open" aria-hidden="true"></i>Paper</a>
    <a href="https://arxiv.org/pdf/2609.08101"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i>PDF</a>
    <a href="{{ '/assets/pdf/pocketve/PocketVE_NeurIPS2026_Poster_v3.pdf' | relative_url }}"><i class="fa-solid fa-image" aria-hidden="true"></i>Poster</a>
    <a href="{{ '/assets/pdf/pocketve/PocketVE_NeurIPS2026_5min.pptx' | relative_url }}"><i class="fa-solid fa-display" aria-hidden="true"></i>Slides</a>
  </nav>
</header>

<figure class="pv-visual">
  <img src="{{ '/assets/img/projects/pocketve/generation.gif' | relative_url }}" alt="PocketVE sampling trajectory and denoised ligand predictions inside a protein binding pocket" fetchpriority="high">
  <figcaption>From noisy ligand atoms to a 3D ligand, conditioned on a protein binding pocket.</figcaption>
</figure>

<p class="pv-intro">PocketVE generates pocket-conditioned 3D ligands with controllable molecular properties and physically plausible geometry.</p>

Optimizing predicted binding scores or molecular properties can distort a generated ligand's 3D geometry. PocketVE treats physical geometry and property control as coupled objectives.

<p class="pv-note">The animation shows one recorded sampling trajectory with generated coordinates, without docking, minimization, or interpolation.</p>

## How PocketVE works

<figure>
  <a href="{{ '/assets/img/projects/pocketve/reference/method-overview.png' | relative_url }}">
    <img src="{{ '/assets/img/projects/pocketve/reference/method-overview.png' | relative_url }}" alt="PocketVE pipeline: VE coordinate denoising, discrete atom-type generation, classifier-free guidance, and training-time pocket perturbation" loading="lazy">
  </a>
  <figcaption>Method overview, adapted from Figure 1.</figcaption>
</figure>

1. **Pocket-aware denoising.** VE diffusion refines continuous ligand coordinates, while discrete flow matching generates atom types. Pocket-aware EDM input scaling preserves the shared protein–ligand coordinate frame at low noise.
2. **Property control at sampling time.** Multi-objective classifier-free guidance steers Vina, QED, and normalized synthetic accessibility (SA) objectives without external property classifiers.
3. **Training-time pocket regularization.** Bounded protein-coordinate perturbations reduce sensitivity to small changes in pocket coordinates.

## Geometry and molecular properties, evaluated together

On **CrossDocked2020**, evaluation follows **GenBench3D** over 100 test pockets, with 100 generated ligands per pocket. The main PocketVE configuration uses guidance scale **s = 5**.

<div class="pv-highlights">
  <div class="pv-highlight"><strong>80.6%</strong>3D validity<br>58.6% for guided TAGMol</div>
  <div class="pv-highlight"><strong>127.9</strong>Mean strain energy (kcal/mol)<br>457.4 for guided TAGMol</div>
  <div class="pv-highlight"><strong>26.4%</strong>Joint-Ref success<br>7.1% for guided TAGMol</div>
</div>

<div class="pv-table" markdown="1">

| Method               | Median<br>Vina Dock ↓<br>(kcal/mol) | Median<br>QED ↑ | Median<br>normalized SA ↑ | 3D<br>validity ↑ | Mean strain ↓<br>(kcal/mol) | Joint-Ref ↑ |
| -------------------- | ----------------------------------: | --------------: | ------------------------: | ---------------: | --------------------------: | ----------: |
| TargetDiff           |                               −7.91 |            0.48 |                      0.58 |            78.4% |                       306.0 |        5.7% |
| TAGMol (guided)      |                               −8.69 |            0.56 |                      0.56 |            58.6% |                       457.4 |        7.1% |
| PAFlow               |                               −9.49 |            0.50 |                      0.57 |            47.4% |                      1834.6 |        8.9% |
| **PocketVE (s = 5)** |                           **−8.89** |        **0.64** |                  **0.71** |        **80.6%** |                   **127.9** |   **26.4%** |

</div>

<p class="pv-note">Selected comparisons from Table 1. Joint-Ref measures the fraction matching or improving on the same pocket's reference ligand in Vina Dock, QED, and normalized SA. Lower Vina Dock is better; higher QED and normalized SA are better.</p>

PocketVE improves validity by **22.0 percentage points** and reduces mean strain by approximately **72%** relative to guided TAGMol. Relative to TargetDiff, validity is comparable while mean strain is lower. PAFlow achieves a stronger median Vina Dock score, illustrating the trade-off between predicted affinity and geometry.

<p class="pv-note">Computational scores do not establish experimental binding affinity.</p>

## Guidance is a trade-off

<figure>
  <a href="{{ '/assets/img/projects/pocketve/reference/guidance-validity.png' | relative_url }}">
    <img src="{{ '/assets/img/projects/pocketve/reference/guidance-validity.png' | relative_url }}" alt="Guidance study comparing 3D validity and predicted binding score" loading="lazy">
  </a>
  <figcaption>Guidance analysis from Figure 2. The horizontal axis uses negative median Vina Score, a different quantity from the median Vina Dock reported in the table above.</figcaption>
</figure>

Moderate guidance balances target-related objectives and geometric quality. Stronger guidance can distort geometry and shift the generated distribution. The paper also uses pocket-permutation and PoseCheck diagnostics to examine pocket specificity and steric compatibility.

## A representative pocket: 5D7N

<div id="pv-explorer" data-root="{{ '/assets/structures/pocketve/5d7n/' | relative_url }}">
  <div class="pv-explorer-controls">
    <label for="pv-ligand">Ligand</label>
    <select id="pv-ligand">
      <option value="pocketve">PocketVE</option>
      <option value="reference">Reference</option>
      <option value="tagmol">TAGMol</option>
      <option value="targetdiff">TargetDiff</option>
      <option value="paflow">PAFlow</option>
    </select>
    <button id="pv-load" type="button">Explore in 3D</button>
    <button id="pv-reset" type="button" disabled>Reset view</button>
  </div>
  <div id="pv-viewer" aria-label="Interactive 5D7N protein pocket and ligand" style="position: relative; height: 440px; width: 100%; background: #f8fafc; border-radius: 12px"></div>
  <p id="pv-status" class="pv-note" role="status">Load the viewer, then drag to rotate and scroll to zoom. Choose a method to compare its displayed ligand.</p>
</div>
<p class="pv-note">Structures are the selected top-ranked examples from the 5D7N case-study export (pocket index 68), matching the metrics below. The interactive viewer uses 3Dmol.js and requires WebGL.</p>
<script src="{{ '/assets/js/pocketve-viewer.js' | relative_url }}" defer></script>

<figure>
  <a href="{{ '/assets/img/projects/pocketve/reference/case-study-5d7n-full.png' | relative_url }}">
    <img src="{{ '/assets/img/projects/pocketve/reference/case-study-5d7n-full.png' | relative_url }}" alt="Reference ligand and generated ligands from TAGMol, TargetDiff, PAFlow, and PocketVE for pocket 5D7N" loading="lazy">
  </a>
  <figcaption>Representative examples for pocket 5D7N, from Figure 4. This single-pocket illustration complements the full benchmark.</figcaption>
</figure>

<div class="pv-table" markdown="1">

| Example    | Vina Dock ↓ (kcal/mol) | QED ↑ | Normalized SA ↑ |
| ---------- | ---------------------: | ----: | --------------: |
| Reference  |                  −8.11 |  0.77 |            0.81 |
| TAGMol     |                 −14.43 |  0.52 |            0.34 |
| TargetDiff |                 −12.62 |  0.25 |            0.44 |
| PAFlow     |                 −15.50 |  0.56 |            0.28 |
| PocketVE   |                 −13.20 |  0.71 |            0.72 |

</div>

For these displayed examples, PocketVE combines a favorable docking score with QED and normalized SA closer to the reference ligand. The strongest docking score alone does not imply the best balance of properties.

## Sampling efficiency

At s = 5, PocketVE samples 10,000 ligands in **234.1 seconds**: approximately **5.9× faster than TargetDiff** and **10.4× faster than TAGMol** under the reported setup.

<div class="pv-speeds" role="img" aria-label="Sampling time for 10,000 ligands: PocketVE 234.1 seconds, PAFlow 249.8 seconds, TargetDiff 1382.5 seconds, TAGMol 2433.3 seconds. Lower is better.">
  <div class="pv-speed"><strong>PocketVE</strong><span class="pv-track"><span class="pv-bar pv-bar-primary" style="width: 9.62%"></span></span><span>234.1 s</span></div>
  <div class="pv-speed"><span>PAFlow</span><span class="pv-track"><span class="pv-bar" style="width: 10.27%"></span></span><span>249.8 s</span></div>
  <div class="pv-speed"><span>TargetDiff</span><span class="pv-track"><span class="pv-bar" style="width: 56.82%"></span></span><span>1,382.5 s</span></div>
  <div class="pv-speed"><span>TAGMol</span><span class="pv-track"><span class="pv-bar" style="width: 100%"></span></span><span>2,433.3 s</span></div>
</div>

<p class="pv-note">Table 2: one NVIDIA A100, batch size 10, no mixed precision. Timings exclude docking, MMFF relaxation, and other post-processing.</p>

## Citation

```bibtex
@inproceedings{zhang2026pocketve,
  title={PocketVE: Stable and Property-Guided Structure-Based Drug Design with Variance-Exploding Diffusion},
  author={Zhang, Peining and Bi, Jinbo},
  booktitle={Advances in Neural Information Processing Systems},
  year={2026},
  eprint={2609.08101},
  archivePrefix={arXiv}
}
```

</div>
