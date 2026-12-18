---
title: "LineBase3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_linebase3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_linebase3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_linebase3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ff369615dead9ac0dba54918376613a7f4332ab0d70820651dbeaeea51842654
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LineBase3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Trail3D](class_trail3d.md)

A base class to draw a 3D line in space.

----

## Enumerations

enum **MeshAlignment**: [🔗](class_linebase3d.md)

[MeshAlignment](class_linebase3d.md) **MESH_ALIGNMENT_LOCAL** = `0`

Align the line normal to the local Y axis of the line node.

[MeshAlignment](class_linebase3d.md) **MESH_ALIGNMENT_BILLBOARD** = `1`

Align the normal of each section of the LineBase3D to face the camera.

See also [SpriteBase3D.billboard](class_spritebase3d.md) and [BillboardMode](class_basematerial3d.md)

[MeshAlignment](class_linebase3d.md) **MESH_ALIGNMENT_MAX** = `2`

Represents the size of the [MeshAlignment](class_linebase3d.md) enum.

----

enum **TilingMode**: [🔗](class_linebase3d.md)

[TilingMode](class_linebase3d.md) **TILING_MODE_STRETCH** = `0`

Assign UVs from `0` to `1` across the length of the line.

[TilingMode](class_linebase3d.md) **TILING_MODE_TILE** = `1`

Assign UVs from `0` to current length, across the length of the line.

[TilingMode](class_linebase3d.md) **TILING_MAX** = `2`

Represents the size of the [TilingMode](class_linebase3d.md) enum.

----

enum **MaterialMode**: [🔗](class_linebase3d.md)

[MaterialMode](class_linebase3d.md) **MATERIAL_MODE_MIX** = `0`

Assign a built-in mix material to the line.

[MaterialMode](class_linebase3d.md) **MATERIAL_MODE_ADD** = `1`

Assign a built-in additive material to the line.

[MaterialMode](class_linebase3d.md) **MATERIAL_MODE_CUSTOM** = `2`

Assign a custom material to the line.

[MaterialMode](class_linebase3d.md) **MATERIAL_MODE_MAX** = `3`

Represents the size of the [MaterialMode](class_linebase3d.md) enum.
