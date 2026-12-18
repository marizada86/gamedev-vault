---
title: "GPUParticlesAttractorVectorField3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlesattractorvectorfield3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlesattractorvectorfield3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlesattractorvectorfield3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3bc19ce4ba6a3f420df328be3e0b9b07e1fa674e39fc4a6c5ea0d62653feac0b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesAttractorVectorField3D

**Inherits:** [GPUParticlesAttractor3D](class_gpuparticlesattractor3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A box-shaped attractor with varying directions and strengths defined in it that influences particles from [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A box-shaped attractor with varying directions and strengths defined in it that influences particles from [GPUParticles3D](class_gpuparticles3d.md) nodes.

Unlike [GPUParticlesAttractorBox3D](class_gpuparticlesattractorbox3d.md), **GPUParticlesAttractorVectorField3D** uses a [texture](class_gpuparticlesattractorvectorfield3d.md) to affect attraction strength within the box. This can be used to create complex attraction scenarios where particles travel in different directions depending on their location. This can be useful for weather effects such as sandstorms.

Particle attractors work in real-time and can be moved, rotated and scaled during gameplay. Unlike collision shapes, non-uniform scaling of attractors is also supported.

**Note:** Particle attractors only affect [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [Vector3](class_vector3.md) | [size](class_gpuparticlesattractorvectorfield3d.md) | `Vector3(2, 2, 2)` |
| --- | --- | --- |
| [Texture3D](class_texture3d.md) | [texture](class_gpuparticlesattractorvectorfield3d.md) |  |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_gpuparticlesattractorvectorfield3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The size of the vector field box in 3D units.

----

[Texture3D](class_texture3d.md) **texture** [🔗](class_gpuparticlesattractorvectorfield3d.md)

- |void| **set_texture**(value\: [Texture3D](class_texture3d.md))
- [Texture3D](class_texture3d.md) **get_texture**()

The 3D texture to be used. Values are linearly interpolated between the texture's pixels.

**Note:** To get better performance, the 3D texture's resolution should reflect the [size](class_gpuparticlesattractorvectorfield3d.md) of the attractor. Since particle attraction is usually low-frequency data, the texture can be kept at a low resolution such as 64×64×64.
