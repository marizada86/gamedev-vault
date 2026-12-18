---
title: "RaycastFilterType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RaycastFilterType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RaycastFilterType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RaycastFilterType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd399ac38f38bc4b31d66fb91b09374883393445bb7705f915cb815460699dd7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RaycastFilterType

Used in a [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) object to determine how its
[`FilterDescendantsInstances`](../datatypes/RaycastParams.md)
list will be used.

- **Kind:** enum

## Description

Used in a [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) object to determine how its
[`FilterDescendantsInstances`](../datatypes/RaycastParams.md)
list will be used.

## Items

- **Exclude** (value 0) — Every [`Class.BasePart`](../classes/BasePart.md) in the raycast operation will be considered **except** those that are descendants of objects in the filter list.
- **Include** (value 1) — Only [`BaseParts`](../classes/BasePart.md) which are descendants of objects in the filter list will be considered in the raycast operation.
