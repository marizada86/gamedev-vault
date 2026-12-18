---
title: "GPUParticlesCollisionSDF3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlescollisionsdf3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlescollisionsdf3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlescollisionsdf3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 75c5475b3a190383c64d0ad69baf1d6f2f98d9c107753a9b234d60a59e818a47
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesCollisionSDF3D

**Inherits:** [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A baked signed distance field 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A baked signed distance field 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

Signed distance fields (SDF) allow for efficiently representing approximate collision shapes for convex and concave objects of any shape. This is more flexible than [GPUParticlesCollisionHeightField3D](class_gpuparticlescollisionheightfield3d.md), but it requires a baking step.

**Baking:** The signed distance field texture can be baked by selecting the **GPUParticlesCollisionSDF3D** node in the editor, then clicking **Bake SDF** at the top of the 3D viewport. Any *visible* [MeshInstance3D](class_meshinstance3d.md)s within the [size](class_gpuparticlescollisionsdf3d.md) will be taken into account for baking, regardless of their [GeometryInstance3D.gi_mode](class_geometryinstance3d.md).

**Note:** Baking a **GPUParticlesCollisionSDF3D**'s [texture](class_gpuparticlescollisionsdf3d.md) is only possible within the editor, as there is no bake method exposed for use in exported projects. However, it's still possible to load pre-baked [Texture3D](class_texture3d.md)s into its [texture](class_gpuparticlescollisionsdf3d.md) property in an exported project.

**Note:** [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) must be [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) on the [GPUParticles3D](class_gpuparticles3d.md)'s process material for collision to work.

**Note:** Particle collision only affects [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [int](class_int.md) | [bake_mask](class_gpuparticlescollisionsdf3d.md) | `4294967295` |
| --- | --- | --- |
| [Resolution](class_gpuparticlescollisionsdf3d.md) | [resolution](class_gpuparticlescollisionsdf3d.md) | `2` |
| [Vector3](class_vector3.md) | [size](class_gpuparticlescollisionsdf3d.md) | `Vector3(2, 2, 2)` |
| [Texture3D](class_texture3d.md) | [texture](class_gpuparticlescollisionsdf3d.md) |  |
| [float](class_float.md) | [thickness](class_gpuparticlescollisionsdf3d.md) | `1.0` |

## Methods

| [bool](class_bool.md) | [get_bake_mask_value](class_gpuparticlescollisionsdf3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [set_bake_mask_value](class_gpuparticlescollisionsdf3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Enumerations

enum **Resolution**: [🔗](class_gpuparticlescollisionsdf3d.md)

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_16** = `0`

Bake a 16×16×16 signed distance field. This is the fastest option, but also the least precise.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_32** = `1`

Bake a 32×32×32 signed distance field.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_64** = `2`

Bake a 64×64×64 signed distance field.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_128** = `3`

Bake a 128×128×128 signed distance field.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_256** = `4`

Bake a 256×256×256 signed distance field.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_512** = `5`

Bake a 512×512×512 signed distance field. This is the slowest option, but also the most precise.

[Resolution](class_gpuparticlescollisionsdf3d.md) **RESOLUTION_MAX** = `6`

Represents the size of the [Resolution](class_gpuparticlescollisionsdf3d.md) enum.

----

## Property Descriptions

[int](class_int.md) **bake_mask** = `4294967295` [🔗](class_gpuparticlescollisionsdf3d.md)

- |void| **set_bake_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_bake_mask**()

The visual layers to account for when baking the particle collision SDF. Only [MeshInstance3D](class_meshinstance3d.md)s whose [VisualInstance3D.layers](class_visualinstance3d.md) match with this [bake_mask](class_gpuparticlescollisionsdf3d.md) will be included in the generated particle collision SDF. By default, all objects are taken into account for the particle collision SDF baking.

----

[Resolution](class_gpuparticlescollisionsdf3d.md) **resolution** = `2` [🔗](class_gpuparticlescollisionsdf3d.md)

- |void| **set_resolution**(value\: [Resolution](class_gpuparticlescollisionsdf3d.md))
- [Resolution](class_gpuparticlescollisionsdf3d.md) **get_resolution**()

The bake resolution to use for the signed distance field [texture](class_gpuparticlescollisionsdf3d.md). The texture must be baked again for changes to the [resolution](class_gpuparticlescollisionsdf3d.md) property to be effective. Higher resolutions have a greater performance cost and take more time to bake. Higher resolutions also result in larger baked textures, leading to increased VRAM and storage space requirements. To improve performance and reduce bake times, use the lowest resolution possible for the object you're representing the collision of.

----

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_gpuparticlescollisionsdf3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The collision SDF's size in 3D units. To improve SDF quality, the [size](class_gpuparticlescollisionsdf3d.md) should be set as small as possible while covering the parts of the scene you need.

----

[Texture3D](class_texture3d.md) **texture** [🔗](class_gpuparticlescollisionsdf3d.md)

- |void| **set_texture**(value\: [Texture3D](class_texture3d.md))
- [Texture3D](class_texture3d.md) **get_texture**()

The 3D texture representing the signed distance field.

----

[float](class_float.md) **thickness** = `1.0` [🔗](class_gpuparticlescollisionsdf3d.md)

- |void| **set_thickness**(value\: [float](class_float.md))
- [float](class_float.md) **get_thickness**()

The collision shape's thickness. Unlike other particle colliders, **GPUParticlesCollisionSDF3D** is actually hollow on the inside. [thickness](class_gpuparticlescollisionsdf3d.md) can be increased to prevent particles from tunneling through the collision shape at high speeds, or when the **GPUParticlesCollisionSDF3D** is moved.

----

## Method Descriptions

[bool](class_bool.md) **get_bake_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_gpuparticlescollisionsdf3d.md)

Returns whether or not the specified layer of the [bake_mask](class_gpuparticlescollisionsdf3d.md) is enabled, given a `layer_number` between 1 and 32.

----

|void| **set_bake_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_gpuparticlescollisionsdf3d.md)

Based on `value`, enables or disables the specified layer in the [bake_mask](class_gpuparticlescollisionsdf3d.md), given a `layer_number` between 1 and 32.
