---
layout: paper
title: TangentMol
description: Local tangent consistency for few-step 3D molecular generation. ICLR 2027.
importance: -1
category: research
---

<div class="paper-showcase" markdown="1">

<header class="pv-hero">
  <span class="pv-venue">ICLR 2027</span>
  <h1>TangentMol: Local Tangent Consistency for Few-Step 3D Molecular Generation</h1>
  <p class="pv-authors">Peining Zhang<sup>1</sup> · Minghu Song<sup>2</sup> · Jinbo Bi<sup>1</sup></p>
  <p class="pv-note"><sup>1</sup> University of Connecticut, USA<br>
  <sup>2</sup> Institute of Health and Medicine, Hefei Comprehensive National Science Center, China</p>
</header>

## Overview

When a model generates a molecule in just a few steps, each step must move atoms and update chemical bonds together. TangentMol encourages predictions of coordinates, atom types, bonds and charges to stay consistent across nearby noise levels.

A single Jacobian–vector product measures how all four predictions change along the same direction in coordinates and time. The resulting training targets require no teacher model and leave the network architecture and sampler unchanged.

## Selected results

Compared with VEDA-FS under the same configuration, TangentMol reduces Fréchet ChemNet Distance from **4.15 to 0.99** on QM9 at 8 steps and from **28.60 to 13.50** on GEOM-Drugs at 16 steps.

For pocket-conditioned generation on CrossDocked at 10 steps, TangentMol improves 3D validity from **36.8%** with [PocketVE](/projects/pocketve/) to **60.8%**.

</div>
