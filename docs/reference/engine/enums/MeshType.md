---
title: "MeshType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MeshType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MeshType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MeshType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df21c1b2d5a596306865b4b3ac178151b32fd17c0455d91ca45ee536399cab58
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshType

The MeshType Enum is used to set what type of mesh the [`Class.SpecialMesh`](../classes/SpecialMesh.md) is.

- **Kind:** enum

## Description

The MeshType Enum is used to set what type of mesh the [`Class.SpecialMesh`](../classes/SpecialMesh.md) is.

## Items

### Head

The mesh is the default [`Class.Humanoid`](../classes/Humanoid.md) head mesh.

- **Value:** 0

### Torso

The mesh is the default Humanoid torso mesh.

- **Value:** 1

### Wedge

The mesh is a wedge.

- **Value:** 2

### Sphere

The mesh is a sphere.

- **Value:** 3

### Cylinder

The mesh is a cylinder.

- **Value:** 4

### FileMesh

The mesh is determined by the Roblox mesh asset ID provided.

- **Value:** 5

### Brick

The mesh is a brick (just like the shape of a default [`Class.BasePart`](../classes/BasePart.md)).

- **Value:** 6

### Prism

The mesh is a prism.

- **Value:** 7
- **Tags:** Deprecated

### Pyramid

The mesh is a pyramid.

- **Value:** 8
- **Tags:** Deprecated

### ParallelRamp

The mesh is a parallel ramp.

- **Value:** 9
- **Tags:** Deprecated

### RightAngleRamp

The mesh is a right angle ramp.

- **Value:** 10
- **Tags:** Deprecated

### CornerWedge

The mesh is a corner wedge.

- **Value:** 11
- **Tags:** Deprecated
