---
title: "HeightMapShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_heightmapshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_heightmapshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_heightmapshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60b82dd1faeb776fdce18a1909c6798217b71460be97ecefc1b7d6eb534010f7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HeightMapShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D heightmap shape used for physics collision.

## Description

A 3D heightmap shape, intended for use in physics to provide a shape for a [CollisionShape3D](class_collisionshape3d.md). This type is most commonly used for terrain with vertices placed in a fixed-width grid.

The heightmap is represented as a 2D grid of height values, which represent the position of grid points on the Y axis. Grid points are spaced 1 unit apart on the X and Z axes, and the grid is centered on the origin of the [CollisionShape3D](class_collisionshape3d.md) node. Internally, each grid square is divided into two triangles.

Due to the nature of the heightmap, it cannot be used to model overhangs or caves, which would require multiple vertices at the same vertical location. Holes can be punched through the collision by assigning [@GDScript.NAN](class_@gdscript.md) to the height of the desired vertices. You could then insert meshes with their own separate collision to provide overhangs, caves, and so on.

**Performance:** **HeightMapShape3D** is faster to check collisions against than [ConcavePolygonShape3D](class_concavepolygonshape3d.md), but it is significantly slower than primitive shapes like [BoxShape3D](class_boxshape3d.md).

A heightmap collision shape can also be built by using an [Image](class_image.md) reference:

```gdscript
var heightmap_texture = ResourceLoader.load("res://heightmap_image.exr")
var heightmap_image = heightmap_texture.get_image()
heightmap_image.convert(Image.FORMAT_RF)

var height_min = 0.0
var height_max = 10.0

update_map_data_from_image(heightmap_image, height_min, height_max)
```

**Note:** If you need to use a spacing different than 1 unit, you can adjust the [Node3D.scale](class_node3d.md) of the shape. However, keep in mind that GodotPhysics3D does not support non-uniform scaling: you'll need to scale the Y axis by the same amount as the X and Z axes, which means the values in [map_data](class_heightmapshape3d.md) will need to be pre-scaled by the inverse of that scale. Also note that GodotPhysics3D does not support scaling at all for dynamic bodies (that is, non-frozen [RigidBody3D](class_rigidbody3d.md) nodes); to use a scaled **HeightMapShape3D** with those, you will need to use Jolt Physics.

## Properties

| [PackedFloat32Array](class_packedfloat32array.md) | [map_data](class_heightmapshape3d.md) | `PackedFloat32Array(0, 0, 0, 0)` |
| --- | --- | --- |
| [int](class_int.md) | [map_depth](class_heightmapshape3d.md) | `2` |
| [int](class_int.md) | [map_width](class_heightmapshape3d.md) | `2` |

## Methods

| [float](class_float.md) | [get_max_height](class_heightmapshape3d.md)() \|const\| |
| --- | --- |
| [float](class_float.md) | [get_min_height](class_heightmapshape3d.md)() \|const\| |
| \|void\| | [update_map_data_from_image](class_heightmapshape3d.md)(image\: [Image](class_image.md), height_min\: [float](class_float.md), height_max\: [float](class_float.md)) |

----

## Property Descriptions

[PackedFloat32Array](class_packedfloat32array.md) **map_data** = `PackedFloat32Array(0, 0, 0, 0)` [🔗](class_heightmapshape3d.md)

- |void| **set_map_data**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_map_data**()

Heightmap data. The array's size must be equal to [map_width](class_heightmapshape3d.md) multiplied by [map_depth](class_heightmapshape3d.md).

----

[int](class_int.md) **map_depth** = `2` [🔗](class_heightmapshape3d.md)

- |void| **set_map_depth**(value\: [int](class_int.md))
- [int](class_int.md) **get_map_depth**()

Number of vertices in the depth of the heightmap. Changing this will resize the [map_data](class_heightmapshape3d.md).

----

[int](class_int.md) **map_width** = `2` [🔗](class_heightmapshape3d.md)

- |void| **set_map_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_map_width**()

Number of vertices in the width of the heightmap. Changing this will resize the [map_data](class_heightmapshape3d.md).

----

## Method Descriptions

[float](class_float.md) **get_max_height**() |const| [🔗](class_heightmapshape3d.md)

Returns the largest height value found in [map_data](class_heightmapshape3d.md). Recalculates only when [map_data](class_heightmapshape3d.md) changes.

----

[float](class_float.md) **get_min_height**() |const| [🔗](class_heightmapshape3d.md)

Returns the smallest height value found in [map_data](class_heightmapshape3d.md). Recalculates only when [map_data](class_heightmapshape3d.md) changes.

----

|void| **update_map_data_from_image**(image\: [Image](class_image.md), height_min\: [float](class_float.md), height_max\: [float](class_float.md)) [🔗](class_heightmapshape3d.md)

Updates [map_data](class_heightmapshape3d.md) with data read from an [Image](class_image.md) reference. Automatically resizes heightmap [map_width](class_heightmapshape3d.md) and [map_depth](class_heightmapshape3d.md) to fit the full image width and height.

The image needs to be in either [Image.FORMAT_RF](class_image.md) (32 bit), [Image.FORMAT_RH](class_image.md) (16 bit), or [Image.FORMAT_R8](class_image.md) (8 bit).

Each image pixel is read in as a float on the range from `0.0` (black pixel) to `1.0` (white pixel). This range value gets remapped to `height_min` and `height_max` to form the final height value.

**Note:** Using a heightmap with 16-bit or 32-bit data, stored in EXR or HDR format is recommended. Using 8-bit height data, or a format like PNG that Godot imports as 8-bit, will result in a terraced terrain.
