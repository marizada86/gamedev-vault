---
title: "GPUParticles3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticles3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticles3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticles3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e144f20b090cb3cbb3c28488d6fc2ba5f555e5680ab8f2b8c3bf991a74ef0b2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticles3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D particle emitter.

## Description

3D particle node used to create a variety of particle systems and effects. **GPUParticles3D** features an emitter that generates some number of particles at a given rate.

Use [process_material](class_gpuparticles3d.md) to add a [ParticleProcessMaterial](class_particleprocessmaterial.md) to configure particle appearance and behavior. Alternatively, you can add a [ShaderMaterial](class_shadermaterial.md) which will be applied to all particles.

## Tutorials

- [Particle systems (3D)](../tutorials/3d/particles/index.md)

- [Controlling thousands of fish with Particles](../tutorials/performance/vertex_animation/controlling_thousands_of_fish.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [int](class_int.md) | [amount](class_gpuparticles3d.md) | `8` |
| --- | --- | --- |
| [float](class_float.md) | [amount_ratio](class_gpuparticles3d.md) | `1.0` |
| [float](class_float.md) | [collision_base_size](class_gpuparticles3d.md) | `0.01` |
| [DrawOrder](class_gpuparticles3d.md) | [draw_order](class_gpuparticles3d.md) | `0` |
| [Mesh](class_mesh.md) | [draw_pass_1](class_gpuparticles3d.md) |  |
| [Mesh](class_mesh.md) | [draw_pass_2](class_gpuparticles3d.md) |  |
| [Mesh](class_mesh.md) | [draw_pass_3](class_gpuparticles3d.md) |  |
| [Mesh](class_mesh.md) | [draw_pass_4](class_gpuparticles3d.md) |  |
| [int](class_int.md) | [draw_passes](class_gpuparticles3d.md) | `1` |
| [Skin](class_skin.md) | [draw_skin](class_gpuparticles3d.md) |  |
| [bool](class_bool.md) | [emitting](class_gpuparticles3d.md) | `true` |
| [float](class_float.md) | [explosiveness](class_gpuparticles3d.md) | `0.0` |
| [int](class_int.md) | [fixed_fps](class_gpuparticles3d.md) | `30` |
| [bool](class_bool.md) | [fract_delta](class_gpuparticles3d.md) | `true` |
| [float](class_float.md) | [interp_to_end](class_gpuparticles3d.md) | `0.0` |
| [bool](class_bool.md) | [interpolate](class_gpuparticles3d.md) | `true` |
| [float](class_float.md) | [lifetime](class_gpuparticles3d.md) | `1.0` |
| [bool](class_bool.md) | [local_coords](class_gpuparticles3d.md) | `false` |
| [bool](class_bool.md) | [one_shot](class_gpuparticles3d.md) | `false` |
| [float](class_float.md) | [preprocess](class_gpuparticles3d.md) | `0.0` |
| [Material](class_material.md) | [process_material](class_gpuparticles3d.md) |  |
| [float](class_float.md) | [randomness](class_gpuparticles3d.md) | `0.0` |
| [int](class_int.md) | [seed](class_gpuparticles3d.md) | `0` |
| [float](class_float.md) | [speed_scale](class_gpuparticles3d.md) | `1.0` |
| [NodePath](class_nodepath.md) | [sub_emitter](class_gpuparticles3d.md) | `NodePath("")` |
| [bool](class_bool.md) | [trail_enabled](class_gpuparticles3d.md) | `false` |
| [float](class_float.md) | [trail_lifetime](class_gpuparticles3d.md) | `0.3` |
| [TransformAlign](class_gpuparticles3d.md) | [transform_align](class_gpuparticles3d.md) | `0` |
| [ParticlesTransformAlignAxis](class_renderingserver.md) | [transform_align_axis](class_gpuparticles3d.md) |  |
| [ParticlesTransformAlignCustomSrc](class_renderingserver.md) | [transform_align_channel_filter](class_gpuparticles3d.md) |  |
| [bool](class_bool.md) | [use_fixed_seed](class_gpuparticles3d.md) | `false` |
| [AABB](class_aabb.md) | [visibility_aabb](class_gpuparticles3d.md) | `AABB(-4, -4, -4, 8, 8, 8)` |

## Methods

| [AABB](class_aabb.md) | [capture_aabb](class_gpuparticles3d.md)() \|const\| |
| --- | --- |
| \|void\| | [convert_from_particles](class_gpuparticles3d.md)(particles\: [Node](class_node.md)) |
| \|void\| | [emit_particle](class_gpuparticles3d.md)(xform\: [Transform3D](class_transform3d.md), velocity\: [Vector3](class_vector3.md), color\: [Color](class_color.md), custom\: [Color](class_color.md), flags\: [int](class_int.md)) |
| [Mesh](class_mesh.md) | [get_draw_pass_mesh](class_gpuparticles3d.md)(pass\: [int](class_int.md)) \|const\| |
| \|void\| | [request_particles_process](class_gpuparticles3d.md)(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) |
| \|void\| | [restart](class_gpuparticles3d.md)(keep_seed\: [bool](class_bool.md) = false) |
| \|void\| | [set_draw_pass_mesh](class_gpuparticles3d.md)(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md)) |

