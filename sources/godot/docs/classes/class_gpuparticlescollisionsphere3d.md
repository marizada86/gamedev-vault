---
title: "GPUParticlesCollisionSphere3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlescollisionsphere3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlescollisionsphere3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlescollisionsphere3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24f2d51af35fd0367f91a16ca5df3a31201a5154144e2b11a90c9fc844873279
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesCollisionSphere3D

**Inherits:** [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A sphere-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A sphere-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

Particle collision shapes work in real-time and can be moved, rotated and scaled during gameplay. Unlike attractors, non-uniform scaling of collision shapes is *not* supported.

**Note:** [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) must be [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md)'s process material for collision to work.

**Note:** Particle collision only affects [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [float](class_float.md) | [radius](class_gpuparticlescollisionsphere3d.md) | `1.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **radius** = `1.0` [🔗](class_gpuparticlescollisionsphere3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The collision sphere's radius in 3D units.
