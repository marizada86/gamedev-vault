---
title: "VisualShaderNodeParticleEmit"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticleemit.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticleemit.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticleemit.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ffc37b74a95ece84a8bddbdfc96958a974083751b5c176a19eb2735272a52622
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleEmit

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node that forces to emit a particle from a sub-emitter.

## Description

This node calls the internal `emit_subparticle` method. It will emit a particle from the configured sub-emitter and also allows to customize how it's emitted. Requires a sub-emitter assigned to the particles node that is using this shader.

## Properties

| [EmitFlags](class_visualshadernodeparticleemit.md) | [flags](class_visualshadernodeparticleemit.md) | `31` |
| --- | --- | --- |

----

## Enumerations

enum **EmitFlags**: [🔗](class_visualshadernodeparticleemit.md)

[EmitFlags](class_visualshadernodeparticleemit.md) **EMIT_FLAG_POSITION** = `1`

If enabled, the particle starts with the position defined by this node.

[EmitFlags](class_visualshadernodeparticleemit.md) **EMIT_FLAG_ROT_SCALE** = `2`

If enabled, the particle starts with the rotation and scale defined by this node.

[EmitFlags](class_visualshadernodeparticleemit.md) **EMIT_FLAG_VELOCITY** = `4`

If enabled,the particle starts with the velocity defined by this node.

[EmitFlags](class_visualshadernodeparticleemit.md) **EMIT_FLAG_COLOR** = `8`

If enabled, the particle starts with the color defined by this node.

[EmitFlags](class_visualshadernodeparticleemit.md) **EMIT_FLAG_CUSTOM** = `16`

If enabled, the particle starts with the `CUSTOM` data defined by this node.

----

## Property Descriptions

[EmitFlags](class_visualshadernodeparticleemit.md) **flags** = `31` [🔗](class_visualshadernodeparticleemit.md)

- |void| **set_flags**(value\: [EmitFlags](class_visualshadernodeparticleemit.md))
- [EmitFlags](class_visualshadernodeparticleemit.md) **get_flags**()

Flags used to override the properties defined in the sub-emitter's process material.
