---
title: "GPUParticles2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gpuparticles2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gpuparticles2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gpuparticles2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc1d00db8a30f6b8c1d9d6d6810c5839f0254c1f6761485bd184cc8523341136
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GPUParticles2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 2D particle emitter.

## Description

2D particle node used to create a variety of particle systems and effects. **GPUParticles2D** features an emitter that generates some number of particles at a given rate.

Use the [process_material](class_gpuparticles2d.md) property to add a [ParticleProcessMaterial](class_particleprocessmaterial.md) to configure particle appearance and behavior. Alternatively, you can add a [ShaderMaterial](class_shadermaterial.md) which will be applied to all particles.

2D particles can optionally collide with [LightOccluder2D](class_lightoccluder2d.md), but they don't collide with [PhysicsBody2D](class_physicsbody2d.md) nodes.

## Tutorials

- [Particle systems (2D)](../tutorials/2d/particle_systems_2d.md)

- [2D Particles Demo](https://store.godotengine.org/asset/godot-foundation/particles-2d-demo/)

- [2D Dodge The Creeps Demo (uses GPUParticles2D for the trail behind the player)](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [int](class_int.md) | [amount](class_gpuparticles2d.md) | `8` |
| --- | --- | --- |
| [float](class_float.md) | [amount_ratio](class_gpuparticles2d.md) | `1.0` |
| [float](class_float.md) | [collision_base_size](class_gpuparticles2d.md) | `1.0` |
| [DrawOrder](class_gpuparticles2d.md) | [draw_order](class_gpuparticles2d.md) | `1` |
| [bool](class_bool.md) | [emitting](class_gpuparticles2d.md) | `true` |
| [float](class_float.md) | [explosiveness](class_gpuparticles2d.md) | `0.0` |
| [int](class_int.md) | [fixed_fps](class_gpuparticles2d.md) | `30` |
| [bool](class_bool.md) | [fract_delta](class_gpuparticles2d.md) | `true` |
| [float](class_float.md) | [interp_to_end](class_gpuparticles2d.md) | `0.0` |
| [bool](class_bool.md) | [interpolate](class_gpuparticles2d.md) | `true` |
| [float](class_float.md) | [lifetime](class_gpuparticles2d.md) | `1.0` |
| [bool](class_bool.md) | [local_coords](class_gpuparticles2d.md) | `false` |
| [bool](class_bool.md) | [one_shot](class_gpuparticles2d.md) | `false` |
| [float](class_float.md) | [preprocess](class_gpuparticles2d.md) | `0.0` |
| [Material](class_material.md) | [process_material](class_gpuparticles2d.md) |  |
| [float](class_float.md) | [randomness](class_gpuparticles2d.md) | `0.0` |
| [int](class_int.md) | [seed](class_gpuparticles2d.md) | `0` |
| [float](class_float.md) | [speed_scale](class_gpuparticles2d.md) | `1.0` |
| [NodePath](class_nodepath.md) | [sub_emitter](class_gpuparticles2d.md) | `NodePath("")` |
| [Texture2D](class_texture2d.md) | [texture](class_gpuparticles2d.md) |  |
| [bool](class_bool.md) | [trail_enabled](class_gpuparticles2d.md) | `false` |
| [float](class_float.md) | [trail_lifetime](class_gpuparticles2d.md) | `0.3` |
| [int](class_int.md) | [trail_section_subdivisions](class_gpuparticles2d.md) | `4` |
| [int](class_int.md) | [trail_sections](class_gpuparticles2d.md) | `8` |
| [bool](class_bool.md) | [use_fixed_seed](class_gpuparticles2d.md) | `false` |
| [Rect2](class_rect2.md) | [visibility_rect](class_gpuparticles2d.md) | `Rect2(-100, -100, 200, 200)` |

## Methods

| [Rect2](class_rect2.md) | [capture_rect](class_gpuparticles2d.md)() \|const\| |
| --- | --- |
| \|void\| | [convert_from_particles](class_gpuparticles2d.md)(particles\: [Node](class_node.md)) |
| \|void\| | [emit_particle](class_gpuparticles2d.md)(xform\: [Transform2D](class_transform2d.md), velocity\: [Vector2](class_vector2.md), color\: [Color](class_color.md), custom\: [Color](class_color.md), flags\: [int](class_int.md)) |
| \|void\| | [request_particles_process](class_gpuparticles2d.md)(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0) |
| \|void\| | [restart](class_gpuparticles2d.md)(keep_seed\: [bool](class_bool.md) = false) |

----

## Signals

**finished**() [🔗](class_gpuparticles2d.md)

Emitted when all active particles have finished processing. To immediately restart the emission cycle, call [restart()](class_gpuparticles2d.md).

This signal is never emitted when [one_shot](class_gpuparticles2d.md) is disabled, as particles will be emitted and processed continuously.

**Note:** For [one_shot](class_gpuparticles2d.md) emitters, due to the particles being computed on the GPU, there may be a short period after receiving the signal during which setting [emitting](class_gpuparticles2d.md) to `true` will not restart the emission cycle. This delay is avoided by instead calling [restart()](class_gpuparticles2d.md).

----

## Enumerations

enum **DrawOrder**: [🔗](class_gpuparticles2d.md)

[DrawOrder](class_gpuparticles2d.md) **DRAW_ORDER_INDEX** = `0`

Particles are drawn in the order emitted.

[DrawOrder](class_gpuparticles2d.md) **DRAW_ORDER_LIFETIME** = `1`

Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.

[DrawOrder](class_gpuparticles2d.md) **DRAW_ORDER_REVERSE_LIFETIME** = `2`

Particles are drawn in reverse order of remaining lifetime. In other words, the particle with the lowest lifetime is drawn at the front.

----

enum **EmitFlags**: [🔗](class_gpuparticles2d.md)

[EmitFlags](class_gpuparticles2d.md) **EMIT_FLAG_POSITION** = `1`

Particle starts at the specified position.

[EmitFlags](class_gpuparticles2d.md) **EMIT_FLAG_ROTATION_SCALE** = `2`

Particle starts with specified rotation and scale.

[EmitFlags](class_gpuparticles2d.md) **EMIT_FLAG_VELOCITY** = `4`

Particle starts with the specified velocity vector, which defines the emission direction and speed.

[EmitFlags](class_gpuparticles2d.md) **EMIT_FLAG_COLOR** = `8`

Particle starts with specified color.

[EmitFlags](class_gpuparticles2d.md) **EMIT_FLAG_CUSTOM** = `16`

Particle starts with specified `CUSTOM` data.

----

## Property Descriptions

[int](class_int.md) **amount** = `8` [🔗](class_gpuparticles2d.md)

- |void| **set_amount**(value\: [int](class_int.md))
- [int](class_int.md) **get_amount**()

The number of particles to emit in one emission cycle. The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second. Higher values will increase GPU requirements, even if not all particles are visible at a given time or if [amount_ratio](class_gpuparticles2d.md) is decreased.

**Note:** Changing this value will cause the particle system to restart. To avoid this, change [amount_ratio](class_gpuparticles2d.md) instead.

----

[float](class_float.md) **amount_ratio** = `1.0` [🔗](class_gpuparticles2d.md)

- |void| **set_amount_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_amount_ratio**()

The ratio of particles that should actually be emitted. If set to a value lower than `1.0`, this will set the amount of emitted particles throughout the lifetime to `amount * amount_ratio`. Unlike changing [amount](class_gpuparticles2d.md), changing [amount_ratio](class_gpuparticles2d.md) while emitting does not affect already-emitted particles and doesn't cause the particle system to restart. [amount_ratio](class_gpuparticles2d.md) can be used to create effects that make the number of emitted particles vary over time.

**Note:** Reducing the [amount_ratio](class_gpuparticles2d.md) has no performance benefit, since resources need to be allocated and processed for the total [amount](class_gpuparticles2d.md) of particles regardless of the [amount_ratio](class_gpuparticles2d.md). If you don't intend to change the number of particles emitted while the particles are emitting, make sure [amount_ratio](class_gpuparticles2d.md) is set to `1` and change [amount](class_gpuparticles2d.md) to your liking instead.

----

[float](class_float.md) **collision_base_size** = `1.0` [🔗](class_gpuparticles2d.md)

- |void| **set_collision_base_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_base_size**()

Multiplier for particle's collision radius. `1.0` corresponds to the size of the sprite. If particles appear to sink into the ground when colliding, increase this value. If particles appear to float when colliding, decrease this value. Only effective if [ParticleProcessMaterial.collision_mode](class_particleprocessmaterial.md) is [ParticleProcessMaterial.COLLISION_RIGID](class_particleprocessmaterial.md) or [ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md).

**Note:** Particles always have a spherical collision shape.

----

[DrawOrder](class_gpuparticles2d.md) **draw_order** = `1` [🔗](class_gpuparticles2d.md)

- |void| **set_draw_order**(value\: [DrawOrder](class_gpuparticles2d.md))
- [DrawOrder](class_gpuparticles2d.md) **get_draw_order**()

Particle draw order.

----

[bool](class_bool.md) **emitting** = `true` [🔗](class_gpuparticles2d.md)

- |void| **set_emitting**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emitting**()

If `true`, particles are being emitted. [emitting](class_gpuparticles2d.md) can be used to start and stop particles from emitting. However, if [one_shot](class_gpuparticles2d.md) is `true` setting [emitting](class_gpuparticles2d.md) to `true` will not restart the emission cycle unless all active particles have finished processing. Use the [finished](class_gpuparticles2d.md) signal to be notified once all active particles finish processing.

**Note:** For [one_shot](class_gpuparticles2d.md) emitters, due to the particles being computed on the GPU, there may be a short period after receiving the [finished](class_gpuparticles2d.md) signal during which setting this to `true` will not restart the emission cycle.

**Tip:** If your [one_shot](class_gpuparticles2d.md) emitter needs to immediately restart emitting particles once [finished](class_gpuparticles2d.md) signal is received, consider calling [restart()](class_gpuparticles2d.md) instead of setting [emitting](class_gpuparticles2d.md).

----

[float](class_float.md) **explosiveness** = `0.0` [🔗](class_gpuparticles2d.md)

- |void| **set_explosiveness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_explosiveness_ratio**()

How rapidly particles in an emission cycle are emitted. If greater than `0`, there will be a gap in emissions before the next cycle begins.

----

[int](class_int.md) **fixed_fps** = `30` [🔗](class_gpuparticles2d.md)

- |void| **set_fixed_fps**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_fps**()

The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the simulation of the particle system itself.

----

[bool](class_bool.md) **fract_delta** = `true` [🔗](class_gpuparticles2d.md)

- |void| **set_fractional_delta**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_fractional_delta**()

If `true`, results in fractional delta calculation which has a smoother particles display effect.

----

[float](class_float.md) **interp_to_end** = `0.0` [🔗](class_gpuparticles2d.md)

- |void| **set_interp_to_end**(value\: [float](class_float.md))
- [float](class_float.md) **get_interp_to_end**()

Causes all the particles in this node to interpolate towards the end of their lifetime.

**Note:** This only works when used with a [ParticleProcessMaterial](class_particleprocessmaterial.md). It needs to be manually implemented for custom process shaders.

----

[bool](class_bool.md) **interpolate** = `true` [🔗](class_gpuparticles2d.md)

- |void| **set_interpolate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_interpolate**()

Enables particle interpolation, which makes the particle movement smoother when their [fixed_fps](class_gpuparticles2d.md) is lower than the screen refresh rate.

----

[float](class_float.md) **lifetime** = `1.0` [🔗](class_gpuparticles2d.md)

- |void| **set_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime**()

The amount of time each particle will exist (in seconds). The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second.

----

[bool](class_bool.md) **local_coords** = `false` [🔗](class_gpuparticles2d.md)

- |void| **set_use_local_coordinates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_local_coordinates**()

If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the **GPUParticles2D** node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the **GPUParticles2D** node (and its parents) when it is moved or rotated.

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_gpuparticles2d.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_one_shot**()

If `true`, only one emission cycle occurs. If set `true` during a cycle, emission will stop at the cycle's end.

----

[float](class_float.md) **preprocess** = `0.0` [🔗](class_gpuparticles2d.md)

- |void| **set_pre_process_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_process_time**()

Particle system starts as if it had already run for this many seconds.

**Note:** This can be very expensive if set to a high number as it requires running the particle shader a number of times equal to the [fixed_fps](class_gpuparticles2d.md) (or 30, if [fixed_fps](class_gpuparticles2d.md) is 0) for every second. In extreme cases it can even lead to a GPU crash due to the volume of work done in a single frame.

----

[Material](class_material.md) **process_material** [🔗](class_gpuparticles2d.md)

- |void| **set_process_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_process_material**()

[Material](class_material.md) for processing particles. Can be a [ParticleProcessMaterial](class_particleprocessmaterial.md) or a [ShaderMaterial](class_shadermaterial.md).

----

[float](class_float.md) **randomness** = `0.0` [🔗](class_gpuparticles2d.md)

- |void| **set_randomness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_randomness_ratio**()

Emission lifetime randomness ratio.

----

[int](class_int.md) **seed** = `0` [🔗](class_gpuparticles2d.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

Sets the random seed used by the particle system. Only effective if [use_fixed_seed](class_gpuparticles2d.md) is `true`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_gpuparticles2d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

Particle system's running speed scaling ratio. A value of `0` can be used to pause the particles.

----

[NodePath](class_nodepath.md) **sub_emitter** = `NodePath("")` [🔗](class_gpuparticles2d.md)

- |void| **set_sub_emitter**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_sub_emitter**()

Path to another **GPUParticles2D** node that will be used as a subemitter (see [ParticleProcessMaterial.sub_emitter_mode](class_particleprocessmaterial.md)). Subemitters can be used to achieve effects such as fireworks, sparks on collision, bubbles popping into water drops, and more.

**Note:** When [sub_emitter](class_gpuparticles2d.md) is set, the target **GPUParticles2D** node will no longer emit particles on its own.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_gpuparticles2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

Particle texture. If `null`, particles will be squares with a size of 1×1 pixels.

**Note:** To use a flipbook texture, assign a new [CanvasItemMaterial](class_canvasitemmaterial.md) to the **GPUParticles2D**'s [CanvasItem.material](class_canvasitem.md) property, then enable [CanvasItemMaterial.particles_animation](class_canvasitemmaterial.md) and set [CanvasItemMaterial.particles_anim_h_frames](class_canvasitemmaterial.md), [CanvasItemMaterial.particles_anim_v_frames](class_canvasitemmaterial.md), and [CanvasItemMaterial.particles_anim_loop](class_canvasitemmaterial.md) to match the flipbook texture.

----

[bool](class_bool.md) **trail_enabled** = `false` [🔗](class_gpuparticles2d.md)

- |void| **set_trail_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_trail_enabled**()

If `true`, enables particle trails using a mesh skinning system.

**Note:** Unlike [GPUParticles3D](class_gpuparticles3d.md), the number of trail sections and subdivisions is set with the [trail_sections](class_gpuparticles2d.md) and [trail_section_subdivisions](class_gpuparticles2d.md) properties.

----

[float](class_float.md) **trail_lifetime** = `0.3` [🔗](class_gpuparticles2d.md)

- |void| **set_trail_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_trail_lifetime**()

The amount of time the particle's trail should represent (in seconds). Only effective if [trail_enabled](class_gpuparticles2d.md) is `true`.

----

[int](class_int.md) **trail_section_subdivisions** = `4` [🔗](class_gpuparticles2d.md)

- |void| **set_trail_section_subdivisions**(value\: [int](class_int.md))
- [int](class_int.md) **get_trail_section_subdivisions**()

The number of subdivisions to use for the particle trail rendering. Higher values can result in smoother trail curves, at the cost of performance due to increased mesh complexity. See also [trail_sections](class_gpuparticles2d.md). Only effective if [trail_enabled](class_gpuparticles2d.md) is `true`.

----

[int](class_int.md) **trail_sections** = `8` [🔗](class_gpuparticles2d.md)

- |void| **set_trail_sections**(value\: [int](class_int.md))
- [int](class_int.md) **get_trail_sections**()

The number of sections to use for the particle trail rendering. Higher values can result in smoother trail curves, at the cost of performance due to increased mesh complexity. See also [trail_section_subdivisions](class_gpuparticles2d.md). Only effective if [trail_enabled](class_gpuparticles2d.md) is `true`.

----

[bool](class_bool.md) **use_fixed_seed** = `false` [🔗](class_gpuparticles2d.md)

- |void| **set_use_fixed_seed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_fixed_seed**()

If `true`, particles will use the same seed for every simulation using the seed defined in [seed](class_gpuparticles2d.md). This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.

----

[Rect2](class_rect2.md) **visibility_rect** = `Rect2(-100, -100, 200, 200)` [🔗](class_gpuparticles2d.md)

- |void| **set_visibility_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_visibility_rect**()

The [Rect2](class_rect2.md) that determines the node's region which needs to be visible on screen for the particle system to be active.

Grow the rect if particles suddenly appear/disappear when the node enters/exits the screen. The [Rect2](class_rect2.md) can be grown via code or with the **Particles → Generate Visibility Rect** editor tool.

----

## Method Descriptions

[Rect2](class_rect2.md) **capture_rect**() |const| [🔗](class_gpuparticles2d.md)

Returns a rectangle containing the positions of all existing particles.

**Note:** When using threaded rendering this method synchronizes the rendering thread. Calling it often may have a negative impact on performance.

----

|void| **convert_from_particles**(particles\: [Node](class_node.md)) [🔗](class_gpuparticles2d.md)

Sets this node's properties to match a given [CPUParticles2D](class_cpuparticles2d.md) node.

----

|void| **emit_particle**(xform\: [Transform2D](class_transform2d.md), velocity\: [Vector2](class_vector2.md), color\: [Color](class_color.md), custom\: [Color](class_color.md), flags\: [int](class_int.md)) [🔗](class_gpuparticles2d.md)

Emits a single particle. Whether `xform`, `velocity`, `color` and `custom` are applied depends on the value of `flags`. See [EmitFlags](class_gpuparticles2d.md).

The default ParticleProcessMaterial needs to have [ParticleProcessMaterial.particle_flag_preserve_color](class_particleprocessmaterial.md) set to `true` to correctly use the color given from this function.

Additionally, it will use the contents of `custom` as `(rotation, lifetime, animation, lifetime randomness)`.

**Note:** [emit_particle()](class_gpuparticles2d.md) is only supported on the Forward+ and Mobile rendering methods, not Compatibility.

----

|void| **request_particles_process**(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0) [🔗](class_gpuparticles2d.md)

Requests the particles to process for extra process time during a single frame.

`process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with [speed_scale](class_gpuparticles2d.md) set to `0.0`, this is useful to be able to seek a particle system timeline.

----

|void| **restart**(keep_seed\: [bool](class_bool.md) = false) [🔗](class_gpuparticles2d.md)

Restarts the particle emission cycle, clearing existing particles. To avoid particles vanishing from the viewport, wait for the [finished](class_gpuparticles2d.md) signal before calling.

**Note:** The [finished](class_gpuparticles2d.md) signal is only emitted by [one_shot](class_gpuparticles2d.md) emitters.

If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.
