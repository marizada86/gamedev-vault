---
title: "Material"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/Material.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/Material.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/Material
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 26f1fc473d3a4ed485fe2d44410f860f14d3268c29a2a91a9428bb18c39c0e7d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Material

Materials used for parts and/or terrain.

- **Kind:** enum

## Description

The following base materials are used for [parts](../../../parts/index.md)
and/or [terrain](../../../parts/terrain.md). See the
[Materials](../../../parts/materials.md) guide for more details on using and
modifying materials.

## Items

### Plastic

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 256

### SmoothPlastic

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 272

### Neon

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 288

### Wood

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 512

### WoodPlanks

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 528

### Marble

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 784

### Basalt

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 788

### Slate

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 800

### CrackedLava

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 804

### Concrete

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 816

### Limestone

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 820

### Granite

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 832

### Pavement

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 836

### Brick

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 848

### Pebble

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 864

### Cobblestone

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 880

### Rock

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 896

### Sandstone

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 912

### CorrodedMetal

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 1040

### DiamondPlate

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 1056

### Foil

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 1072

### Metal

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 1088

### Grass

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1280

### LeafyGrass

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1284

### Sand

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1296

### Fabric

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 1312

### Snow

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1328

### Mud

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1344

### Ground

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1360

### Asphalt

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1376

### Salt

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1392

### Ice

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1536

### Glacier

Applies to [`Class.BasePart`](../classes/BasePart.md) and [`Class.Terrain`](../classes/Terrain.md).

- **Value:** 1552

### Glass

Applies to [`Class.BasePart`](../classes/BasePart.md) only. Note that refraction of light through
this material is not supported on mobile devices due to computational
limitations.

- **Value:** 1568

### ForceField

Must be used on a [`Class.MeshPart`](../classes/MeshPart.md) with UVs laid out to cover much of the
0:1 UV space or more (larger is better). The [`Class.MeshPart`](../classes/MeshPart.md) must also
have a texture applied to its [`TextureID`](../classes/MeshPart.md), and
that texture image must have a wide value range since the material
displays the range from dark/black to light/white values. Obtain
[this model](https://create.roblox.com/store/asset/15507769146/ForceFieldMesh)
for a functional example.

- **Value:** 1584

### Air

Applies to [`Class.Terrain`](../classes/Terrain.md) only.

- **Value:** 1792
- **Tags:** NotBrowsable

### Water

Applies to [`Class.Terrain`](../classes/Terrain.md) only.

- **Value:** 2048
- **Tags:** NotBrowsable

### Cardboard

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2304

### Carpet

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2305

### CeramicTiles

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2306

### ClayRoofTiles

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2307

### RoofShingles

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2308

### Leather

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2309

### Plaster

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2310

### Rubber

Applies to [`Class.BasePart`](../classes/BasePart.md) only.

- **Value:** 2311
