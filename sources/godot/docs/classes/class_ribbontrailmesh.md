---
title: "RibbonTrailMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ribbontrailmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ribbontrailmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ribbontrailmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d61cd6c87aee63ba09339987f59d703b02cd2102087e34edb19def8739c5cfea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RibbonTrailMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a straight ribbon-shaped [PrimitiveMesh](class_primitivemesh.md) with variable width.

## Description

**RibbonTrailMesh** represents a straight ribbon-shaped mesh with variable width. The ribbon is composed of a number of flat or cross-shaped sections, each with the same [section_length](class_ribbontrailmesh.md) and number of [section_segments](class_ribbontrailmesh.md). A [curve](class_ribbontrailmesh.md) is sampled along the total length of the ribbon, meaning that the curve determines the size of the ribbon along its length.

This primitive mesh is usually used for particle trails.

## Tutorials

- [3D Particle trails](../tutorials/3d/particles/trails.md)

- [Particle systems (3D)](../tutorials/3d/particles/index.md)

## Properties

| [Curve](class_curve.md) | [curve](class_ribbontrailmesh.md) |  |
| --- | --- | --- |
| [float](class_float.md) | [section_length](class_ribbontrailmesh.md) | `0.2` |
| [int](class_int.md) | [section_segments](class_ribbontrailmesh.md) | `3` |
| [int](class_int.md) | [sections](class_ribbontrailmesh.md) | `5` |
| [Shape](class_ribbontrailmesh.md) | [shape](class_ribbontrailmesh.md) | `1` |
| [float](class_float.md) | [size](class_ribbontrailmesh.md) | `1.0` |

----

## Enumerations

enum **Shape**: [🔗](class_ribbontrailmesh.md)

[Shape](class_ribbontrailmesh.md) **SHAPE_FLAT** = `0`

Gives the mesh a single flat face.

[Shape](class_ribbontrailmesh.md) **SHAPE_CROSS** = `1`

Gives the mesh two perpendicular flat faces, making a cross shape.

----

## Property Descriptions

[Curve](class_curve.md) **curve** [🔗](class_ribbontrailmesh.md)

- |void| **set_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve**()

Determines the size of the ribbon along its length. The size of a particular section segment is obtained by multiplying the baseline [size](class_ribbontrailmesh.md) by the value of this curve at the given distance. For values smaller than `0`, the faces will be inverted. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **section_length** = `0.2` [🔗](class_ribbontrailmesh.md)

- |void| **set_section_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_section_length**()

The length of a section of the ribbon.

----

[int](class_int.md) **section_segments** = `3` [🔗](class_ribbontrailmesh.md)

- |void| **set_section_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_section_segments**()

The number of segments in a section. The [curve](class_ribbontrailmesh.md) is sampled on each segment to determine its size. Higher values result in a more detailed ribbon at the cost of performance.

----

[int](class_int.md) **sections** = `5` [🔗](class_ribbontrailmesh.md)

- |void| **set_sections**(value\: [int](class_int.md))
- [int](class_int.md) **get_sections**()

The total number of sections on the ribbon.

----

[Shape](class_ribbontrailmesh.md) **shape** = `1` [🔗](class_ribbontrailmesh.md)

- |void| **set_shape**(value\: [Shape](class_ribbontrailmesh.md))
- [Shape](class_ribbontrailmesh.md) **get_shape**()

Determines the shape of the ribbon.

----

[float](class_float.md) **size** = `1.0` [🔗](class_ribbontrailmesh.md)

- |void| **set_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_size**()

The baseline size of the ribbon. The size of a particular section segment is obtained by multiplying this size by the value of the [curve](class_ribbontrailmesh.md) at the given distance.
