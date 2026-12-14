---
layout: paper
title: Unraveling the Potential of Diffusion Models in Small Molecule Generation
description: A review and interactive 3D benchmark for structure-based molecular generation.
img: assets/img/publication_preview/survey-sbdd.png
importance: 2
category: research
github: https://github.com/peiningzhang/sbdd-3d-benchmark
---

<link rel="stylesheet" href="{{ '/assets/css/sbdd.css' | relative_url }}">
<div class="paper-showcase" id="sbdd" data-root="{{ '/assets/sbdd/' | relative_url }}">
<header class="pv-hero">
  <span class="pv-venue">Drug Discovery Today · Review · 2025</span>
  <h1>{{ page.title }}</h1>
  <p class="pv-authors">Peining Zhang · Daniel Baker · Minghu Song · Jinbo Bi</p>
  <nav class="pv-links" aria-label="Review resources">
    <a href="https://doi.org/10.1016/j.drudis.2025.104413"><i class="fa-solid fa-book-open"></i>Paper</a>
    <a href="https://arxiv.org/pdf/2507.08005"><i class="fa-solid fa-file-pdf"></i>PDF</a>
    <a href="{{ page.github }}"><i class="fa-brands fa-github"></i>GitHub</a>
    <a href="https://huggingface.co/datasets/peiningzhang/sbdd-3d-benchmark"><i class="fa-solid fa-database"></i>Dataset</a>
    <a href="#benchmark"><i class="fa-solid fa-chart-simple"></i>Benchmark</a>
  </nav>
  <p class="pv-intro">How much of a molecule’s 3D geometry comes from the generative model, and how much changes when we relax the structure inside a binding pocket?</p>
</header>
<section id="benchmark">
  <div class="sb-line"><h2>3D generation benchmark</h2><a id="sb-version" href="{{ page.github }}">Updated evaluation · Work in progress</a></div>
  <p>This companion study expands the review’s five-pocket comparison to the CrossDocked2020 test set. We score ligands with GenBench3D before and after MMFF94s relaxation with the protein held fixed.</p>
  <div id="sb-counts"></div>
  <p class="pv-note">Test counts include overlapping MolSnapper subsets. Pocket coverage varies by row.</p>
  <div id="sb-dashboard" hidden>
    <div class="sb-line">
      <fieldset><legend class="sr-only">Evaluation stage</legend><button id="sb-raw">As generated</button><button id="sb-rel">Relaxed</button></fieldset>
      <label>Validity reference <select id="sb-ref"><option>LigBoundConf</option><option>CrossDocked train</option></select></label>
      <a id="sb-csv" download="sbdd-summary.csv">Download CSV ↓</a>
    </div>
    <p class="pv-note" id="sb-warning"></p>
    <div class="sb-grid">
      <section><h3>How much does geometry change?</h3>
        <p>Validity3D · <span class="sb-before">● Generated</span> &nbsp; <span class="sb-after">● Relaxed</span></p>
        <div id="sb-bars"></div>
      </section>
      <section><h3>Geometry and Vina Score</h3>
        <p id="sb-axis"></p>
        <svg id="sb-plot" viewBox="0 0 400 330" role="group" aria-label="Model validity versus negative Vina Score"></svg>
        <div id="sb-focus" aria-live="polite"></div>
        <p class="pv-note">Hover, tap or focus a model to compare both stages. The vertical axis shows −Vina Score, so higher is better. Each pose is scored directly without redocking.</p>
      </section>
    </div>
    <div class="sb-line"><h3>Model comparison</h3><label><input type="checkbox" id="sb-more"> All metrics and counts</label></div>
    <p class="pv-note">Select a column to sort. Deeper teal indicates a better value within that column. Scores average pocket-level statistics. Vina Score evaluates the current pose. Vina Min scores it after local optimization by Vina. Both columns show original scores (lower is better). Vina and strain use kcal/mol and centroid distance uses Å.</p>
    <div class="sb-scroll"><table id="sb-table" aria-label="Benchmark results"></table></div>
  </div>
  <p id="sb-status" role="status">For the full results, see the <a href="{{ page.github }}/tree/main/results">source tables</a>.</p>
  <details><summary>How to interpret the rankings</summary>
    <p>Coverage varies by model. Counts exclude unreadable or disconnected molecules from testing. Relaxation excludes 1L3L because the force field lacks selenium parameters. Strain and centroid distance use per-pocket medians.</p>
    <p>MolSnapper appears twice for different pocket sets. MolSnapper and AutoFragDiff use additional native ligand information. The two validity references cover different bond and angle patterns, so compare models within one reference. <a href="{{ page.github }}#metrics">Evaluation protocol</a></p>
  </details>
