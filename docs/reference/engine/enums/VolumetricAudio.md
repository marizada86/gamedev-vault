---
title: "VolumetricAudio"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VolumetricAudio.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VolumetricAudio.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VolumetricAudio
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c7b3ad467a4e70756c8d835ec1d3348b6fb43cb68f1a5b05214d280bacab281b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VolumetricAudio

Controls how the engine renders volumetric audio effects.

- **Kind:** enum

## Description

Controls how the engine renders volumetric audio effects, allowing sound to
emanate from the surface of a [`Class.Part`](../classes/Part.md) rather than a single point in
space.

## Items

- **Disabled** (value 0) — Volumetric audio is disabled; sound emanates from a single point.
- **Automatic** (value 1) — Currently equivalent to [`Enum.VolumetricAudio.Disabled`](VolumetricAudio.md).
- **Enabled** (value 2) — Volumetric audio is enabled; sound emanates from the object's volume.
