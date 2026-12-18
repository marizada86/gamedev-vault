---
title: "SphereMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_spheremesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_spheremesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_spheremesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d5f9e71b164004a63f887a16328073622659b5d542ab0d5d47e7f698716488d0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SphereMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a spherical [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a spherical [PrimitiveMesh](class_primitivemesh.md).

## Properties

| [float](class_float.md) | [height](class_spheremesh.md) | `1.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [is_hemisphere](class_spheremesh.md) | `false` |
| [int](class_int.md) | [radial_segments](class_spheremesh.md) | `64` |
| [float](class_float.md) | [radius](class_spheremesh.md) | `0.5` |
| [int](class_int.md) | [rings](class_spheremesh.md) | `32` |

----

## Property Descriptions

[float](class_float.md) **height** = `1.0` [🔗](class_spheremesh.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

Full height of the sphere.

----

[bool](class_bool.md) **is_hemisphere** = `false` [🔗](class_spheremesh.md)

- |void| **set_is_hemisphere**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_is_hemisphere**()

If `true`, a hemisphere is created rather than a full sphere.

**Note:** To get a regular hemisphere, the height and radius of the sphere must be equal.

----

[int](class_int.md) **radial_segments** = `64` [🔗](class_spheremesh.md)

- |void| **set_radial_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_radial_segments**()

Number of radial segments on the sphere.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_spheremesh.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

Radius of sphere.

----

[int](class_int.md) **rings** = `32` [🔗](class_spheremesh.md)

- |void| **set_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_rings**()

Number of segments along the height of the sphere.
