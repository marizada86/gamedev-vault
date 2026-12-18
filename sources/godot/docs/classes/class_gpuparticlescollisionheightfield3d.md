---
title: "GPUParticlesCollisionHeightField3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticlescollisionheightfield3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticlescollisionheightfield3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticlescollisionheightfield3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c9470449edee6e32250e00d92754a2ac7fddf32318b47ab543bc4e7d4eb8cb57
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticlesCollisionHeightField3D

**Inherits:** [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A real-time heightmap-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

A real-time heightmap-shaped 3D particle collision shape affecting [GPUParticles3D](class_gpuparticles3d.md) nodes.

Heightmap shapes allow for efficiently representing collisions for convex and concave objects with a single "floor" (such as terrain). This is less flexible than [GPUParticlesCollisionSDF3D](class_gpuparticlescollisionsdf3d.md), but it doesn't require a baking step.

**GPUParticlesCollisionHeightField3D** can also be regenerated in real-time when it is moved, when the camera moves, or even continuously. This makes **GPUParticlesCollisionHeightField3D** a good choice for weather effects such as rain and snow and games with highly dynamic geometry. However, this class is limited since heightmaps cannot represent overhangs (e.g. indoors or caves).

**Note:** [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) must be `true` on the [GPUParticles3D](class_gpuparticles3d.md)'s process material for collision to work.

**Note:** Particle collision only affects [GPUParticles3D](class_gpuparticles3d.md), not [CPUParticles3D](class_cpuparticles3d.md).

## Properties

| [bool](class_bool.md) | [follow_camera_enabled](class_gpuparticlescollisionheightfield3d.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) | `1048575` |
| [Resolution](class_gpuparticlescollisionheightfield3d.md) | [resolution](class_gpuparticlescollisionheightfield3d.md) | `2` |
| [Vector3](class_vector3.md) | [size](class_gpuparticlescollisionheightfield3d.md) | `Vector3(2, 2, 2)` |
| [UpdateMode](class_gpuparticlescollisionheightfield3d.md) | [update_mode](class_gpuparticlescollisionheightfield3d.md) | `0` |

## Methods

| [bool](class_bool.md) | [get_heightfield_mask_value](class_gpuparticlescollisionheightfield3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [set_heightfield_mask_value](class_gpuparticlescollisionheightfield3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Enumerations

enum **Resolution**: [🔗](class_gpuparticlescollisionheightfield3d.md)

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_256** = `0`

Generate a 256×256 heightmap. Intended for small-scale scenes, or larger scenes with no distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_512** = `1`

Generate a 512×512 heightmap. Intended for medium-scale scenes, or larger scenes with no distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_1024** = `2`

Generate a 1024×1024 heightmap. Intended for large scenes with distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_2048** = `3`

Generate a 2048×2048 heightmap. Intended for very large scenes with distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_4096** = `4`

Generate a 4096×4096 heightmap. Intended for huge scenes with distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_8192** = `5`

Generate a 8192×8192 heightmap. Intended for gigantic scenes with distant particles.

[Resolution](class_gpuparticlescollisionheightfield3d.md) **RESOLUTION_MAX** = `6`

Represents the size of the [Resolution](class_gpuparticlescollisionheightfield3d.md) enum.

----

enum **UpdateMode**: [🔗](class_gpuparticlescollisionheightfield3d.md)

[UpdateMode](class_gpuparticlescollisionheightfield3d.md) **UPDATE_MODE_WHEN_MOVED** = `0`

Only update the heightmap when the **GPUParticlesCollisionHeightField3D** node is moved, or when the camera moves if [follow_camera_enabled](class_gpuparticlescollisionheightfield3d.md) is `true`. An update can be forced by slightly moving the **GPUParticlesCollisionHeightField3D** in any direction, or by calling [RenderingServer.particles_collision_height_field_update()](class_renderingserver.md).

[UpdateMode](class_gpuparticlescollisionheightfield3d.md) **UPDATE_MODE_ALWAYS** = `1`

Update the heightmap every frame. This has a significant performance cost. This update should only be used when geometry that particles can collide with changes significantly during gameplay.

----

## Property Descriptions

[bool](class_bool.md) **follow_camera_enabled** = `false` [🔗](class_gpuparticlescollisionheightfield3d.md)

- |void| **set_follow_camera_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_follow_camera_enabled**()

If `true`, the **GPUParticlesCollisionHeightField3D** will follow the current camera in global space. The **GPUParticlesCollisionHeightField3D** does not need to be a child of the [Camera3D](class_camera3d.md) node for this to work.

Following the camera has a performance cost, as it will force the heightmap to update whenever the camera moves. Consider lowering [resolution](class_gpuparticlescollisionheightfield3d.md) to improve performance if [follow_camera_enabled](class_gpuparticlescollisionheightfield3d.md) is `true`.

----

[int](class_int.md) **heightfield_mask** = `1048575` [🔗](class_gpuparticlescollisionheightfield3d.md)

- |void| **set_heightfield_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_heightfield_mask**()

The visual layers to account for when updating the heightmap. Only [MeshInstance3D](class_meshinstance3d.md)s whose [VisualInstance3D.layers](class_visualinstance3d.md) match with this [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) will be included in the heightmap collision update. By default, all 20 user-visible layers are taken into account for updating the heightmap collision.

**Note:** Since the [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) allows for 32 layers to be stored in total, there are an additional 12 layers that are only used internally by the engine and aren't exposed in the editor. Setting [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) using a script allows you to toggle those reserved layers, which can be useful for editor plugins.

To adjust [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) more easily using a script, use [get_heightfield_mask_value()](class_gpuparticlescollisionheightfield3d.md) and [set_heightfield_mask_value()](class_gpuparticlescollisionheightfield3d.md).

----

[Resolution](class_gpuparticlescollisionheightfield3d.md) **resolution** = `2` [🔗](class_gpuparticlescollisionheightfield3d.md)

- |void| **set_resolution**(value\: [Resolution](class_gpuparticlescollisionheightfield3d.md))
- [Resolution](class_gpuparticlescollisionheightfield3d.md) **get_resolution**()

Higher resolutions can represent small details more accurately in large scenes, at the cost of lower performance. If [update_mode](class_gpuparticlescollisionheightfield3d.md) is [UPDATE_MODE_ALWAYS](class_gpuparticlescollisionheightfield3d.md), consider using the lowest resolution possible.

----

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_gpuparticlescollisionheightfield3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The collision heightmap's size in 3D units. To improve heightmap quality, [size](class_gpuparticlescollisionheightfield3d.md) should be set as small as possible while covering the parts of the scene you need.

----

[UpdateMode](class_gpuparticlescollisionheightfield3d.md) **update_mode** = `0` [🔗](class_gpuparticlescollisionheightfield3d.md)

- |void| **set_update_mode**(value\: [UpdateMode](class_gpuparticlescollisionheightfield3d.md))
- [UpdateMode](class_gpuparticlescollisionheightfield3d.md) **get_update_mode**()

The update policy to use for the generated heightmap.

----

## Method Descriptions

[bool](class_bool.md) **get_heightfield_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_gpuparticlescollisionheightfield3d.md)

Returns `true` if the specified layer of the [heightfield_mask](class_gpuparticlescollisionheightfield3d.md) is enabled, given a `layer_number` between `1` and `20`, inclusive.

----

|void| **set_heightfield_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_gpuparticlescollisionheightfield3d.md)

Based on `value`, enables or disables the specified layer in the [heightfield_mask](class_gpuparticlescollisionheightfield3d.md), given a `layer_number` between `1` and `20`, inclusive.
