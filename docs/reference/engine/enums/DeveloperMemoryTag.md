---
title: "DeveloperMemoryTag"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DeveloperMemoryTag.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DeveloperMemoryTag.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DeveloperMemoryTag
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45972dbd6466cbee357917968b580658a103ff2a8b9e7677b495bb983f04aca9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DeveloperMemoryTag

A memory tracking category.

- **Kind:** enum

## Description

A list of memory categories, and a description of what they are allocated to.

## Items

- **Internal** (value 0) — General data that doesn't have any categorization. This could be due to either internal reasons, or because it simply isn't being tracked categorically.
- **HttpCache** (value 1) — A cache of HTTP responses.
- **Instances** (value 2) — All the Instances present in memory.
- **Signals** (value 3) — Events, signals, connections, etc.
- **LuaHeap** (value 4) — All of the data in Luau, including everything happening in core scripts, built-in data types, etc.
- **Script** (value 5) — All memory being manipulated and referenced by scripts.
- **PhysicsCollision** (value 6) — Collision detection in the [`Class.Workspace`](../classes/Workspace.md).
- **BaseParts** (value 7) — 3D parts used for simulation.
- **GraphicsSolidModels** (value 8) — Rendering solid models (stuff made with Union, Negate, etc.).
- **GraphicsMeshParts** (value 10) — Rendering of mesh parts.
- **GraphicsParticles** (value 11) — Rendering of particles from ParticleEmitters.
- **GraphicsParts** (value 12) — Rendering of regular parts.
- **GraphicsSpatialHash** (value 13) — Spatial hash lookup tables of the game world that are used for rendering.
- **GraphicsTerrain** (value 14) — Rendering of terrain geometry.
- **GraphicsTexture** (value 15) — Rendering of textures in the game world.
- **GraphicsTextureCharacter** (value 16) — Rendering of texture composition maps that are generated for Humanoids.
- **Sounds** (value 17) — Data of sounds in-game.
- **StreamingSounds** (value 18) — Playback of sounds in-game.
- **TerrainVoxels** (value 19) — Occupancy/Material data of the Terrain.
- **Gui** (value 21) — Gui element data and rendering.
- **Animation** (value 22) — Playback of Animations on Humanoids and AnimationControllers.
- **Navigation** (value 23) — Pathfinding for Humanoids via the PathfindingService.
- **GeometryCSG** (value 24) — Geometry mesh data for CSG objects such as [`Class.UnionOperation`](../classes/UnionOperation.md) and [`Class.PartOperation`](../classes/PartOperation.md).
- **GraphicsSlimModels** (value 25) — Rendering memory for SLIM (streamed level-of-detail instance mesh) model data.