</section>
<section id="sb-view">
  <h2>Inspect a molecule before and after relaxation</h2>
  <p>Compare the same ligand in the original pocket coordinate frame. Drag either view to rotate both structures together.</p>
  <div class="sb-line">
    <label>Model <select id="sb-model"><option>PocketVE</option><option>TAGMol</option></select></label>
    <label>Pocket <select id="sb-pocket"><option>5D7N</option><option>2Z3H</option></select></label>
    <label>Source record <select id="sb-record"></select></label>
    <button id="sb-load">Load 3D views</button>
  </div>
  <div class="sb-grid" id="sb-pair" hidden>
    <section><h3 class="sb-before">As generated</h3><div class="sb-canvas"></div><small></small></section>
    <section><h3 class="sb-after">After relaxation</h3><div class="sb-canvas"></div><small></small></section>
  </div>
  <p class="pv-note" id="sb-msg" role="status">Requires WebGL. Five paired examples per model and pocket, matched by source_record. Hydrogens hidden.</p>
  <p class="pv-note">Each panel reports pocket-level Validity3D (LigBoundConf) and median strain across the tested molecules, not scores for the selected ligand. Examples and pocket statistics are fixed to the <a href="{{ page.github }}/tree/ecdde10f7b1a6094354ae9ba83b99505a0715893/results/per_pocket">December 2026 snapshot</a>.</p>
</section>
<h2>Inside the 2025 review</h2>
<p>The review compares 18 models across QM9, GEOM-Drugs and CrossDocked2020. A central distinction is what the model knows at the start of generation.</p>
<div class="sb-grid">
  <section><h3>Target-free generation</h3><p>Can a model generate stable, diverse molecules without a protein target? We trace the transition from sequences and molecular graphs to 3D coordinates, where equivariance preserves the relationship between a molecule and its orientation.</p></section>
  <section><h3>Structure-based design</h3><p>Conditioning on a pocket adds a spatial constraint. A favorable docking score can coexist with distorted bonds or high strain. Evaluating geometry alongside docking helps reveal these trade-offs.</p></section>
</div>
<p>In Table 2, the review evaluated nine target-aware models on five pockets. Average 3D validity rose from <strong>1.42% to 37.0%</strong> after relaxation. The updated benchmark above uses different samples, pocket coverage and GenBench3D settings. <a href="{{ page.github }}#why-these-numbers-differ-from-the-review">See what changed</a>.</p>
<h2>Citation</h2>
<pre>@article{zhang2025unraveling,
  title = {Unraveling the potential of diffusion models in small-molecule generation},
  author = {Zhang, Peining and Baker, Daniel and Song, Minghu and Bi, Jinbo},
  journal = {Drug Discovery Today},
  volume = {30}, number = {7}, pages = {104413}, year = {2025},
  doi = {10.1016/j.drudis.2025.104413}
}</pre>
<p class="pv-note">If you use the benchmark, please also cite <a href="https://arxiv.org/abs/2407.04424">GenBench3D</a> and the original sources for the samples you use.</p>
</div>
<script defer src="{{ '/assets/js/sbdd.js' | relative_url }}"></script>