----

## Signals

**finished**() [🔗](class_gpuparticles3d.md)

Emitted when all active particles have finished processing. To immediately restart the emission cycle, call [restart()](class_gpuparticles3d.md).

This signal is never emitted when [one_shot](class_gpuparticles3d.md) is disabled, as particles will be emitted and processed continuously.

**Note:** For [one_shot](class_gpuparticles3d.md) emitters, due to the particles being computed on the GPU, there may be a short period after receiving the signal during which setting [emitting](class_gpuparticles3d.md) to `true` will not restart the emission cycle. This delay is avoided by instead calling [restart()](class_gpuparticles3d.md).

----

## Enumerations

enum **DrawOrder**: [🔗](class_gpuparticles3d.md)

[DrawOrder](class_gpuparticles3d.md) **DRAW_ORDER_INDEX** = `0`

Particles are drawn in the order emitted.

[DrawOrder](class_gpuparticles3d.md) **DRAW_ORDER_LIFETIME** = `1`

Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.

[DrawOrder](class_gpuparticles3d.md) **DRAW_ORDER_REVERSE_LIFETIME** = `2`

Particles are drawn in reverse order of remaining lifetime. In other words, the particle with the lowest lifetime is drawn at the front.

[DrawOrder](class_gpuparticles3d.md) **DRAW_ORDER_VIEW_DEPTH** = `3`

Particles are drawn in order of depth.

----

enum **EmitFlags**: [🔗](class_gpuparticles3d.md)

[EmitFlags](class_gpuparticles3d.md) **EMIT_FLAG_POSITION** = `1`

Particle starts at the specified position.

[EmitFlags](class_gpuparticles3d.md) **EMIT_FLAG_ROTATION_SCALE** = `2`

Particle starts with specified rotation and scale.

[EmitFlags](class_gpuparticles3d.md) **EMIT_FLAG_VELOCITY** = `4`

Particle starts with the specified velocity vector, which defines the emission direction and speed.

[EmitFlags](class_gpuparticles3d.md) **EMIT_FLAG_COLOR** = `8`

Particle starts with specified color.

[EmitFlags](class_gpuparticles3d.md) **EMIT_FLAG_CUSTOM** = `16`

Particle starts with specified `CUSTOM` data.

----

enum **TransformAlign**: [🔗](class_gpuparticles3d.md)

[TransformAlign](class_gpuparticles3d.md) **TRANSFORM_ALIGN_DISABLED** = `0`

Do not align particle transforms relative to the camera or velocity.

[TransformAlign](class_gpuparticles3d.md) **TRANSFORM_ALIGN_Z_BILLBOARD** = `1`

Align each particle's Z axis to face the camera.

[TransformAlign](class_gpuparticles3d.md) **TRANSFORM_ALIGN_Y_TO_VELOCITY** = `2`

Align each particle's Y axis to the velocity vector.

[TransformAlign](class_gpuparticles3d.md) **TRANSFORM_ALIGN_Z_BILLBOARD_Y_TO_VELOCITY** = `3`

Align each particle's Z axis to face the camera and Y axis to the velocity vector.

