---
title: "WrapLayerAutoSkin"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WrapLayerAutoSkin.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WrapLayerAutoSkin.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WrapLayerAutoSkin
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6e0297052210f06c43963f8c68bca5d12f71aafb521813586cce47352c21184
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapLayerAutoSkin

Controls how automatic bone weight transfer from the body is applied to a
[`Class.WrapLayer`](../classes/WrapLayer.md) accessory's mesh.

- **Kind:** enum

## Description

[`Enum.WrapLayerAutoSkin`](WrapLayerAutoSkin.md) is used exclusively by [`Class.WrapLayer.AutoSkin`](../classes/WrapLayer.md),
which defaults to [`Enum.WrapLayerAutoSkin.Disabled`](WrapLayerAutoSkin.md). It controls whether the
engine runs an automatic skinning-transfer pass when layered clothing
processes an accessory, and — when enabled — whether authored skinning weights
are preserved or overridden.

Skinning transfer copies bone weights from the body part the accessory is
fitted to so the accessory mesh animates with the character rig. That matters
for accessories such as eyebrows and eyelashes, where the body schema may not
guarantee a standard facial-bone set.

## Items

- **Disabled** (value 0) — No automatic skinning transfer is applied; the accessory uses its authored skinning data as-is, and an unskinned mesh will not deform with the character.
- **EnabledPreserve** (value 1) — Applies automatic skinning transfer only when the mesh has no existing skinning data; otherwise the authored weights are kept.
- **EnabledOverride** (value 2) — Unconditionally overrides all skinning weights by running the cage-based skinning transfer algorithm, regardless of whether the mesh was originally skinned.
