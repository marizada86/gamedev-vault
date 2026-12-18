---
title: "WrapTargetDebugMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WrapTargetDebugMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WrapTargetDebugMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WrapTargetDebugMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eac43db2ff434d1977ff1aa99cf63f7c69c964458dd16c5b93910f3c29aebcbc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapTargetDebugMode

The Studio-only property for quickly visualizing and debugging meshes with
only outer cages.

- **Kind:** enum

## Description

The Studio-only property for quickly visualizing and debugging meshes with
only outer cages.

This debug visualization only works when the WrapTarget is active and does not
work if WrapTarget is not active or incorrectly configured.

## Items

- **None** (value 0) — This debug rendering mode does nothing, and this is the default value.
- **TargetCageOriginal** (value 1) — This debug mode shows the original cage mesh as it was created.
- **TargetCageCompressed** (value 2) — This debug mode shows corresponding cage mesh compressed by clothing layers above it. This debug mode is intended to validate that the compression algorithm and corresponding cages work as intended.
- **TargetCageInterface** (value 3) — This debug mode shows the resulting cage mesh for the corresponding Wrap Instance. This debug mode is intended to validate that the final deformed cage looks as intended.
- **TargetLayerCageOriginal** (value 4) — The same as TargetCageOriginal but affects all WrapTargets that belong to the Wrap Deformer simultaneously. It doesn't matter which particular WrapTarget you enable this debug visualization option.
- **TargetLayerCageCompressed** (value 5) — The same as TargetCageCompressed but affects all WrapTargets that belong to the Wrap Deformer simultaneously. It doesn't matter which particular WrapTarget you enable this debug visualization option.
- **TargetLayerInterface** (value 6) — The same as TargetCageInterface but affects all WrapTargets that belong to the Wrap Deformer simultaneously. It doesn't matter which particular WrapTarget you enable this debug visualization option.
- **Rbf** (value 7) — This debug mode visualizes the internal RBF solver state. You can estimate the wrap deformer expected behavior by looking at this state. All renderable mesh vertices move from a "big sphere" to a "small sphere" along a corresponding line connecting two spheres.
- **OuterCageDetail** (value 8) — Visualizes outer cage vertices and related cage faces when hovering a mesh triangle in Studio.
- **PreWrapDeformerCage** (value 9) — Renders the outer cage as wireframe with vertex markers in its pre-deformation state.
