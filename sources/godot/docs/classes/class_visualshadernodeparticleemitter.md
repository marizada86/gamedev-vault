---
title: "VisualShaderNodeParticleEmitter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticleemitter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticleemitter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticleemitter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7dda8aeaebbcd7d2ca119a40d4f0edf6100ad9580ef6c0eb6ece604cad8bc0ca
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleEmitter

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeParticleBoxEmitter](class_visualshadernodeparticleboxemitter.md), [VisualShaderNodeParticleMeshEmitter](class_visualshadernodeparticlemeshemitter.md), [VisualShaderNodeParticleRingEmitter](class_visualshadernodeparticleringemitter.md), [VisualShaderNodeParticleSphereEmitter](class_visualshadernodeparticlesphereemitter.md)

A base class for particle emitters.

## Description

Particle emitter nodes can be used in "start" step of particle shaders and they define the starting position of the particles. Connect them to the Position output port.

## Properties

| [bool](class_bool.md) | [mode_2d](class_visualshadernodeparticleemitter.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **mode_2d** = `false` [🔗](class_visualshadernodeparticleemitter.md)

- |void| **set_mode_2d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_mode_2d**()

If `true`, the result of this emitter is projected to 2D space. By default it is `false` and meant for use in 3D space.
