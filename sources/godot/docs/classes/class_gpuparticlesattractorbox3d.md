---
title: "GPUParticlesAttractorBox3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlesattractorbox3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlesattractorbox3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlesattractorbox3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cdbaedaf9b73d69cc1ed76ada379b56a17375b70a8d5d25310aa6e1a14da3c3d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesAttractorBox3D

**Inherits:** [GPUParticlesAttractor3D](class_gpuparticlesattractor3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A box-shaped attractor that influences particles from [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A box-shaped attractor that influences particles from [GPUParticles3D](class_gpuparticles3d.md) nodes. Can be used to attract particles towards its origin, or to push them away from its origin.

Particle attractors work in real-time and can be moved, rotated and scaled during gameplay. Unlike collision shapes, non-uniform scaling of attractors is also supported.

**Note:** Particle attractors only affect [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [Vector3](class_vector3.md) | [size](class_gpuparticlesattractorbox3d.md) | `Vector3(2, 2, 2)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_gpuparticlesattractorbox3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The attractor box's size in 3D units.
