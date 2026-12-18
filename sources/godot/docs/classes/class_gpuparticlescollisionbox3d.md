---
title: "GPUParticlesCollisionBox3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlescollisionbox3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlescollisionbox3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlescollisionbox3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 533df3f7dffb70163f6390718f1f862559d97cb1afa245a0afa767820fd97668
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesCollisionBox3D

**Inherits:** [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A box-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A box-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

Particle collision shapes work in real-time and can be moved, rotated and scaled during gameplay. Unlike attractors, non-uniform scaling of collision shapes is *not* supported.

**Note:** [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) must be [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md)'s process material for collision to work.

**Note:** Particle collision only affects [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [Vector3](class_vector3.md) | [size](class_gpuparticlescollisionbox3d.md) | `Vector3(2, 2, 2)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_gpuparticlescollisionbox3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The collision box's size in 3D units.
