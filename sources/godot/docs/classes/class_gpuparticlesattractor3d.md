---
title: "GPUParticlesAttractor3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlesattractor3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlesattractor3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlesattractor3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e2996d1b687fb5f26b9ee5f2c301dc6664b6700d8edd754585851da3ac976ae
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesAttractor3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [GPUParticlesAttractorBox3D](class_gpuparticlesattractorbox3d.md), [GPUParticlesAttractorSphere3D](class_gpuparticlesattractorsphere3d.md), [GPUParticlesAttractorVectorField3D](class_gpuparticlesattractorvectorfield3d.md)

Abstract base class for 3D particle attractors.

## Description

Particle attractors can be used to attract particles towards the attractor's origin, or to push them away from the attractor's origin.

Particle attractors work in real-time and can be moved, rotated and scaled during gameplay. Unlike collision shapes, non-uniform scaling of attractors is also supported.

Attractors can be temporarily disabled by hiding them, or by setting their [strength](class_gpuparticlesattractor3d.md) to `0.0`.

**Note:** Particle attractors only affect [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [float](class_float.md) | [attenuation](class_gpuparticlesattractor3d.md) | `1.0` |
| --- | --- | --- |
| [int](class_int.md) | [cull_mask](class_gpuparticlesattractor3d.md) | `4294967295` |
| [float](class_float.md) | [directionality](class_gpuparticlesattractor3d.md) | `0.0` |
| [float](class_float.md) | [strength](class_gpuparticlesattractor3d.md) | `1.0` |

----

## Property Descriptions

[float](class_float.md) **attenuation** = `1.0` [🔗](class_gpuparticlesattractor3d.md)

- |void| **set_attenuation**(value\: [float](class_float.md))
- [float](class_float.md) **get_attenuation**()

The particle attractor's attenuation. Higher values result in more gradual pushing of particles as they come closer to the attractor's origin. Zero or negative values will cause particles to be pushed very fast as soon as the touch the attractor's edges.

----

[int](class_int.md) **cull_mask** = `4294967295` [🔗](class_gpuparticlesattractor3d.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

The particle rendering layers ([VisualInstance3D.layers](class_visualinstance3d.md)) that will be affected by the attractor. By default, all particles are affected by an attractor.

After configuring particle nodes accordingly, specific layers can be unchecked to prevent certain particles from being affected by attractors. For example, this can be used if you're using an attractor as part of a spell effect but don't want the attractor to affect unrelated weather particles at the same position.

Particle attraction can also be disabled on a per-process material basis by setting [ParticleProcessMaterial.attractor_interaction_enabled](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md) node.

----

[float](class_float.md) **directionality** = `0.0` [🔗](class_gpuparticlesattractor3d.md)

- |void| **set_directionality**(value\: [float](class_float.md))
- [float](class_float.md) **get_directionality**()

Adjusts how directional the attractor is. At `0.0`, the attractor is not directional at all: it will attract particles towards its center. At `1.0`, the attractor is fully directional: particles will always be pushed towards local -Z (or +Z if [strength](class_gpuparticlesattractor3d.md) is negative).

**Note:** If [directionality](class_gpuparticlesattractor3d.md) is greater than `0.0`, the direction in which particles are pushed can be changed by rotating the **GPUParticlesAttractor3D** node.

----

[float](class_float.md) **strength** = `1.0` [🔗](class_gpuparticlesattractor3d.md)

- |void| **set_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_strength**()

Adjusts the strength of the attractor. If [strength](class_gpuparticlesattractor3d.md) is negative, particles will be pushed in the opposite direction. Particles will be pushed *away* from the attractor's origin if [directionality](class_gpuparticlesattractor3d.md) is `0.0`, or towards local +Z if [directionality](class_gpuparticlesattractor3d.md) is greater than `0.0`.
