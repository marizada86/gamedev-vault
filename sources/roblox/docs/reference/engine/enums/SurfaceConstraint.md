---
title: "SurfaceConstraint"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SurfaceConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SurfaceConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SurfaceConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 18aac8a817c3a7f9a1afd97dbbce1ad9f671d29c446989809771eeeba78483c4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceConstraint

This item is deprecated and is replaced by the [`Enum.SurfaceType`](SurfaceType.md) enum.

- **Kind:** enum
- **Deprecated:** This item is deprecated and is replaced by the [`Enum.SurfaceType`](SurfaceType.md) enum.

## Description

This item is deprecated and is replaced by the [`Enum.SurfaceType`](SurfaceType.md) enum.

## Items

- **None** (value 0) — No surface constraint.
- **Hinge** (value 1) — Makes the side appear with a yellow hinge. Any part connected to this hinge will stick to the side and rotate using physics.
- **SteppingMotor** (value 2) — Functions identically to a motor. It may have functioned differently in the past, but that functionality no longer seems to exist.
- **Motor** (value 3) — Acts the same as a Hinge, but has a grey ring around it and automatically rotates any part connected to it.