[TransformAlign](class_gpuparticles3d.md) **TRANSFORM_ALIGN_LOCAL_BILLBOARD** = `4`

Align each particle's Z axis to face the camera, while preserving a given axis (X or Y).

----

## Constants

**MAX_DRAW_PASSES** = `4` [🔗](class_gpuparticles3d.md)

Maximum number of draw passes supported.

----

## Property Descriptions

[int](class_int.md) **amount** = `8` [🔗](class_gpuparticles3d.md)

- |void| **set_amount**(value\: [int](class_int.md))
- [int](class_int.md) **get_amount**()

The number of particles to emit in one emission cycle. The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second. Higher values will increase GPU requirements, even if not all particles are visible at a given time or if [amount_ratio](class_gpuparticles3d.md) is decreased.

**Note:** Changing this value will cause the particle system to restart. To avoid this, change [amount_ratio](class_gpuparticles3d.md) instead.

----

[float](class_float.md) **amount_ratio** = `1.0` [🔗](class_gpuparticles3d.md)

- |void| **set_amount_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_amount_ratio**()

The ratio of particles that should actually be emitted. If set to a value lower than `1.0`, this will set the amount of emitted particles throughout the lifetime to `amount * amount_ratio`. Unlike changing [amount](class_gpuparticles3d.md), changing [amount_ratio](class_gpuparticles3d.md) while emitting does not affect already-emitted particles and doesn't cause the particle system to restart. [amount_ratio](class_gpuparticles3d.md) can be used to create effects that make the number of emitted particles vary over time.

**Note:** Reducing the [amount_ratio](class_gpuparticles3d.md) has no performance benefit, since resources need to be allocated and processed for the total [amount](class_gpuparticles3d.md) of particles regardless of the [amount_ratio](class_gpuparticles3d.md). If you don't intend to change the number of particles emitted while the particles are emitting, make sure [amount_ratio](class_gpuparticles3d.md) is set to `1` and change [amount](class_gpuparticles3d.md) to your liking instead.

----

[float](class_float.md) **collision_base_size** = `0.01` [🔗](class_gpuparticles3d.md)

- |void| **set_collision_base_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_base_size**()

The base diameter for particle collision in meters. If particles appear to sink into the ground when colliding, increase this value. If particles appear to float when colliding, decrease this value. Only effective if [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) is [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md).

**Note:** Particles always have a spherical collision shape.

----

[DrawOrder](class_gpuparticles3d.md) **draw_order** = `0` [🔗](class_gpuparticles3d.md)

- |void| **set_draw_order**(value\: [DrawOrder](class_gpuparticles3d.md))
- [DrawOrder](class_gpuparticles3d.md) **get_draw_order**()

Particle draw order.

**Note:** [DRAW_ORDER_INDEX](class_gpuparticles3d.md) is the only option that supports motion vectors for effects like TAA. It is suggested to use this draw order if the particles are opaque to fix ghosting artifacts.

----

[Mesh](class_mesh.md) **draw_pass_1** [🔗](class_gpuparticles3d.md)

