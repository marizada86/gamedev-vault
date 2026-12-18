---
title: "NavigationMeshSourceGeometryData2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationmeshsourcegeometrydata2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationmeshsourcegeometrydata2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationmeshsourcegeometrydata2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2513c498b602fc893d316c38318ecbd66e1e7a1b6e6c112bd0d9d3dfdd6b1996
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationMeshSourceGeometryData2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Container for parsed source geometry data used in navigation mesh baking.

## Description

Container for parsed source geometry data used in navigation mesh baking.

## Methods

| \|void\| | [add_obstruction_outline](class_navigationmeshsourcegeometrydata2d.md)(shape_outline\: [PackedVector2Array](class_packedvector2array.md)) |
| --- | --- |
| \|void\| | [add_projected_obstruction](class_navigationmeshsourcegeometrydata2d.md)(vertices\: [PackedVector2Array](class_packedvector2array.md), carve\: [bool](class_bool.md)) |
| \|void\| | [add_traversable_outline](class_navigationmeshsourcegeometrydata2d.md)(shape_outline\: [PackedVector2Array](class_packedvector2array.md)) |
| \|void\| | [append_obstruction_outlines](class_navigationmeshsourcegeometrydata2d.md)(obstruction_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) |
| \|void\| | [append_traversable_outlines](class_navigationmeshsourcegeometrydata2d.md)(traversable_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) |
| \|void\| | [clear](class_navigationmeshsourcegeometrydata2d.md)() |
| \|void\| | [clear_projected_obstructions](class_navigationmeshsourcegeometrydata2d.md)() |
| [Rect2](class_rect2.md) | [get_bounds](class_navigationmeshsourcegeometrydata2d.md)() |
| [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] | [get_obstruction_outlines](class_navigationmeshsourcegeometrydata2d.md)() \|const\| |
| [Array](class_array.md) | [get_projected_obstructions](class_navigationmeshsourcegeometrydata2d.md)() \|const\| |
| [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] | [get_traversable_outlines](class_navigationmeshsourcegeometrydata2d.md)() \|const\| |
| [bool](class_bool.md) | [has_data](class_navigationmeshsourcegeometrydata2d.md)() |
| \|void\| | [merge](class_navigationmeshsourcegeometrydata2d.md)(other_geometry\: [NavigationMeshSourceGeometryData2D](class_navigationmeshsourcegeometrydata2d.md)) |
| \|void\| | [set_obstruction_outlines](class_navigationmeshsourcegeometrydata2d.md)(obstruction_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) |
| \|void\| | [set_projected_obstructions](class_navigationmeshsourcegeometrydata2d.md)(projected_obstructions\: [Array](class_array.md)) |
| \|void\| | [set_traversable_outlines](class_navigationmeshsourcegeometrydata2d.md)(traversable_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) |

----

## Method Descriptions

|void| **add_obstruction_outline**(shape_outline\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Adds the outline points of a shape as obstructed area.

----

|void| **add_projected_obstruction**(vertices\: [PackedVector2Array](class_packedvector2array.md), carve\: [bool](class_bool.md)) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Adds a projected obstruction shape to the source geometry. If `carve` is `true` the carved shape will not be affected by additional offsets (e.g. agent radius) of the navigation mesh baking process.

----

|void| **add_traversable_outline**(shape_outline\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Adds the outline points of a shape as traversable area.

----

|void| **append_obstruction_outlines**(obstruction_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Appends another array of `obstruction_outlines` at the end of the existing obstruction outlines array.

----

|void| **append_traversable_outlines**(traversable_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Appends another array of `traversable_outlines` at the end of the existing traversable outlines array.

----

|void| **clear**() [🔗](class_navigationmeshsourcegeometrydata2d.md)

Clears the internal data.

----

|void| **clear_projected_obstructions**() [🔗](class_navigationmeshsourcegeometrydata2d.md)

Clears all projected obstructions.

----

[Rect2](class_rect2.md) **get_bounds**() [🔗](class_navigationmeshsourcegeometrydata2d.md)

Returns an axis-aligned bounding box that covers all the stored geometry data. The bounds are calculated when calling this function with the result cached until further geometry changes are made.

----

[Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] **get_obstruction_outlines**() |const| [🔗](class_navigationmeshsourcegeometrydata2d.md)

Returns all the obstructed area outlines arrays.

----

[Array](class_array.md) **get_projected_obstructions**() |const| [🔗](class_navigationmeshsourcegeometrydata2d.md)

Returns the projected obstructions as an [Array](class_array.md) of dictionaries. Each [Dictionary](class_dictionary.md) contains the following entries:

- `vertices` - A [PackedFloat32Array](class_packedfloat32array.md) that defines the outline points of the projected shape.

- `carve` - A [bool](class_bool.md) that defines how the projected shape affects the navigation mesh baking. If `true` the projected shape will not be affected by addition offsets, e.g. agent radius.

----

[Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] **get_traversable_outlines**() |const| [🔗](class_navigationmeshsourcegeometrydata2d.md)

Returns all the traversable area outlines arrays.

----

[bool](class_bool.md) **has_data**() [🔗](class_navigationmeshsourcegeometrydata2d.md)

Returns `true` when parsed source geometry data exists.

----

|void| **merge**(other_geometry\: [NavigationMeshSourceGeometryData2D](class_navigationmeshsourcegeometrydata2d.md)) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Adds the geometry data of another **NavigationMeshSourceGeometryData2D** to the navigation mesh baking data.

----

|void| **set_obstruction_outlines**(obstruction_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Sets all the obstructed area outlines arrays.

----

|void| **set_projected_obstructions**(projected_obstructions\: [Array](class_array.md)) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Sets the projected obstructions with an Array of Dictionaries with the following key value pairs:

```gdscript
"vertices" : PackedFloat32Array
"carve" : bool
```

----

|void| **set_traversable_outlines**(traversable_outlines\: [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\]) [🔗](class_navigationmeshsourcegeometrydata2d.md)

Sets all the traversable area outlines arrays.
