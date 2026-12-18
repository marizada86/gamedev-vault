---
title: "IKControlType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/IKControlType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/IKControlType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/IKControlType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fe4a6e5caa2f316f985a53f846c8155cf9306247e7005f4ed3fbade853b0643e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IKControlType

Used on [`Class.IKControl`](../classes/IKControl.md) to specify their [`Type`](../classes/IKControl.md), to
change their behavior.

- **Kind:** enum

## Description

Used on [`Class.IKControl`](../classes/IKControl.md) to specify their [`Type`](../classes/IKControl.md), to
change their behavior.

## Items

- **Transform** (value 0) — It is a full 6-DoF constraint. Aligns the [`EndEffector`](../classes/IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) to that of the [`Target`](../classes/IKControl.md). It is the default value.
- **Position** (value 1) — Aligns the [`EndEffector`](../classes/IKControl.md) position to that of the [`Target`](../classes/IKControl.md) .
- **Rotation** (value 2) — Aligns the [`EndEffector`](../classes/IKControl.md) rotation to that of the [`Target`](../classes/IKControl.md).
- **LookAt** (value 3) — Moves and orients the whole chain to make the forward axis on the [`EndEffector`](../classes/IKControl.md) point at a position in the world specified by [`Target`](../classes/IKControl.md).
