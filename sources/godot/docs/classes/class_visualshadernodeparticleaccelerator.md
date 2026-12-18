---
title: "VisualShaderNodeParticleAccelerator"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticleaccelerator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticleaccelerator.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticleaccelerator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a7f643fbefff21d2c9f1da11259752cfbac7a031c3a8af5eab5156ae2b7bc06d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleAccelerator

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node that accelerates particles.

## Description

Particle accelerator can be used in "process" step of particle shader. It will accelerate the particles. Connect it to the Velocity output port.

## Properties

| [Mode](class_visualshadernodeparticleaccelerator.md) | [mode](class_visualshadernodeparticleaccelerator.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Mode**: [🔗](class_visualshadernodeparticleaccelerator.md)

[Mode](class_visualshadernodeparticleaccelerator.md) **MODE_LINEAR** = `0`

The particles will be accelerated based on their velocity.

[Mode](class_visualshadernodeparticleaccelerator.md) **MODE_RADIAL** = `1`

The particles will be accelerated towards or away from the center.

[Mode](class_visualshadernodeparticleaccelerator.md) **MODE_TANGENTIAL** = `2`

The particles will be accelerated tangentially to the radius vector from center to their position.

[Mode](class_visualshadernodeparticleaccelerator.md) **MODE_MAX** = `3`

Represents the size of the [Mode](class_visualshadernodeparticleaccelerator.md) enum.

----

## Property Descriptions

[Mode](class_visualshadernodeparticleaccelerator.md) **mode** = `0` [🔗](class_visualshadernodeparticleaccelerator.md)

- |void| **set_mode**(value\: [Mode](class_visualshadernodeparticleaccelerator.md))
- [Mode](class_visualshadernodeparticleaccelerator.md) **get_mode**()

Defines in what manner the particles will be accelerated.
