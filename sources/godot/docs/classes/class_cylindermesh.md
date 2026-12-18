---
title: "CylinderMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cylindermesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cylindermesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cylindermesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 617062c31d3804570f8e7ddff4db61f05dabc13fb56ac0f91ae18cb5ec542692
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CylinderMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a cylindrical [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a cylindrical [PrimitiveMesh](class_primitivemesh.md). This class can be used to create cones by setting either the [top_radius](class_cylindermesh.md) or [bottom_radius](class_cylindermesh.md) properties to `0.0`.

## Properties

| [float](class_float.md) | [bottom_radius](class_cylindermesh.md) | `0.5` |
| --- | --- | --- |
| [bool](class_bool.md) | [cap_bottom](class_cylindermesh.md) | `true` |
| [bool](class_bool.md) | [cap_top](class_cylindermesh.md) | `true` |
| [float](class_float.md) | [height](class_cylindermesh.md) | `2.0` |
| [int](class_int.md) | [radial_segments](class_cylindermesh.md) | `64` |
| [int](class_int.md) | [rings](class_cylindermesh.md) | `4` |
| [float](class_float.md) | [top_radius](class_cylindermesh.md) | `0.5` |

----

## Property Descriptions

[float](class_float.md) **bottom_radius** = `0.5` [🔗](class_cylindermesh.md)

- |void| **set_bottom_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_bottom_radius**()

Bottom radius of the cylinder. If set to `0.0`, the bottom faces will not be generated, resulting in a conic shape. See also [cap_bottom](class_cylindermesh.md).

----

[bool](class_bool.md) **cap_bottom** = `true` [🔗](class_cylindermesh.md)

- |void| **set_cap_bottom**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_cap_bottom**()

If `true`, generates a cap at the bottom of the cylinder. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera. See also [bottom_radius](class_cylindermesh.md).

**Note:** If [bottom_radius](class_cylindermesh.md) is `0.0`, cap generation is always skipped even if [cap_bottom](class_cylindermesh.md) is `true`.

----

[bool](class_bool.md) **cap_top** = `true` [🔗](class_cylindermesh.md)

- |void| **set_cap_top**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_cap_top**()

If `true`, generates a cap at the top of the cylinder. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera. See also [top_radius](class_cylindermesh.md).

**Note:** If [top_radius](class_cylindermesh.md) is `0.0`, cap generation is always skipped even if [cap_top](class_cylindermesh.md) is `true`.

----

[float](class_float.md) **height** = `2.0` [🔗](class_cylindermesh.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

Full height of the cylinder.

----

[int](class_int.md) **radial_segments** = `64` [🔗](class_cylindermesh.md)

- |void| **set_radial_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_radial_segments**()

Number of radial segments on the cylinder. Higher values result in a more detailed cylinder/cone at the cost of performance.

----

[int](class_int.md) **rings** = `4` [🔗](class_cylindermesh.md)

- |void| **set_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_rings**()

Number of edge rings along the height of the cylinder. Changing [rings](class_cylindermesh.md) does not have any visual impact unless a shader or procedural mesh tool is used to alter the vertex data. Higher values result in more subdivisions, which can be used to create smoother-looking effects with shaders or procedural mesh tools (at the cost of performance). When not altering the vertex data using a shader or procedural mesh tool, [rings](class_cylindermesh.md) should be kept to its default value.

----

[float](class_float.md) **top_radius** = `0.5` [🔗](class_cylindermesh.md)

- |void| **set_top_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_top_radius**()

Top radius of the cylinder. If set to `0.0`, the top faces will not be generated, resulting in a conic shape. See also [cap_top](class_cylindermesh.md).
