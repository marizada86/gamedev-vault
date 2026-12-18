---
title: "ProcessInstancePhysicsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ProcessInstancePhysicsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ProcessInstancePhysicsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ProcessInstancePhysicsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7490daa6d4f8a43e49d99e6d4ddcd655e1848c36cfcb070fb48162dfc428cc57
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProcessInstancePhysicsService

An internal engine service that generates collision geometry (physics data)
for [`Class.MeshPart`](MeshPart.md) and [`Class.PartOperation`](PartOperation.md) instances that need new
physics.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

An internal engine service with no scriptable properties, methods, events, or
callbacks. It computes collision geometry (physics data) for instances whose
collision mesh needs to be built or rebuilt, including [`Class.MeshPart`](MeshPart.md)
instances (from [`MeshId`](MeshPart.md)) and [`Class.PartOperation`](PartOperation.md)
instances from solid modeling, at the requested [`Enum.CollisionFidelity`](../enums/CollisionFidelity.md).
