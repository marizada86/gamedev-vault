---
title: "GPUParticlesCollision3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlescollision3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlescollision3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlescollision3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f1f8bf60389f2d2fc20cf50c123d6214d2c429a8f62934a8f3de819f7d37368
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesCollision3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [GPUParticlesCollisionBox3D](class_gpuparticlescollisionbox3d.md), [GPUParticlesCollisionHeightField3D](class_gpuparticlescollisionheightfield3d.md), [GPUParticlesCollisionSDF3D](class_gpuparticlescollisionsdf3d.md), [GPUParticlesCollisionSphere3D](class_gpuparticlescollisionsphere3d.md)

Abstract base class for 3D particle collision shapes affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

Particle collision shapes can be used to make particles stop or bounce against them.

Particle collision shapes work in real-time and can be moved, rotated and scaled during gameplay. Unlike attractors, non-uniform scaling of collision shapes is *not* supported.

Particle collision shapes can be temporarily disabled by hiding them.

**Note:** [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) must be [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md)'s process material for collision to work.

**Note:** Particle collision only affects [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

**Note:** Particles pushed by a collider that is being moved will not be interpolated, which can result in visible stuttering. This can be alleviated by setting [GPUParticles3D.fixed_fps](class_gpuparticles3d.md) to `0` or a value that matches or exceeds the target framerate.

## Properties

| [int](class_int.md) | [cull_mask](class_gpuparticlescollision3d.md) | `4294967295` |
| --- | --- | --- |

----

## Property Descriptions

[int](class_int.md) **cull_mask** = `4294967295` [🔗](class_gpuparticlescollision3d.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

The particle rendering layers ([VisualInstance3D.layers](class_visualinstance3d.md)) that will be affected by the collision shape. By default, all particles that have [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) set to [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) will be affected by a collision shape.

After configuring particle nodes accordingly, specific layers can be unchecked to prevent certain particles from being affected by colliders. For example, this can be used if you're using a collider as part of a spell effect but don't want the collider to affect unrelated weather particles at the same position.

Particle collision can also be disabled on a per-process material basis by setting [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md) node.
