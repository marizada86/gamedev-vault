---
title: "DigitsRigDescriptionSide"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DigitsRigDescriptionSide.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DigitsRigDescriptionSide.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DigitsRigDescriptionSide
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 769a93c7d9c0edca851a6eb71052d6249a87ea22fc65d3492809d54121ed0d43
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DigitsRigDescriptionSide

Specifies which hand side a [`Class.DigitsRigDescription`](../classes/DigitsRigDescription.md) instance is assigned
to.

- **Kind:** enum

## Description

Identifies the hand that a [`Class.DigitsRigDescription`](../classes/DigitsRigDescription.md) maps to within a
character rig. The animation system routes finger-joint data by this value; an
instance whose [`Class.DigitsRigDescription.Side`](../classes/DigitsRigDescription.md) is
[`Enum.DigitsRigDescriptionSide.None`](DigitsRigDescriptionSide.md) is skipped. Defaults to
[`Enum.DigitsRigDescriptionSide.None`](DigitsRigDescriptionSide.md).

## Items

- **None** (value 0) — The [`Class.DigitsRigDescription`](../classes/DigitsRigDescription.md) has not been assigned to a hand side and is skipped by the animation system.
- **Left** (value 1) — The [`Class.DigitsRigDescription`](../classes/DigitsRigDescription.md) is assigned to the left hand.
- **Right** (value 2) — The [`Class.DigitsRigDescription`](../classes/DigitsRigDescription.md) is assigned to the right hand.
