---
title: "TorusMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_torusmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_torusmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_torusmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab9b39a58db88a064c538d9fee4b49627bb90404e2216302322995a20f5af939
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TorusMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a torus [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a torus [PrimitiveMesh](class_primitivemesh.md).

## Properties

| [float](class_float.md) | [inner_radius](class_torusmesh.md) | `0.5` |
| --- | --- | --- |
| [float](class_float.md) | [outer_radius](class_torusmesh.md) | `1.0` |
| [int](class_int.md) | [ring_segments](class_torusmesh.md) | `32` |
| [int](class_int.md) | [rings](class_torusmesh.md) | `64` |

----

## Property Descriptions

[float](class_float.md) **inner_radius** = `0.5` [🔗](class_torusmesh.md)

- |void| **set_inner_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_inner_radius**()

The inner radius of the torus.

----

[float](class_float.md) **outer_radius** = `1.0` [🔗](class_torusmesh.md)

- |void| **set_outer_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_outer_radius**()

The outer radius of the torus.

----

[int](class_int.md) **ring_segments** = `32` [🔗](class_torusmesh.md)

- |void| **set_ring_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_ring_segments**()

The number of edges each ring of the torus is constructed of.

----

[int](class_int.md) **rings** = `64` [🔗](class_torusmesh.md)

- |void| **set_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_rings**()

The number of slices the torus is constructed of.
