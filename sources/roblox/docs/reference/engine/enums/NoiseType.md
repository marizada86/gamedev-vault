---
title: "NoiseType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/NoiseType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/NoiseType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/NoiseType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e22009187800b43d0e34a602987ff57aaf50c45a72c6b9f3dd4aecc5cc5cb59d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NoiseType

Specifies the noise algorithm used by a `Noise` instance's `NoiseType`
property.

- **Kind:** enum

## Description

Selects the procedural noise algorithm applied when sampling through a `Noise`
instance. The chosen value determines which kernel `SampleDirectional()`
evaluates; different values support different sampling modes. The default
value of `NoiseType` is [`Enum.NoiseType.SimplexGabor`](NoiseType.md).

## Items

- **SimplexGabor** (value 0) — Uses an OpenSimplex2 body-centered cubic (BCC) lattice with a Gabor sinusoidal kernel for anisotropic directional noise sampling.
