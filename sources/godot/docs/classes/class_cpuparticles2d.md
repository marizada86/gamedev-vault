---
title: "CPUParticles2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cpuparticles2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cpuparticles2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cpuparticles2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa9da23d62dbffc8a0ea0ebf504023c5277f4c28d6e900e366a0866878df1464
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CPUParticles2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CPU-based 2D particle emitter.

## Description

CPU-based 2D particle node used to create a variety of particle systems and effects.

See also [GPUParticles2D](class_gpuparticles2d.md), which provides the same functionality with hardware acceleration, but may not run on older devices.

## Tutorials

- [Particle systems (2D)](../tutorials/2d/particle_systems_2d.md)

## Properties

| [int](class_int.md) | [amount](class_cpuparticles2d.md) | `8` |
| --- | --- | --- |
| [Curve](class_curve.md) | [angle_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [angle_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [angle_min](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [angular_velocity_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [angular_velocity_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [angular_velocity_min](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [anim_offset_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [anim_offset_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [anim_offset_min](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [anim_speed_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [anim_speed_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [anim_speed_min](class_cpuparticles2d.md) | `0.0` |
| [Color](class_color.md) | [color](class_cpuparticles2d.md) | `Color(1, 1, 1, 1)` |
| [Gradient](class_gradient.md) | [color_initial_ramp](class_cpuparticles2d.md) |  |
| [Gradient](class_gradient.md) | [color_ramp](class_cpuparticles2d.md) |  |
| [Curve](class_curve.md) | [damping_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [damping_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [damping_min](class_cpuparticles2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [direction](class_cpuparticles2d.md) | `Vector2(1, 0)` |
| [DrawOrder](class_cpuparticles2d.md) | [draw_order](class_cpuparticles2d.md) | `0` |
| [PackedColorArray](class_packedcolorarray.md) | [emission_colors](class_cpuparticles2d.md) |  |
| [PackedVector2Array](class_packedvector2array.md) | [emission_normals](class_cpuparticles2d.md) |  |
| [PackedVector2Array](class_packedvector2array.md) | [emission_points](class_cpuparticles2d.md) |  |
| [Vector2](class_vector2.md) | [emission_rect_extents](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [emission_ring_inner_radius](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [emission_ring_radius](class_cpuparticles2d.md) |  |
| [EmissionShape](class_cpuparticles2d.md) | [emission_shape](class_cpuparticles2d.md) | `0` |
| [float](class_float.md) | [emission_sphere_radius](class_cpuparticles2d.md) |  |
| [bool](class_bool.md) | [emitting](class_cpuparticles2d.md) | `true` |
| [float](class_float.md) | [explosiveness](class_cpuparticles2d.md) | `0.0` |
| [int](class_int.md) | [fixed_fps](class_cpuparticles2d.md) | `0` |
| [bool](class_bool.md) | [fract_delta](class_cpuparticles2d.md) | `true` |
| [Vector2](class_vector2.md) | [gravity](class_cpuparticles2d.md) | `Vector2(0, 980)` |
| [Curve](class_curve.md) | [hue_variation_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [hue_variation_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [hue_variation_min](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_min](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [lifetime](class_cpuparticles2d.md) | `1.0` |
| [float](class_float.md) | [lifetime_randomness](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [linear_accel_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [linear_accel_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [linear_accel_min](class_cpuparticles2d.md) | `0.0` |
| [bool](class_bool.md) | [local_coords](class_cpuparticles2d.md) | `false` |
| [bool](class_bool.md) | [one_shot](class_cpuparticles2d.md) | `false` |
| [Curve](class_curve.md) | [orbit_velocity_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [orbit_velocity_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [orbit_velocity_min](class_cpuparticles2d.md) | `0.0` |
| [bool](class_bool.md) | [particle_flag_align_y](class_cpuparticles2d.md) | `false` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [float](class_float.md) | [preprocess](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [radial_accel_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [radial_accel_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [radial_accel_min](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [randomness](class_cpuparticles2d.md) | `0.0` |
| [Curve](class_curve.md) | [scale_amount_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [scale_amount_max](class_cpuparticles2d.md) | `1.0` |
| [float](class_float.md) | [scale_amount_min](class_cpuparticles2d.md) | `1.0` |
| [Curve](class_curve.md) | [scale_curve_x](class_cpuparticles2d.md) |  |
| [Curve](class_curve.md) | [scale_curve_y](class_cpuparticles2d.md) |  |
| [int](class_int.md) | [seed](class_cpuparticles2d.md) | `0` |
| [float](class_float.md) | [speed_scale](class_cpuparticles2d.md) | `1.0` |
| [bool](class_bool.md) | [split_scale](class_cpuparticles2d.md) | `false` |
| [float](class_float.md) | [spread](class_cpuparticles2d.md) | `45.0` |
| [Curve](class_curve.md) | [tangential_accel_curve](class_cpuparticles2d.md) |  |
| [float](class_float.md) | [tangential_accel_max](class_cpuparticles2d.md) | `0.0` |
| [float](class_float.md) | [tangential_accel_min](class_cpuparticles2d.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [texture](class_cpuparticles2d.md) |  |
| [bool](class_bool.md) | [use_fixed_seed](class_cpuparticles2d.md) | `false` |

## Methods

| \|void\| | [convert_from_particles](class_cpuparticles2d.md)(particles\: [Node](class_node.md)) |
| --- | --- |
| [Curve](class_curve.md) | [get_param_curve](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md)) \|const\| |
| [float](class_float.md) | [get_param_max](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md)) \|const\| |
| [float](class_float.md) | [get_param_min](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md)) \|const\| |
| [bool](class_bool.md) | [get_particle_flag](class_cpuparticles2d.md)(particle_flag\: [ParticleFlags](class_cpuparticles2d.md)) \|const\| |
| \|void\| | [request_particles_process](class_cpuparticles2d.md)(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) |
| \|void\| | [restart](class_cpuparticles2d.md)(keep_seed\: [bool](class_bool.md) = false) |
| \|void\| | [set_param_curve](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_param_max](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_min](class_cpuparticles2d.md)(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md)) |
| \|void\| | [set_particle_flag](class_cpuparticles2d.md)(particle_flag\: [ParticleFlags](class_cpuparticles2d.md), enable\: [bool](class_bool.md)) |

----

## Signals

**finished**() [🔗](class_cpuparticles2d.md)

Emitted when all active particles have finished processing. When [one_shot](class_cpuparticles2d.md) is disabled, particles will process continuously, so this is never emitted.

----

## Enumerations

enum **DrawOrder**: [🔗](class_cpuparticles2d.md)

[DrawOrder](class_cpuparticles2d.md) **DRAW_ORDER_INDEX** = `0`

Particles are drawn in the order emitted.

[DrawOrder](class_cpuparticles2d.md) **DRAW_ORDER_LIFETIME** = `1`

Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.

----

enum **Parameter**: [🔗](class_cpuparticles2d.md)

[Parameter](class_cpuparticles2d.md) **PARAM_INITIAL_LINEAR_VELOCITY** = `0`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set initial velocity properties.

[Parameter](class_cpuparticles2d.md) **PARAM_ANGULAR_VELOCITY** = `1`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set angular velocity properties.

[Parameter](class_cpuparticles2d.md) **PARAM_ORBIT_VELOCITY** = `2`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set orbital velocity properties.

[Parameter](class_cpuparticles2d.md) **PARAM_LINEAR_ACCEL** = `3`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set linear acceleration properties.

[Parameter](class_cpuparticles2d.md) **PARAM_RADIAL_ACCEL** = `4`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set radial acceleration properties.

[Parameter](class_cpuparticles2d.md) **PARAM_TANGENTIAL_ACCEL** = `5`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set tangential acceleration properties.

[Parameter](class_cpuparticles2d.md) **PARAM_DAMPING** = `6`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set damping properties.

[Parameter](class_cpuparticles2d.md) **PARAM_ANGLE** = `7`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set angle properties.

[Parameter](class_cpuparticles2d.md) **PARAM_SCALE** = `8`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set scale properties.

[Parameter](class_cpuparticles2d.md) **PARAM_HUE_VARIATION** = `9`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set hue variation properties.

[Parameter](class_cpuparticles2d.md) **PARAM_ANIM_SPEED** = `10`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set animation speed properties.

[Parameter](class_cpuparticles2d.md) **PARAM_ANIM_OFFSET** = `11`

Use with [set_param_min()](class_cpuparticles2d.md), [set_param_max()](class_cpuparticles2d.md), and [set_param_curve()](class_cpuparticles2d.md) to set animation offset properties.

[Parameter](class_cpuparticles2d.md) **PARAM_MAX** = `12`

Represents the size of the [Parameter](class_cpuparticles2d.md) enum.

----

enum **ParticleFlags**: [🔗](class_cpuparticles2d.md)

[ParticleFlags](class_cpuparticles2d.md) **PARTICLE_FLAG_ALIGN_Y_TO_VELOCITY** = `0`

Use with [set_particle_flag()](class_cpuparticles2d.md) to set [particle_flag_align_y](class_cpuparticles2d.md).

[ParticleFlags](class_cpuparticles2d.md) **PARTICLE_FLAG_ROTATE_Y** = `1`

Present for consistency with 3D particle nodes, not used in 2D.

[ParticleFlags](class_cpuparticles2d.md) **PARTICLE_FLAG_DISABLE_Z** = `2`

Present for consistency with 3D particle nodes, not used in 2D.

[ParticleFlags](class_cpuparticles2d.md) **PARTICLE_FLAG_MAX** = `3`

Represents the size of the [ParticleFlags](class_cpuparticles2d.md) enum.

----

enum **EmissionShape**: [🔗](class_cpuparticles2d.md)

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_POINT** = `0`

All particles will be emitted from a single point.

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_SPHERE** = `1`

Particles will be emitted in the volume of a sphere flattened to two dimensions.

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_SPHERE_SURFACE** = `2`

Particles will be emitted on the surface of a sphere flattened to two dimensions.

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_RECTANGLE** = `3`

Particles will be emitted in the area of a rectangle.

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_POINTS** = `4`

Particles will be emitted at a position chosen randomly among [emission_points](class_cpuparticles2d.md). Particle color will be modulated by [emission_colors](class_cpuparticles2d.md).

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_DIRECTED_POINTS** = `5`

Particles will be emitted at a position chosen randomly among [emission_points](class_cpuparticles2d.md). Particle velocity and rotation will be set based on [emission_normals](class_cpuparticles2d.md). Particle color will be modulated by [emission_colors](class_cpuparticles2d.md).

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_RING** = `6`

Particles will be emitted in the area of a ring parameterized by its outer and inner radius.

[EmissionShape](class_cpuparticles2d.md) **EMISSION_SHAPE_MAX** = `7`

Represents the size of the [EmissionShape](class_cpuparticles2d.md) enum.

----

## Property Descriptions

[int](class_int.md) **amount** = `8` [🔗](class_cpuparticles2d.md)

- |void| **set_amount**(value\: [int](class_int.md))
- [int](class_int.md) **get_amount**()

Number of particles emitted in one emission cycle.

----

[Curve](class_curve.md) **angle_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's rotation will be animated along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **angle_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum initial rotation applied to each particle, in degrees.

----

[float](class_float.md) **angle_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [angle_max](class_cpuparticles2d.md).

----

[Curve](class_curve.md) **angular_velocity_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's angular velocity will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **angular_velocity_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum initial angular velocity (rotation speed) applied to each particle in *degrees* per second.

----

[float](class_float.md) **angular_velocity_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [angular_velocity_max](class_cpuparticles2d.md).

----

[Curve](class_curve.md) **anim_offset_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's animation offset will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **anim_offset_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum animation offset that corresponds to frame index in the texture. `0` is the first frame, `1` is the last one. See [CanvasItemMaterial.particles_animation](class_canvasitemmaterial.md).

----

[float](class_float.md) **anim_offset_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [anim_offset_max](class_cpuparticles2d.md).

----

[Curve](class_curve.md) **anim_speed_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's animation speed will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **anim_speed_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum particle animation speed. Animation speed of `1` means that the particles will make full `0` to `1` offset cycle during lifetime, `2` means `2` cycles etc.

With animation speed greater than `1`, remember to enable [CanvasItemMaterial.particles_anim_loop](class_canvasitemmaterial.md) property if you want the animation to repeat.

----

[float](class_float.md) **anim_speed_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [anim_speed_max](class_cpuparticles2d.md).

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_cpuparticles2d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

Each particle's initial color. If [texture](class_cpuparticles2d.md) is defined, it will be multiplied by this color.

----

[Gradient](class_gradient.md) **color_initial_ramp** [🔗](class_cpuparticles2d.md)

- |void| **set_color_initial_ramp**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_color_initial_ramp**()

Each particle's initial color will vary along this [Gradient](class_gradient.md) (multiplied with [color](class_cpuparticles2d.md)).

----

[Gradient](class_gradient.md) **color_ramp** [🔗](class_cpuparticles2d.md)

- |void| **set_color_ramp**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_color_ramp**()

Each particle's color will vary along this [Gradient](class_gradient.md) over its lifetime (multiplied with [color](class_cpuparticles2d.md)).

----

[Curve](class_curve.md) **damping_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Damping will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **damping_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

The maximum rate at which particles lose velocity. For example value of `100` means that the particle will go from `100` velocity to `0` in `1` second.

----

[float](class_float.md) **damping_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [damping_max](class_cpuparticles2d.md).

----

[Vector2](class_vector2.md) **direction** = `Vector2(1, 0)` [🔗](class_cpuparticles2d.md)

- |void| **set_direction**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_direction**()

Unit vector specifying the particles' emission direction.

----

[DrawOrder](class_cpuparticles2d.md) **draw_order** = `0` [🔗](class_cpuparticles2d.md)

- |void| **set_draw_order**(value\: [DrawOrder](class_cpuparticles2d.md))
- [DrawOrder](class_cpuparticles2d.md) **get_draw_order**()

Particle draw order.

----

[PackedColorArray](class_packedcolorarray.md) **emission_colors** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_emission_colors**()

Sets the [Color](class_color.md)s to modulate particles by when using [EMISSION_SHAPE_POINTS](class_cpuparticles2d.md) or [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles2d.md).

----

[PackedVector2Array](class_packedvector2array.md) **emission_normals** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_normals**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_emission_normals**()

Sets the direction the particles will be emitted in when using [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles2d.md).

----

[PackedVector2Array](class_packedvector2array.md) **emission_points** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_points**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_emission_points**()

Sets the initial positions to spawn particles when using [EMISSION_SHAPE_POINTS](class_cpuparticles2d.md) or [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles2d.md).

----

[Vector2](class_vector2.md) **emission_rect_extents** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_rect_extents**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_emission_rect_extents**()

The rectangle's extents if [emission_shape](class_cpuparticles2d.md) is set to [EMISSION_SHAPE_RECTANGLE](class_cpuparticles2d.md).

----

[float](class_float.md) **emission_ring_inner_radius** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_ring_inner_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_inner_radius**()

The ring's inner radius if [emission_shape](class_cpuparticles2d.md) is set to [EMISSION_SHAPE_RING](class_cpuparticles2d.md).

----

[float](class_float.md) **emission_ring_radius** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_ring_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_radius**()

The ring's outer radius if [emission_shape](class_cpuparticles2d.md) is set to [EMISSION_SHAPE_RING](class_cpuparticles2d.md).

----

[EmissionShape](class_cpuparticles2d.md) **emission_shape** = `0` [🔗](class_cpuparticles2d.md)

- |void| **set_emission_shape**(value\: [EmissionShape](class_cpuparticles2d.md))
- [EmissionShape](class_cpuparticles2d.md) **get_emission_shape**()

Particles will be emitted inside this region.

----

[float](class_float.md) **emission_sphere_radius** [🔗](class_cpuparticles2d.md)

- |void| **set_emission_sphere_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_sphere_radius**()

The sphere's radius if [emission_shape](class_cpuparticles2d.md) is set to [EMISSION_SHAPE_SPHERE](class_cpuparticles2d.md).

----

[bool](class_bool.md) **emitting** = `true` [🔗](class_cpuparticles2d.md)

- |void| **set_emitting**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emitting**()

If `true`, particles are being emitted. [emitting](class_cpuparticles2d.md) can be used to start and stop particles from emitting. However, if [one_shot](class_cpuparticles2d.md) is `true` setting [emitting](class_cpuparticles2d.md) to `true` will not restart the emission cycle until after all active particles finish processing. You can use the [finished](class_cpuparticles2d.md) signal to be notified once all active particles finish processing.

----

[float](class_float.md) **explosiveness** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_explosiveness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_explosiveness_ratio**()

How rapidly particles in an emission cycle are emitted. If greater than `0`, there will be a gap in emissions before the next cycle begins.

----

[int](class_int.md) **fixed_fps** = `0` [🔗](class_cpuparticles2d.md)

- |void| **set_fixed_fps**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_fps**()

The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the simulation of the particle system itself.

----

[bool](class_bool.md) **fract_delta** = `true` [🔗](class_cpuparticles2d.md)

- |void| **set_fractional_delta**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_fractional_delta**()

If `true`, results in fractional delta calculation which has a smoother particles display effect.

----

[Vector2](class_vector2.md) **gravity** = `Vector2(0, 980)` [🔗](class_cpuparticles2d.md)

- |void| **set_gravity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_gravity**()

Gravity applied to every particle.

----

[Curve](class_curve.md) **hue_variation_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's hue will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **hue_variation_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum initial hue variation applied to each particle. It will shift the particle color's hue.

----

[float](class_float.md) **hue_variation_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [hue_variation_max](class_cpuparticles2d.md).

----

[float](class_float.md) **initial_velocity_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum initial velocity magnitude for each particle. Direction comes from [direction](class_cpuparticles2d.md) and [spread](class_cpuparticles2d.md).

----

[float](class_float.md) **initial_velocity_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [initial_velocity_max](class_cpuparticles2d.md).

----

[float](class_float.md) **lifetime** = `1.0` [🔗](class_cpuparticles2d.md)

- |void| **set_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime**()

Amount of time each particle will exist.

----

[float](class_float.md) **lifetime_randomness** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_lifetime_randomness**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime_randomness**()

Particle lifetime randomness ratio.

----

[Curve](class_curve.md) **linear_accel_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's linear acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **linear_accel_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum linear acceleration applied to each particle in the direction of motion.

----

[float](class_float.md) **linear_accel_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [linear_accel_max](class_cpuparticles2d.md).

----

[bool](class_bool.md) **local_coords** = `false` [🔗](class_cpuparticles2d.md)

- |void| **set_use_local_coordinates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_local_coordinates**()

If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the **CPUParticles2D** node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the **CPUParticles2D** node (and its parents) when it is moved or rotated.

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_cpuparticles2d.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_one_shot**()

If `true`, only one emission cycle occurs. If set `true` during a cycle, emission will stop at the cycle's end.

----

[Curve](class_curve.md) **orbit_velocity_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's orbital velocity will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **orbit_velocity_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum orbital velocity applied to each particle. Makes the particles circle around origin. Specified in number of full rotations around origin per second.

----

[float](class_float.md) **orbit_velocity_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [orbit_velocity_max](class_cpuparticles2d.md).

----

[bool](class_bool.md) **particle_flag_align_y** = `false` [🔗](class_cpuparticles2d.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles2d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles2d.md)) |const|

Align Y axis of particle with the direction of its velocity.

----

[float](class_float.md) **preprocess** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_pre_process_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_process_time**()

Particle system starts as if it had already run for this many seconds.

----

[Curve](class_curve.md) **radial_accel_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's radial acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **radial_accel_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum radial acceleration applied to each particle. Makes particle accelerate away from the origin or towards it if negative.

----

[float](class_float.md) **radial_accel_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [radial_accel_max](class_cpuparticles2d.md).

----

[float](class_float.md) **randomness** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_randomness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_randomness_ratio**()

Emission lifetime randomness ratio.

----

[Curve](class_curve.md) **scale_amount_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's scale will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **scale_amount_max** = `1.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum initial scale applied to each particle.

----

[float](class_float.md) **scale_amount_min** = `1.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [scale_amount_max](class_cpuparticles2d.md).

----

[Curve](class_curve.md) **scale_curve_x** [🔗](class_cpuparticles2d.md)

- |void| **set_scale_curve_x**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_scale_curve_x**()

Each particle's horizontal scale will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

[split_scale](class_cpuparticles2d.md) must be enabled.

----

[Curve](class_curve.md) **scale_curve_y** [🔗](class_cpuparticles2d.md)

- |void| **set_scale_curve_y**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_scale_curve_y**()

Each particle's vertical scale will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

[split_scale](class_cpuparticles2d.md) must be enabled.

----

[int](class_int.md) **seed** = `0` [🔗](class_cpuparticles2d.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

Sets the random seed used by the particle system. Only effective if [use_fixed_seed](class_cpuparticles2d.md) is `true`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_cpuparticles2d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

Particle system's running speed scaling ratio. A value of `0` can be used to pause the particles.

----

[bool](class_bool.md) **split_scale** = `false` [🔗](class_cpuparticles2d.md)

- |void| **set_split_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_split_scale**()

If `true`, the scale curve will be split into x and y components. See [scale_curve_x](class_cpuparticles2d.md) and [scale_curve_y](class_cpuparticles2d.md).

----

[float](class_float.md) **spread** = `45.0` [🔗](class_cpuparticles2d.md)

- |void| **set_spread**(value\: [float](class_float.md))
- [float](class_float.md) **get_spread**()

Each particle's initial direction range from `+spread` to `-spread` degrees.

----

[Curve](class_curve.md) **tangential_accel_curve** [🔗](class_cpuparticles2d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Each particle's tangential acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **tangential_accel_max** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Maximum tangential acceleration applied to each particle. Tangential acceleration is perpendicular to the particle's velocity giving the particles a swirling motion.

----

[float](class_float.md) **tangential_accel_min** = `0.0` [🔗](class_cpuparticles2d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const|

Minimum equivalent of [tangential_accel_max](class_cpuparticles2d.md).

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_cpuparticles2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

Particle texture. If `null`, particles will be squares.

----

[bool](class_bool.md) **use_fixed_seed** = `false` [🔗](class_cpuparticles2d.md)

- |void| **set_use_fixed_seed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_fixed_seed**()

If `true`, particles will use the same seed for every simulation using the seed defined in [seed](class_cpuparticles2d.md). This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.

----

## Method Descriptions

|void| **convert_from_particles**(particles\: [Node](class_node.md)) [🔗](class_cpuparticles2d.md)

Sets this node's properties to match a given [GPUParticles2D](class_gpuparticles2d.md) node with an assigned [ParticleProcessMaterial](class_particleprocessmaterial.md).

----

[Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles2d.md)) |const| [🔗](class_cpuparticles2d.md)

Returns the [Curve](class_curve.md) of the parameter specified by [Parameter](class_cpuparticles2d.md).

----

[float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles2d.md)) |const| [🔗](class_cpuparticles2d.md)

Returns the maximum value range for the given parameter.

----

[float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles2d.md)) |const| [🔗](class_cpuparticles2d.md)

Returns the minimum value range for the given parameter.

----

[bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles2d.md)) |const| [🔗](class_cpuparticles2d.md)

Returns the enabled state of the given particle flag.

----

|void| **request_particles_process**(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) [🔗](class_cpuparticles2d.md)

Requests the particles to process for extra process time during a single frame.

`process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with [speed_scale](class_cpuparticles2d.md) set to `0.0`, this is useful to be able to seek a particle system timeline.

----

|void| **restart**(keep_seed\: [bool](class_bool.md) = false) [🔗](class_cpuparticles2d.md)

Restarts the particle emitter.

If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.

----

|void| **set_param_curve**(param\: [Parameter](class_cpuparticles2d.md), curve\: [Curve](class_curve.md)) [🔗](class_cpuparticles2d.md)

Sets the [Curve](class_curve.md) of the parameter specified by [Parameter](class_cpuparticles2d.md). Should be a unit [Curve](class_curve.md).

----

|void| **set_param_max**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md)) [🔗](class_cpuparticles2d.md)

Sets the maximum value for the given parameter.

----

|void| **set_param_min**(param\: [Parameter](class_cpuparticles2d.md), value\: [float](class_float.md)) [🔗](class_cpuparticles2d.md)

Sets the minimum value for the given parameter.

----

|void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles2d.md), enable\: [bool](class_bool.md)) [🔗](class_cpuparticles2d.md)

Enables or disables the given particle flag.
