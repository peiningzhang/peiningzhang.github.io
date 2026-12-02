---
layout: paper
title: VEDA
description: 3D molecular generation via variance-exploding diffusion with annealing.
img: assets/img/projects/veda/denoised.gif
img_avoid_scaling: true
importance: 1
category: research
github: https://github.com/peiningzhang/VEDA
---

<div class="paper-showcase" markdown="1">

<header class="pv-hero">
  <span class="pv-venue">AAAI 2026 · Oral</span>
  <h1>VEDA: Generation of 3D Molecules via Variance-Exploding Diffusion with Annealing</h1>
  <p class="pv-authors">Peining Zhang · Jinbo Bi · Minghu Song</p>
  <nav class="pv-links" aria-label="Paper resources">
    <a href="https://doi.org/10.1609/aaai.v40i33.40063"><i class="fa-solid fa-book-open" aria-hidden="true"></i>Paper</a>
    <a href="https://arxiv.org/pdf/2511.09568"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i>arXiv PDF</a>
    <a href="{{ '/assets/pdf/veda/veda-aaai-2026-poster.pdf' | relative_url }}"><i class="fa-solid fa-image" aria-hidden="true"></i>Poster</a>
    <a href="https://github.com/peiningzhang/VEDA"><i class="fa-brands fa-github" aria-hidden="true"></i>Code</a>
  </nav>
</header>

<figure class="pv-visual">
  <img src="{{ '/assets/img/projects/veda/generation.gif' | relative_url }}" width="1280" height="730" alt="Two views of a VEDA generation trajectory, showing the sampler state and denoised prediction" fetchpriority="high">
  <figcaption>The sampler state and denoised prediction over one recorded 100-step trajectory.</figcaption>
</figure>

<p class="pv-intro">VEDA combines variance-exploding diffusion with annealing to generate 3D molecules whose geometries change less during energy minimization.</p>

## Geometry at a fixed sampling budget

On GEOM-DRUGS, VEDA-S and its architectural baseline SemlaFlow both use 100 function evaluations. VEDA-S achieves higher validity and connectivity, along with lower median relaxation energy and smaller coordinate displacement after optimization.

<div class="pv-highlights">
  <div class="pv-highlight"><strong>98.8%</strong>Validity &amp; connectivity<br>92.0% for SemlaFlow</div>
  <div class="pv-highlight"><strong>1.72</strong>Median relaxation energy (kcal/mol)<br>32.3 for SemlaFlow</div>
  <div class="pv-highlight"><strong>0.096 Å</strong>Median RMSD after optimization<br>0.273 Å for SemlaFlow</div>
</div>

<div class="pv-table" markdown="1">

| Method     |     NFE | Molecular<br>stability ↑ | Validity &amp;<br>connectivity ↑ | Median relaxation<br>energy ↓ (kcal/mol) | Median<br>RMSD ↓ (Å) |
| ---------- | ------: | -----------------------: | -------------------------------: | ---------------------------------------: | -------------------: |
| FlowMol2   |     100 |                    94.4% |                            74.6% |                                     17.9 |                0.992 |
| SemlaFlow  |     100 |                    96.9% |                            92.0% |                                     32.3 |                0.273 |
| VEDA-S     |      50 |                    96.8% |                            96.6% |                                     2.99 |                0.236 |
| **VEDA-S** | **100** |                **99.5%** |                        **98.8%** |                                 **1.72** |            **0.096** |

</div>

<p class="pv-note">Selected GEOM-DRUGS results from Table 2. NFE is the number of function evaluations. Energy and RMSD compare generated geometries with their GFN2-xTB-optimized geometries.</p>

## How VEDA works

<figure>
  <a href="{{ '/assets/img/publication_preview/veda.png' | relative_url }}">
    <img src="{{ '/assets/img/publication_preview/veda.png' | relative_url }}" width="1584" height="696" alt="VEDA framework showing training in the upper panel and sampling in the lower panel" loading="lazy">
  </a>
  <figcaption>Training and sampling overview from Figure 1 of the AAAI paper.</figcaption>
</figure>

1. **Annealing-inspired diffusion.** A variance-exploding noise schedule supports exploration early in sampling and refinement as noise decreases.
2. **Coordinate preconditioning.** The framework aligns the equivariant network's coordinate predictions with the residual-based diffusion objective.
3. **Sampling schedule.** An arcsin-based schedule redistributes evaluations toward noise levels where the geometry is especially sensitive.

VEDA-E infers bonds from geometry using an EGNN backbone. VEDA-S uses a Semla backbone and generates bonds explicitly.

## Sampling budget across benchmarks

On GEOM-DRUGS, reducing VEDA-S from 100 to 50 evaluations gives **96.6% validity and connectivity** and a **2.99 kcal/mol** median relaxation energy. On QM9, VEDA-E reaches **97.9% valid and unique** at 50 evaluations, while VEDA-S reaches **98.9%** at 100.

<p class="pv-note">QM9 valid-and-unique rates and GEOM-DRUGS validity-and-connectivity rates are different metrics. See Tables 1 and 2 for the full comparisons.</p>

## Citation

```bibtex
@inproceedings{zhang2026veda,
  title = {VEDA: Generation of 3D Molecules via Variance-Exploding Diffusion with Annealing},
  author = {Zhang, Peining and Bi, Jinbo and Song, Minghu},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  year = {2026},
  volume = {40},
  number = {33},
  pages = {28346--28354},
  doi = {10.1609/aaai.v40i33.40063}
}
```

</div>
