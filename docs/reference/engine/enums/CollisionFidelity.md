---
title: "CollisionFidelity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CollisionFidelity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CollisionFidelity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CollisionFidelity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7b7886275f4a6ea18fa9889d1a38e3b425d1bd2c80105d42a88e1bd587416b51
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CollisionFidelity

Determines behavior of the collision hitbox for [`Class.MeshPart`](../classes/MeshPart.md) and
[`Class.PartOperation`](../classes/PartOperation.md) instances.

- **Kind:** enum

## Description

Determines behavior of the collision hitbox for [`Class.MeshPart`](../classes/MeshPart.md) and
[`Class.PartOperation`](../classes/PartOperation.md) instances. See
[here](../../../workspace/collisions.md#collision-fidelity) for a visual
representation of the various options.

## Items

- **Default** (value 0) — Collision model uses a voxel-based convex-hull decomposition that is relatively fast but may not be highly accurate, especially for holes, doorways, and cavities in general.
- **Hull** (value 1) — Collision model uses the convex hull of the visual mesh.
- **Box** (value 2) — Collision model uses a bounding box that encompasses the visual mesh.
- **PreciseConvexDecomposition** (value 3) — Collison model uses a convex-hull decomposition of the visual mesh which is computed by a variation of an algorithm called HACD. This option is the most accurate representation of collision geometry for complex objects with built-in tolerances to reduce the total number of convex-hulls by compromising on accuracy when justified.
- **Tunable** (value 4) — Collision model that supports precision tuning of convex decomposition fidelity.
