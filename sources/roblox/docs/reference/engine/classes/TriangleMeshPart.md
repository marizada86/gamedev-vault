---
title: "TriangleMeshPart"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TriangleMeshPart.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TriangleMeshPart.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TriangleMeshPart
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba418eb13e367621557b53df5ba89886e402a975a54443c3f8b29db740095333
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TriangleMeshPart

Abstract intermediate class that manages physical geometry properties for
PartOperations and MeshParts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePart
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** MeshPart, PartOperation

## Description

TriangleMeshPart is an abstract intermediate class from which [`Class.MeshPart`](MeshPart.md)
and [`Class.PartOperation`](PartOperation.md) inherit. It was created to consolidate the
management of physical geometry properties between the two sub-classes. It
implements the read-only
[`CollisionFidelity`](TriangleMeshPart.md) and
[`CollisionPrecision`](TriangleMeshPart.md).

## Properties

### TriangleMeshPart.CollisionFidelity

Determines the level of detail the part's physics will adhere to its mesh.

This property determines how the collision model of the
[`Class.TriangleMeshPart`](TriangleMeshPart.md) relates to the actual geometry of the mesh. This
property cannot be read or manipulated by scripts during runtime.

See [here](../../../workspace/collisions.md#collision-fidelity) for a
visual representation of the various options.

- **Type:** `CollisionFidelity`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### TriangleMeshPart.CollisionPrecision

Quantifies how precise or performant a [`Enum.CollisionFidelity.Tunable`](../enums/CollisionFidelity.md)
collision geometry is, from `0` to `1`.

This property describes the precision-to-performance tradeoff of the
part's collision geometry when [`Class.TriangleMeshPart.CollisionFidelity`](TriangleMeshPart.md)
is set to [`Enum.CollisionFidelity.Tunable`](../enums/CollisionFidelity.md). A value of `0` favors maximum
performance with the simplest collision mesh, while a value of `1` favors
maximum precision with a collision mesh that closely matches the visual
mesh.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### TriangleMeshPart.FluidFidelity

Determines the geometric representation used to compute aerodynamic forces
and torques.

Controls which geometric representation the physics engine uses when it
computes aerodynamic (fluid) forces and torques for the part. It defaults
to [`Enum.FluidFidelity.Automatic`](../enums/FluidFidelity.md), in which the engine selects a
representation on your behalf.

- [`Enum.FluidFidelity.Automatic`](../enums/FluidFidelity.md) — the engine chooses the representation;
  it currently evaluates fluid forces against the part's collision
  geometry.
- [`Enum.FluidFidelity.UseCollisionGeometry`](../enums/FluidFidelity.md) — fluid forces are evaluated
  against the part's collision geometry, matching the shape used for
  collision detection.
- [`Enum.FluidFidelity.UsePreciseGeometry`](../enums/FluidFidelity.md) — fluid forces are evaluated
  against the part's precise mesh geometry, producing more accurate forces
  at a higher computational cost.

Because this property has plugin-level write security, it is configured in
Studio rather than assigned by runtime scripts.

This setting only affects a part while fluid forces are active for the
place, which is governed by [`Class.Workspace.FluidForces`](Workspace.md) (an
[`Enum.FluidForces`](../enums/FluidForces.md) value that defaults to `Default`; setting it to
`Experimental` enables the aerodynamic force model). When fluid forces are
not applied to the part, the chosen fidelity has no effect.

- **Type:** `FluidFidelity`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### TriangleMeshPart.MeshSize

The original size of the part's source mesh geometry, before any scaling
applied through [`Class.BasePart.Size`](BasePart.md).

This read-only property reports the size of the part's mesh geometry when
it was loaded, as width, height, and depth in studs. It is not affected by
resizing the part through [`Class.BasePart.Size`](BasePart.md), so dividing
[`Class.BasePart.Size`](BasePart.md) by `MeshSize` gives the scale factor currently
applied to the mesh's visual and physical geometry.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
