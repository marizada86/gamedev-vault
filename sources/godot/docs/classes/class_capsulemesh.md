---
title: "CapsuleMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_capsulemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_capsulemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_capsulemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24703ca0db9f442a270557b5f5bdd346d0d1b67a722676394f4e1424022b10b7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CapsuleMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a capsule-shaped [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a capsule-shaped [PrimitiveMesh](class_primitivemesh.md).

## Properties

| [float](class_float.md) | [height](class_capsulemesh.md) | `2.0` |
| --- | --- | --- |
| [int](class_int.md) | [radial_segments](class_capsulemesh.md) | `64` |
| [float](class_float.md) | [radius](class_capsulemesh.md) | `0.5` |
| [int](class_int.md) | [rings](class_capsulemesh.md) | `8` |

----

## Property Descriptions

[float](class_float.md) **height** = `2.0` [🔗](class_capsulemesh.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

Total height of the capsule mesh (including the hemispherical ends).

**Note:** The [height](class_capsulemesh.md) of a capsule must be at least twice its [radius](class_capsulemesh.md). Otherwise, the capsule becomes a circle. If the [height](class_capsulemesh.md) is less than twice the [radius](class_capsulemesh.md), the properties adjust to a valid value.

----

[int](class_int.md) **radial_segments** = `64` [🔗](class_capsulemesh.md)

- |void| **set_radial_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_radial_segments**()

Number of radial segments on the capsule mesh.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_capsulemesh.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

Radius of the capsule mesh.

**Note:** The [radius](class_capsulemesh.md) of a capsule cannot be greater than half of its [height](class_capsulemesh.md). Otherwise, the capsule becomes a circle. If the [radius](class_capsulemesh.md) is greater than half of the [height](class_capsulemesh.md), the properties adjust to a valid value.

----

[int](class_int.md) **rings** = `8` [🔗](class_capsulemesh.md)

- |void| **set_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_rings**()

Number of rings along the height of the capsule.
