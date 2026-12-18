---
title: "ContentSourceType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ContentSourceType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ContentSourceType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ContentSourceType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cdb7713d4b6860d1f09cf16a29b0e6eff6288bb6a171a2513807e22bc4c198f5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ContentSourceType

The source type of a [`Datatype.Content`](../datatypes/Content.md) value.

- **Kind:** enum

## Description

The source type of [`Datatype.Content`](../datatypes/Content.md) value. Indicates which properties of a
[`Datatype.Content`](../datatypes/Content.md) contain the referenced content.

## Items

- **None** (value 0) — Empty value with no source type. Does not reference any content or hold any non‑`nil` value.
- **Uri** (value 1) — An [asset URI](../../../projects/assets/index.md#asset-uris) `string` value contained in [`Datatype.Content.Uri`](../datatypes/Content.md).
- **Object** (value 2) — A non-`nil` [`Class.Object`](../classes/Object.md) reference contained in [`Datatype.Content.Object`](../datatypes/Content.md).
- **Opaque** (value 3) — Opaque content whose underlying data isn't accessible from scripts. Both [`Datatype.Content.Uri`](../datatypes/Content.md) and [`Datatype.Content.Object`](../datatypes/Content.md) are `nil`.
