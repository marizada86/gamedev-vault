---
title: "MeshAttribute"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MeshAttribute.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MeshAttribute.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MeshAttribute
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7417ee06d78b94ddc3aa356a207e164358b89dd461dc36ae601ee5b69a97b7c9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshAttribute

Identifies a mesh attribute when calling the batch methods on
[`Class.EditableMesh`](../classes/EditableMesh.md).

- **Kind:** enum

## Description

[`Enum.MeshAttribute`](MeshAttribute.md) identifies a mesh attribute when calling the batch
methods on [`Class.EditableMesh`](../classes/EditableMesh.md). Some methods take this enum as an argument to
identify which attribute to operate on.

## Items

- **Vertex** (value 0) — The per-element vertex position attribute, storing a [`Datatype.Vector3`](../datatypes/Vector3.md) point in object space for each vertex.
- **Normal** (value 1) — The per-element surface normal attribute, storing a [`Datatype.Vector3`](../datatypes/Vector3.md) direction used for lighting calculations.
- **Color** (value 2) — The per-element color attribute, storing a [`Datatype.Color3`](../datatypes/Color3.md) value and a float alpha for each color entry.
- **UV** (value 3) — The per-element UV attribute, storing a [`Datatype.Vector2`](../datatypes/Vector2.md) texture coordinate for each UV entry.
- **Face** (value 4) — The face attribute channel, identifying topology elements that connect vertex positions into triangles.
