---
title: "TubeTrailMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tubetrailmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tubetrailmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tubetrailmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b9f269ae6f9472e943bedf416c585dbef21a6dfd9043aa7aa809af5fbb0c3caa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TubeTrailMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a straight tube-shaped [PrimitiveMesh](class_primitivemesh.md) with variable width.

## Description

**TubeTrailMesh** represents a straight tube-shaped mesh with variable width. The tube is composed of a number of cylindrical sections, each with the same [section_length](class_tubetrailmesh.md) and number of [section_rings](class_tubetrailmesh.md). A [curve](class_tubetrailmesh.md) is sampled along the total length of the tube, meaning that the curve determines the radius of the tube along its length.

This primitive mesh is usually used for particle trails.

## Tutorials

- [3D Particle trails](../tutorials/3d/particles/trails.md)

- [Particle systems (3D)](../tutorials/3d/particles/index.md)

## Properties

| [bool](class_bool.md) | [cap_bottom](class_tubetrailmesh.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [cap_top](class_tubetrailmesh.md) | `true` |
| [Curve](class_curve.md) | [curve](class_tubetrailmesh.md) |  |
| [int](class_int.md) | [radial_steps](class_tubetrailmesh.md) | `8` |
| [float](class_float.md) | [radius](class_tubetrailmesh.md) | `0.5` |
| [float](class_float.md) | [section_length](class_tubetrailmesh.md) | `0.2` |
| [int](class_int.md) | [section_rings](class_tubetrailmesh.md) | `3` |
| [int](class_int.md) | [sections](class_tubetrailmesh.md) | `5` |

----

## Property Descriptions

[bool](class_bool.md) **cap_bottom** = `true` [🔗](class_tubetrailmesh.md)

- |void| **set_cap_bottom**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_cap_bottom**()

If `true`, generates a cap at the bottom of the tube. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera.

----

[bool](class_bool.md) **cap_top** = `true` [🔗](class_tubetrailmesh.md)

- |void| **set_cap_top**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_cap_top**()

If `true`, generates a cap at the top of the tube. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera.

----

[Curve](class_curve.md) **curve** [🔗](class_tubetrailmesh.md)

- |void| **set_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve**()

Determines the radius of the tube along its length. The radius of a particular section ring is obtained by multiplying the baseline [radius](class_tubetrailmesh.md) by the value of this curve at the given distance. For values smaller than `0`, the faces will be inverted. Should be a unit [Curve](class_curve.md).

----

[int](class_int.md) **radial_steps** = `8` [🔗](class_tubetrailmesh.md)

- |void| **set_radial_steps**(value\: [int](class_int.md))
- [int](class_int.md) **get_radial_steps**()

The number of sides on the tube. For example, a value of `5` means the tube will be pentagonal. Higher values result in a more detailed tube at the cost of performance.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_tubetrailmesh.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The baseline radius of the tube. The radius of a particular section ring is obtained by multiplying this radius by the value of the [curve](class_tubetrailmesh.md) at the given distance.

----

[float](class_float.md) **section_length** = `0.2` [🔗](class_tubetrailmesh.md)

- |void| **set_section_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_section_length**()

The length of a section of the tube.

----

[int](class_int.md) **section_rings** = `3` [🔗](class_tubetrailmesh.md)

- |void| **set_section_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_section_rings**()

The number of rings in a section. The [curve](class_tubetrailmesh.md) is sampled on each ring to determine its radius. Higher values result in a more detailed tube at the cost of performance.

----

[int](class_int.md) **sections** = `5` [🔗](class_tubetrailmesh.md)

- |void| **set_sections**(value\: [int](class_int.md))
- [int](class_int.md) **get_sections**()

The total number of sections on the tube.