- |void| **set_draw_pass_mesh**(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_draw_pass_mesh**(pass\: [int](class_int.md)) |const|

[Mesh](class_mesh.md) that is drawn for the first draw pass.

----

[Mesh](class_mesh.md) **draw_pass_2** [🔗](class_gpuparticles3d.md)

- |void| **set_draw_pass_mesh**(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_draw_pass_mesh**(pass\: [int](class_int.md)) |const|

[Mesh](class_mesh.md) that is drawn for the second draw pass.

----

[Mesh](class_mesh.md) **draw_pass_3** [🔗](class_gpuparticles3d.md)

- |void| **set_draw_pass_mesh**(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_draw_pass_mesh**(pass\: [int](class_int.md)) |const|

[Mesh](class_mesh.md) that is drawn for the third draw pass.

----

[Mesh](class_mesh.md) **draw_pass_4** [🔗](class_gpuparticles3d.md)

- |void| **set_draw_pass_mesh**(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_draw_pass_mesh**(pass\: [int](class_int.md)) |const|

[Mesh](class_mesh.md) that is drawn for the fourth draw pass.

----

[int](class_int.md) **draw_passes** = `1` [🔗](class_gpuparticles3d.md)

- |void| **set_draw_passes**(value\: [int](class_int.md))
- [int](class_int.md) **get_draw_passes**()

The number of draw passes when rendering particles.

----

[Skin](class_skin.md) **draw_skin** [🔗](class_gpuparticles3d.md)

- |void| **set_skin**(value\: [Skin](class_skin.md))
- [Skin](class_skin.md) **get_skin**()

Defines a skin to use with particle trails when [trail_enabled](class_gpuparticles3d.md) is enabled. It will apply this skin to a skinned mesh assigned as a draw pass. This should be left empty if using [RibbonTrailMesh](class_ribbontrailmesh.md) or [TubeTrailMesh](class_tubetrailmesh.md).

**Note:** Bones will be positioned in the trail in order based on the ID of the bone, no matter their position in the skeleton. Bone `0`, followed by Bone `1`, followed by Bone `2`, etc. When making a skinned mesh for this purpose, care should be taken that the bones are evenly spaced and facing away from the following bone, or the result will look incorrect. This means that if each parent bone points toward its child, that is 180 degrees off from what it should be, and could result in a trail that looks "inside-out."

----

[bool](class_bool.md) **emitting** = `true` [🔗](class_gpuparticles3d.md)

- |void| **set_emitting**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emitting**()

If `true`, particles are being emitted. [emitting](class_gpuparticles3d.md) can be used to start and stop particles from emitting. However, if [one_shot](class_gpuparticles3d.md) is `true` setting [emitting](class_gpuparticles3d.md) to `true` will not restart the emission cycle unless all active particles have finished processing. Use the [finished](class_gpuparticles3d.md) signal to be notified once all active particles finish processing.

**Note:** For [one_shot](class_gpuparticles3d.md) emitters, due to the particles being computed on the GPU, there may be a short period after receiving the [finished](class_gpuparticles3d.md) signal during which setting this to `true` will not restart the emission cycle.

**Tip:** If your [one_shot](class_gpuparticles3d.md) emitter needs to immediately restart emitting particles once [finished](class_gpuparticles3d.md) signal is received, consider calling [restart()](class_gpuparticles3d.md) instead of setting [emitting](class_gpuparticles3d.md).

----

[float](class_float.md) **explosiveness** = `0.0` [🔗](class_gpuparticles3d.md)

- |void| **set_explosiveness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_explosiveness_ratio**()

Time ratio between each emission. If `0`, particles are emitted continuously. If `1`, all particles are emitted simultaneously.

----

[int](class_int.md) **fixed_fps** = `30` [🔗](class_gpuparticles3d.md)

- |void| **set_fixed_fps**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_fps**()

The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the simulation of the particle system itself.

----

[bool](class_bool.md) **fract_delta** = `true` [🔗](class_gpuparticles3d.md)

- |void| **set_fractional_delta**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_fractional_delta**()

If `true`, results in fractional delta calculation which has a smoother particles display effect.

----

[float](class_float.md) **interp_to_end** = `0.0` [🔗](class_gpuparticles3d.md)

- |void| **set_interp_to_end**(value\: [float](class_float.md))
- [float](class_float.md) **get_interp_to_end**()

Causes all the particles in this node to interpolate towards the end of their lifetime.

**Note:** This only works when used with a [ParticleProcessMaterial](class_particleprocessmaterial.md). It needs to be manually implemented for custom process shaders.

----

[bool](class_bool.md) **interpolate** = `true` [🔗](class_gpuparticles3d.md)

- |void| **set_interpolate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_interpolate**()

Enables particle interpolation, which makes the particle movement smoother when their [fixed_fps](class_gpuparticles3d.md) is lower than the screen refresh rate.

----

[float](class_float.md) **lifetime** = `1.0` [🔗](class_gpuparticles3d.md)

- |void| **set_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime**()

The amount of time each particle will exist (in seconds). The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second.

----

[bool](class_bool.md) **local_coords** = `false` [🔗](class_gpuparticles3d.md)

- |void| **set_use_local_coordinates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_local_coordinates**()

If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the **GPUParticles3D** node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the **GPUParticles3D** node (and its parents) when it is moved or rotated.

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_gpuparticles3d.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_one_shot**()

If `true`, only the number of particles equal to [amount](class_gpuparticles3d.md) will be emitted.

----

[float](class_float.md) **preprocess** = `0.0` [🔗](class_gpuparticles3d.md)

- |void| **set_pre_process_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_process_time**()

Amount of time to preprocess the particles before animation starts. Lets you start the animation some time after particles have started emitting.

**Note:** This can be very expensive if set to a high number as it requires running the particle shader a number of times equal to the [fixed_fps](class_gpuparticles3d.md) (or 30, if [fixed_fps](class_gpuparticles3d.md) is 0) for every second. In extreme cases it can even lead to a GPU crash due to the volume of work done in a single frame.

----

[Material](class_material.md) **process_material** [🔗](class_gpuparticles3d.md)

- |void| **set_process_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_process_material**()

[Material](class_material.md) for processing particles. Can be a [ParticleProcessMaterial](class_particleprocessmaterial.md) or a [ShaderMaterial](class_shadermaterial.md).

----

[float](class_float.md) **randomness** = `0.0` [🔗](class_gpuparticles3d.md)

- |void| **set_randomness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_randomness_ratio**()

Emission randomness ratio.

----

[int](class_int.md) **seed** = `0` [🔗](class_gpuparticles3d.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

Sets the random seed used by the particle system. Only effective if [use_fixed_seed](class_gpuparticles3d.md) is `true`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_gpuparticles3d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

Speed scaling ratio. A value of `0` can be used to pause the particles.

----

[NodePath](class_nodepath.md) **sub_emitter** = `NodePath("")` [🔗](class_gpuparticles3d.md)

- |void| **set_sub_emitter**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_sub_emitter**()

Path to another **GPUParticles3D** node that will be used as a subemitter (see [ParticleProcessMaterial.sub_emitter_mode](class_particleprocessmaterial.md)). Subemitters can be used to achieve effects such as fireworks, sparks on collision, bubbles popping into water drops, and more.

**Note:** When [sub_emitter](class_gpuparticles3d.md) is set, the target **GPUParticles3D** node will no longer emit particles on its own.

----

[bool](class_bool.md) **trail_enabled** = `false` [🔗](class_gpuparticles3d.md)

- |void| **set_trail_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_trail_enabled**()

If `true`, enables particle trails using a mesh skinning system. Designed to work with [RibbonTrailMesh](class_ribbontrailmesh.md) and [TubeTrailMesh](class_tubetrailmesh.md) or with a custom skinned mesh if [draw_skin](class_gpuparticles3d.md) is set.

**Note:** [BaseMaterial3D.use_particle_trails](class_basematerial3d.md) must also be enabled on the particle mesh's material. Otherwise, setting [trail_enabled](class_gpuparticles3d.md) to `true` will have no effect.

**Note:** Unlike [GPUParticles2D](class_gpuparticles2d.md), the number of trail sections and subdivisions is set in the [RibbonTrailMesh](class_ribbontrailmesh.md) or the [TubeTrailMesh](class_tubetrailmesh.md)'s properties. If [draw_skin](class_gpuparticles3d.md) is set, the number of trail sections will be based on the number of bones in the skin.

----

[float](class_float.md) **trail_lifetime** = `0.3` [🔗](class_gpuparticles3d.md)

- |void| **set_trail_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_trail_lifetime**()

The amount of time the particle's trail should represent (in seconds). Only effective if [trail_enabled](class_gpuparticles3d.md) is `true`.

----

[TransformAlign](class_gpuparticles3d.md) **transform_align** = `0` [🔗](class_gpuparticles3d.md)

- |void| **set_transform_align**(value\: [TransformAlign](class_gpuparticles3d.md))
- [TransformAlign](class_gpuparticles3d.md) **get_transform_align**()

The alignment of particles. Use this for billboarding and aligning to velocity.

----

[ParticlesTransformAlignAxis](class_renderingserver.md) **transform_align_axis** [🔗](class_gpuparticles3d.md)

- |void| **set_transform_align_axis**(value\: [ParticlesTransformAlignAxis](class_renderingserver.md))
- [ParticlesTransformAlignAxis](class_renderingserver.md) **get_transform_align_axis**()

When using transform align local billboard, which axis to use for the billboarding. Supports only X or Y.

----

[ParticlesTransformAlignCustomSrc](class_renderingserver.md) **transform_align_channel_filter** [🔗](class_gpuparticles3d.md)

- |void| **set_transform_align_channel_filter**(value\: [ParticlesTransformAlignCustomSrc](class_renderingserver.md))
- [ParticlesTransformAlignCustomSrc](class_renderingserver.md) **get_transform_align_channel_filter**()

In the case of billboarded particles, which custom channel to read from to calculate their angle.

----

[bool](class_bool.md) **use_fixed_seed** = `false` [🔗](class_gpuparticles3d.md)

- |void| **set_use_fixed_seed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_fixed_seed**()

If `true`, particles will use the same seed for every simulation using the seed defined in [seed](class_gpuparticles3d.md). This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.

----

[AABB](class_aabb.md) **visibility_aabb** = `AABB(-4, -4, -4, 8, 8, 8)` [🔗](class_gpuparticles3d.md)

- |void| **set_visibility_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_visibility_aabb**()

The [AABB](class_aabb.md) that determines the node's region which needs to be visible on screen for the particle system to be active. [GeometryInstance3D.extra_cull_margin](class_geometryinstance3d.md) is added on each of the AABB's axes. Particle collisions and attraction will only occur within this area.

Grow the box if particles suddenly appear/disappear when the node enters/exits the screen. The [AABB](class_aabb.md) can be grown via code or with the **Particles → Generate AABB** editor tool.

**Note:** [visibility_aabb](class_gpuparticles3d.md) is overridden by [GeometryInstance3D.custom_aabb](class_geometryinstance3d.md) if that property is set to a non-default value.

----

## Method Descriptions

[AABB](class_aabb.md) **capture_aabb**() |const| [🔗](class_gpuparticles3d.md)

Returns the axis-aligned bounding box that contains all the particles that are active in the current frame.

----

|void| **convert_from_particles**(particles\: [Node](class_node.md)) [🔗](class_gpuparticles3d.md)

Sets this node's properties to match a given [CPUParticles3D](class_cpuparticles3d.md) node.

----

|void| **emit_particle**(xform\: [Transform3D](class_transform3d.md), velocity\: [Vector3](class_vector3.md), color\: [Color](class_color.md), custom\: [Color](class_color.md), flags\: [int](class_int.md)) [🔗](class_gpuparticles3d.md)

Emits a single particle. Whether `xform`, `velocity`, `color` and `custom` are applied depends on the value of `flags`. See [EmitFlags](class_gpuparticles3d.md).

The default ParticleProcessMaterial needs to have [ParticleProcessMaterial.particle_flag_preserve_color](class_particleprocessmaterial.md) set to `true` to correctly use the color given from this function.

Additionally, it will use the contents of `custom` as `(rotation, lifetime, animation, lifetime randomness)`.

**Note:** [emit_particle()](class_gpuparticles3d.md) is only supported on the Forward+ and Mobile rendering methods, not Compatibility.

----

[Mesh](class_mesh.md) **get_draw_pass_mesh**(pass\: [int](class_int.md)) |const| [🔗](class_gpuparticles3d.md)

Returns the [Mesh](class_mesh.md) that is drawn at index `pass`.

----

|void| **request_particles_process**(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) [🔗](class_gpuparticles3d.md)

Requests the particles to process for extra process time during a single frame.

`process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with [speed_scale](class_gpuparticles3d.md) set to `0.0`, this is useful to be able to seek a particle system timeline.

----

|void| **restart**(keep_seed\: [bool](class_bool.md) = false) [🔗](class_gpuparticles3d.md)

Restarts the particle emission cycle, clearing existing particles. To avoid particles vanishing from the viewport, wait for the [finished](class_gpuparticles3d.md) signal before calling.

**Note:** The [finished](class_gpuparticles3d.md) signal is only emitted by [one_shot](class_gpuparticles3d.md) emitters.

If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.

----

|void| **set_draw_pass_mesh**(pass\: [int](class_int.md), mesh\: [Mesh](class_mesh.md)) [🔗](class_gpuparticles3d.md)

Sets the [Mesh](class_mesh.md) that is drawn at index `pass`.
