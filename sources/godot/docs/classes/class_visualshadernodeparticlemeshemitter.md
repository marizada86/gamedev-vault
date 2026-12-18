---
title: "VisualShaderNodeParticleMeshEmitter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticlemeshemitter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticlemeshemitter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticlemeshemitter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9b031449959d4307b9c0fcef3453e3eaee82c00d5334fa39f3e35901aac0a4d2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleMeshEmitter

**Inherits:** [VisualShaderNodeParticleEmitter](class_visualshadernodeparticleemitter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node that makes particles emitted in a shape defined by a [Mesh](class_mesh.md).

## Description

[VisualShaderNodeParticleEmitter](class_visualshadernodeparticleemitter.md) that makes the particles emitted in a shape of the assigned [mesh](class_visualshadernodeparticlemeshemitter.md). It will emit from the mesh's surfaces, either all or only the specified one.

## Properties

| [Mesh](class_mesh.md) | [mesh](class_visualshadernodeparticlemeshemitter.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [surface_index](class_visualshadernodeparticlemeshemitter.md) | `0` |
| [bool](class_bool.md) | [use_all_surfaces](class_visualshadernodeparticlemeshemitter.md) | `true` |

----

## Property Descriptions

[Mesh](class_mesh.md) **mesh** [🔗](class_visualshadernodeparticlemeshemitter.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

The [Mesh](class_mesh.md) that defines emission shape.

----

[int](class_int.md) **surface_index** = `0` [🔗](class_visualshadernodeparticlemeshemitter.md)

- |void| **set_surface_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_surface_index**()

Index of the surface that emits particles. [use_all_surfaces](class_visualshadernodeparticlemeshemitter.md) must be `false` for this to take effect.

----

[bool](class_bool.md) **use_all_surfaces** = `true` [🔗](class_visualshadernodeparticlemeshemitter.md)

- |void| **set_use_all_surfaces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_use_all_surfaces**()

If `true`, the particles will emit from all surfaces of the mesh.
