---
title: "CPUParticles3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cpuparticles3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cpuparticles3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cpuparticles3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0e7daf0412a0879df47057c4652665729079de4f4fb20d2c3baefff3d43a4480
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CPUParticles3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CPU-based 3D particle emitter.

## Description

CPU-based 3D particle node used to create a variety of particle systems and effects.

See also [GPUParticles3D](class_gpuparticles3d.md), which provides the same functionality with hardware acceleration, but may not run on older devices.

## Tutorials

- [Particle systems (3D)](../tutorials/3d/particles/index.md)

## Properties

| [int](class_int.md) | [amount](class_cpuparticles3d.md) | `8` |
| --- | --- | --- |
| [Curve](class_curve.md) | [angle_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [angle_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [angle_min](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [angular_velocity_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [angular_velocity_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [angular_velocity_min](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [anim_offset_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [anim_offset_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [anim_offset_min](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [anim_speed_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [anim_speed_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [anim_speed_min](class_cpuparticles3d.md) | `0.0` |
| [Color](class_color.md) | [color](class_cpuparticles3d.md) | `Color(1, 1, 1, 1)` |
| [Gradient](class_gradient.md) | [color_initial_ramp](class_cpuparticles3d.md) |  |
| [Gradient](class_gradient.md) | [color_ramp](class_cpuparticles3d.md) |  |
| [Curve](class_curve.md) | [damping_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [damping_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [damping_min](class_cpuparticles3d.md) | `0.0` |
| [Vector3](class_vector3.md) | [direction](class_cpuparticles3d.md) | `Vector3(1, 0, 0)` |
| [DrawOrder](class_cpuparticles3d.md) | [draw_order](class_cpuparticles3d.md) | `0` |
| [Vector3](class_vector3.md) | [emission_box_extents](class_cpuparticles3d.md) |  |
| [PackedColorArray](class_packedcolorarray.md) | [emission_colors](class_cpuparticles3d.md) | `PackedColorArray()` |
| [PackedVector3Array](class_packedvector3array.md) | [emission_normals](class_cpuparticles3d.md) |  |
| [PackedVector3Array](class_packedvector3array.md) | [emission_points](class_cpuparticles3d.md) |  |
| [Vector3](class_vector3.md) | [emission_ring_axis](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [emission_ring_cone_angle](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [emission_ring_height](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [emission_ring_inner_radius](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [emission_ring_radius](class_cpuparticles3d.md) |  |
| [EmissionShape](class_cpuparticles3d.md) | [emission_shape](class_cpuparticles3d.md) | `0` |
| [float](class_float.md) | [emission_sphere_radius](class_cpuparticles3d.md) |  |
| [bool](class_bool.md) | [emitting](class_cpuparticles3d.md) | `true` |
| [float](class_float.md) | [explosiveness](class_cpuparticles3d.md) | `0.0` |
| [int](class_int.md) | [fixed_fps](class_cpuparticles3d.md) | `0` |
| [float](class_float.md) | [flatness](class_cpuparticles3d.md) | `0.0` |
| [bool](class_bool.md) | [fract_delta](class_cpuparticles3d.md) | `true` |
| [Vector3](class_vector3.md) | [gravity](class_cpuparticles3d.md) | `Vector3(0, -9.8, 0)` |
| [Curve](class_curve.md) | [hue_variation_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [hue_variation_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [hue_variation_min](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_min](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [lifetime](class_cpuparticles3d.md) | `1.0` |
| [float](class_float.md) | [lifetime_randomness](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [linear_accel_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [linear_accel_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [linear_accel_min](class_cpuparticles3d.md) | `0.0` |
| [bool](class_bool.md) | [local_coords](class_cpuparticles3d.md) | `false` |
| [Mesh](class_mesh.md) | [mesh](class_cpuparticles3d.md) |  |
| [bool](class_bool.md) | [one_shot](class_cpuparticles3d.md) | `false` |
| [Curve](class_curve.md) | [orbit_velocity_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [orbit_velocity_max](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [orbit_velocity_min](class_cpuparticles3d.md) |  |
| [bool](class_bool.md) | [particle_flag_align_y](class_cpuparticles3d.md) | `false` |
| [bool](class_bool.md) | [particle_flag_disable_z](class_cpuparticles3d.md) | `false` |
| [bool](class_bool.md) | [particle_flag_rotate_y](class_cpuparticles3d.md) | `false` |
| [float](class_float.md) | [preprocess](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [radial_accel_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [radial_accel_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [radial_accel_min](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [randomness](class_cpuparticles3d.md) | `0.0` |
| [Curve](class_curve.md) | [scale_amount_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [scale_amount_max](class_cpuparticles3d.md) | `1.0` |
| [float](class_float.md) | [scale_amount_min](class_cpuparticles3d.md) | `1.0` |
| [Curve](class_curve.md) | [scale_curve_x](class_cpuparticles3d.md) |  |
| [Curve](class_curve.md) | [scale_curve_y](class_cpuparticles3d.md) |  |
| [Curve](class_curve.md) | [scale_curve_z](class_cpuparticles3d.md) |  |
| [int](class_int.md) | [seed](class_cpuparticles3d.md) | `0` |
| [float](class_float.md) | [speed_scale](class_cpuparticles3d.md) | `1.0` |
| [bool](class_bool.md) | [split_scale](class_cpuparticles3d.md) | `false` |
| [float](class_float.md) | [spread](class_cpuparticles3d.md) | `45.0` |
| [Curve](class_curve.md) | [tangential_accel_curve](class_cpuparticles3d.md) |  |
| [float](class_float.md) | [tangential_accel_max](class_cpuparticles3d.md) | `0.0` |
| [float](class_float.md) | [tangential_accel_min](class_cpuparticles3d.md) | `0.0` |
| [bool](class_bool.md) | [use_fixed_seed](class_cpuparticles3d.md) | `false` |
| [AABB](class_aabb.md) | [visibility_aabb](class_cpuparticles3d.md) | `AABB(0, 0, 0, 0, 0, 0)` |

## Methods

| [AABB](class_aabb.md) | [capture_aabb](class_cpuparticles3d.md)() \|const\| |
| --- | --- |
| \|void\| | [convert_from_particles](class_cpuparticles3d.md)(particles\: [Node](class_node.md)) |
| [Curve](class_curve.md) | [get_param_curve](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md)) \|const\| |
| [float](class_float.md) | [get_param_max](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md)) \|const\| |
| [float](class_float.md) | [get_param_min](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md)) \|const\| |
| [bool](class_bool.md) | [get_particle_flag](class_cpuparticles3d.md)(particle_flag\: [ParticleFlags](class_cpuparticles3d.md)) \|const\| |
| \|void\| | [request_particles_process](class_cpuparticles3d.md)(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) |
| \|void\| | [restart](class_cpuparticles3d.md)(keep_seed\: [bool](class_bool.md) = false) |
| \|void\| | [set_param_curve](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_param_max](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_min](class_cpuparticles3d.md)(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md)) |
| \|void\| | [set_particle_flag](class_cpuparticles3d.md)(particle_flag\: [ParticleFlags](class_cpuparticles3d.md), enable\: [bool](class_bool.md)) |

----

## Signals

**finished**() [🔗](class_cpuparticles3d.md)

Emitted when all active particles have finished processing. When [one_shot](class_cpuparticles3d.md) is disabled, particles will process continuously, so this is never emitted.

----

## Enumerations

enum **DrawOrder**: [🔗](class_cpuparticles3d.md)

[DrawOrder](class_cpuparticles3d.md) **DRAW_ORDER_INDEX** = `0`

Particles are drawn in the order emitted.

[DrawOrder](class_cpuparticles3d.md) **DRAW_ORDER_LIFETIME** = `1`

Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.

[DrawOrder](class_cpuparticles3d.md) **DRAW_ORDER_VIEW_DEPTH** = `2`

Particles are drawn in order of depth.

----

enum **Parameter**: [🔗](class_cpuparticles3d.md)

[Parameter](class_cpuparticles3d.md) **PARAM_INITIAL_LINEAR_VELOCITY** = `0`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set initial velocity properties.

[Parameter](class_cpuparticles3d.md) **PARAM_ANGULAR_VELOCITY** = `1`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set angular velocity properties.

[Parameter](class_cpuparticles3d.md) **PARAM_ORBIT_VELOCITY** = `2`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set orbital velocity properties.

[Parameter](class_cpuparticles3d.md) **PARAM_LINEAR_ACCEL** = `3`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set linear acceleration properties.

[Parameter](class_cpuparticles3d.md) **PARAM_RADIAL_ACCEL** = `4`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set radial acceleration properties.

[Parameter](class_cpuparticles3d.md) **PARAM_TANGENTIAL_ACCEL** = `5`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set tangential acceleration properties.

[Parameter](class_cpuparticles3d.md) **PARAM_DAMPING** = `6`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set damping properties.

[Parameter](class_cpuparticles3d.md) **PARAM_ANGLE** = `7`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set angle properties.

[Parameter](class_cpuparticles3d.md) **PARAM_SCALE** = `8`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set scale properties.

[Parameter](class_cpuparticles3d.md) **PARAM_HUE_VARIATION** = `9`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set hue variation properties.

[Parameter](class_cpuparticles3d.md) **PARAM_ANIM_SPEED** = `10`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set animation speed properties.

[Parameter](class_cpuparticles3d.md) **PARAM_ANIM_OFFSET** = `11`

Use with [set_param_min()](class_cpuparticles3d.md), [set_param_max()](class_cpuparticles3d.md), and [set_param_curve()](class_cpuparticles3d.md) to set animation offset properties.

[Parameter](class_cpuparticles3d.md) **PARAM_MAX** = `12`

Represents the size of the [Parameter](class_cpuparticles3d.md) enum.

----

enum **ParticleFlags**: [🔗](class_cpuparticles3d.md)

[ParticleFlags](class_cpuparticles3d.md) **PARTICLE_FLAG_ALIGN_Y_TO_VELOCITY** = `0`

Use with [set_particle_flag()](class_cpuparticles3d.md) to set [particle_flag_align_y](class_cpuparticles3d.md).

[ParticleFlags](class_cpuparticles3d.md) **PARTICLE_FLAG_ROTATE_Y** = `1`

Use with [set_particle_flag()](class_cpuparticles3d.md) to set [particle_flag_rotate_y](class_cpuparticles3d.md).

[ParticleFlags](class_cpuparticles3d.md) **PARTICLE_FLAG_DISABLE_Z** = `2`

Use with [set_particle_flag()](class_cpuparticles3d.md) to set [particle_flag_disable_z](class_cpuparticles3d.md).

[ParticleFlags](class_cpuparticles3d.md) **PARTICLE_FLAG_MAX** = `3`

Represents the size of the [ParticleFlags](class_cpuparticles3d.md) enum.

----

enum **EmissionShape**: [🔗](class_cpuparticles3d.md)

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_POINT** = `0`

All particles will be emitted from a single point.

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_SPHERE** = `1`

Particles will be emitted in the volume of a sphere.

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_SPHERE_SURFACE** = `2`

Particles will be emitted on the surface of a sphere.

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_BOX** = `3`

Particles will be emitted in the volume of a box.

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_POINTS** = `4`

Particles will be emitted at a position chosen randomly among [emission_points](class_cpuparticles3d.md). Particle color will be modulated by [emission_colors](class_cpuparticles3d.md).

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_DIRECTED_POINTS** = `5`

Particles will be emitted at a position chosen randomly among [emission_points](class_cpuparticles3d.md). Particle velocity and rotation will be set based on [emission_normals](class_cpuparticles3d.md). Particle color will be modulated by [emission_colors](class_cpuparticles3d.md).

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_RING** = `6`

Particles will be emitted in a ring or cylinder.

[EmissionShape](class_cpuparticles3d.md) **EMISSION_SHAPE_MAX** = `7`

Represents the size of the [EmissionShape](class_cpuparticles3d.md) enum.

----

## Property Descriptions

[int](class_int.md) **amount** = `8` [🔗](class_cpuparticles3d.md)

- |void| **set_amount**(value\: [int](class_int.md))
- [int](class_int.md) **get_amount**()

Number of particles emitted in one emission cycle.

----

[Curve](class_curve.md) **angle_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's rotation will be animated along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **angle_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum angle.

----

[float](class_float.md) **angle_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum angle.

----

[Curve](class_curve.md) **angular_velocity_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's angular velocity (rotation speed) will vary along this [Curve](class_curve.md) over its lifetime. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **angular_velocity_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum initial angular velocity (rotation speed) applied to each particle in *degrees* per second.

----

[float](class_float.md) **angular_velocity_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum initial angular velocity (rotation speed) applied to each particle in *degrees* per second.

----

[Curve](class_curve.md) **anim_offset_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's animation offset will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **anim_offset_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum animation offset.

----

[float](class_float.md) **anim_offset_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum animation offset.

----

[Curve](class_curve.md) **anim_speed_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's animation speed will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **anim_speed_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum particle animation speed.

----

[float](class_float.md) **anim_speed_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum particle animation speed.

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_cpuparticles3d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

Each particle's initial color.

**Note:** [color](class_cpuparticles3d.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color](class_cpuparticles3d.md) will have no visible effect.

----

[Gradient](class_gradient.md) **color_initial_ramp** [🔗](class_cpuparticles3d.md)

- |void| **set_color_initial_ramp**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_color_initial_ramp**()

Each particle's initial color will vary along this [Gradient](class_gradient.md) (multiplied with [color](class_cpuparticles3d.md)).

**Note:** [color_initial_ramp](class_cpuparticles3d.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color_initial_ramp](class_cpuparticles3d.md) will have no visible effect.

----

[Gradient](class_gradient.md) **color_ramp** [🔗](class_cpuparticles3d.md)

- |void| **set_color_ramp**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_color_ramp**()

Each particle's color will vary along this [Gradient](class_gradient.md) over its lifetime (multiplied with [color](class_cpuparticles3d.md)).

**Note:** [color_ramp](class_cpuparticles3d.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color_ramp](class_cpuparticles3d.md) will have no visible effect.

----

[Curve](class_curve.md) **damping_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Damping will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **damping_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum damping.

----

[float](class_float.md) **damping_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum damping.

----

[Vector3](class_vector3.md) **direction** = `Vector3(1, 0, 0)` [🔗](class_cpuparticles3d.md)

- |void| **set_direction**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_direction**()

Unit vector specifying the particles' emission direction.

----

[DrawOrder](class_cpuparticles3d.md) **draw_order** = `0` [🔗](class_cpuparticles3d.md)

- |void| **set_draw_order**(value\: [DrawOrder](class_cpuparticles3d.md))
- [DrawOrder](class_cpuparticles3d.md) **get_draw_order**()

Particle draw order.

----

[Vector3](class_vector3.md) **emission_box_extents** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_box_extents**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_box_extents**()

The rectangle's extents if [emission_shape](class_cpuparticles3d.md) is set to [EMISSION_SHAPE_BOX](class_cpuparticles3d.md).

----

[PackedColorArray](class_packedcolorarray.md) **emission_colors** = `PackedColorArray()` [🔗](class_cpuparticles3d.md)

- |void| **set_emission_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_emission_colors**()

Sets the [Color](class_color.md)s to modulate particles by when using [EMISSION_SHAPE_POINTS](class_cpuparticles3d.md) or [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles3d.md).

**Note:** [emission_colors](class_cpuparticles3d.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [emission_colors](class_cpuparticles3d.md) will have no visible effect.

----

[PackedVector3Array](class_packedvector3array.md) **emission_normals** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_normals**(value\: [PackedVector3Array](class_packedvector3array.md))
- [PackedVector3Array](class_packedvector3array.md) **get_emission_normals**()

Sets the direction the particles will be emitted in when using [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles3d.md).

----

[PackedVector3Array](class_packedvector3array.md) **emission_points** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_points**(value\: [PackedVector3Array](class_packedvector3array.md))
- [PackedVector3Array](class_packedvector3array.md) **get_emission_points**()

Sets the initial positions to spawn particles when using [EMISSION_SHAPE_POINTS](class_cpuparticles3d.md) or [EMISSION_SHAPE_DIRECTED_POINTS](class_cpuparticles3d.md).

----

[Vector3](class_vector3.md) **emission_ring_axis** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_ring_axis**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_ring_axis**()

The axis of the ring when using the emitter [EMISSION_SHAPE_RING](class_cpuparticles3d.md).

----

[float](class_float.md) **emission_ring_cone_angle** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_ring_cone_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_cone_angle**()

The angle of the cone when using the emitter [EMISSION_SHAPE_RING](class_cpuparticles3d.md). The default angle of 90 degrees results in a ring, while an angle of 0 degrees results in a cone. Intermediate values will result in a ring where one end is larger than the other.

**Note:** Depending on [emission_ring_height](class_cpuparticles3d.md), the angle may be clamped if the ring's end is reached to form a perfect cone.

----

[float](class_float.md) **emission_ring_height** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_ring_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_height**()

The height of the ring when using the emitter [EMISSION_SHAPE_RING](class_cpuparticles3d.md).

----

[float](class_float.md) **emission_ring_inner_radius** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_ring_inner_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_inner_radius**()

The inner radius of the ring when using the emitter [EMISSION_SHAPE_RING](class_cpuparticles3d.md).

----

[float](class_float.md) **emission_ring_radius** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_ring_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_radius**()

The radius of the ring when using the emitter [EMISSION_SHAPE_RING](class_cpuparticles3d.md).

----

[EmissionShape](class_cpuparticles3d.md) **emission_shape** = `0` [🔗](class_cpuparticles3d.md)

- |void| **set_emission_shape**(value\: [EmissionShape](class_cpuparticles3d.md))
- [EmissionShape](class_cpuparticles3d.md) **get_emission_shape**()

Particles will be emitted inside this region.

----

[float](class_float.md) **emission_sphere_radius** [🔗](class_cpuparticles3d.md)

- |void| **set_emission_sphere_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_sphere_radius**()

The sphere's radius if [EmissionShape](class_cpuparticles3d.md) is set to [EMISSION_SHAPE_SPHERE](class_cpuparticles3d.md).

----

[bool](class_bool.md) **emitting** = `true` [🔗](class_cpuparticles3d.md)

- |void| **set_emitting**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emitting**()

If `true`, particles are being emitted. [emitting](class_cpuparticles3d.md) can be used to start and stop particles from emitting. However, if [one_shot](class_cpuparticles3d.md) is `true` setting [emitting](class_cpuparticles3d.md) to `true` will not restart the emission cycle until after all active particles finish processing. You can use the [finished](class_cpuparticles3d.md) signal to be notified once all active particles finish processing.

----

[float](class_float.md) **explosiveness** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_explosiveness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_explosiveness_ratio**()

How rapidly particles in an emission cycle are emitted. If greater than `0`, there will be a gap in emissions before the next cycle begins.

----

[int](class_int.md) **fixed_fps** = `0` [🔗](class_cpuparticles3d.md)

- |void| **set_fixed_fps**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_fps**()

The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the particle system itself.

----

[float](class_float.md) **flatness** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_flatness**(value\: [float](class_float.md))
- [float](class_float.md) **get_flatness**()

Amount of [spread](class_cpuparticles3d.md) in Y/Z plane. A value of `1` restricts particles to X/Z plane.

----

[bool](class_bool.md) **fract_delta** = `true` [🔗](class_cpuparticles3d.md)

- |void| **set_fractional_delta**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_fractional_delta**()

If `true`, results in fractional delta calculation which has a smoother particles display effect.

----

[Vector3](class_vector3.md) **gravity** = `Vector3(0, -9.8, 0)` [🔗](class_cpuparticles3d.md)

- |void| **set_gravity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_gravity**()

Gravity applied to every particle.

----

[Curve](class_curve.md) **hue_variation_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's hue will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **hue_variation_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum hue variation.

----

[float](class_float.md) **hue_variation_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum hue variation.

----

[float](class_float.md) **initial_velocity_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum value of the initial velocity.

----

[float](class_float.md) **initial_velocity_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum value of the initial velocity.

----

[float](class_float.md) **lifetime** = `1.0` [🔗](class_cpuparticles3d.md)

- |void| **set_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime**()

Amount of time each particle will exist.

----

[float](class_float.md) **lifetime_randomness** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_lifetime_randomness**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime_randomness**()

Particle lifetime randomness ratio.

----

[Curve](class_curve.md) **linear_accel_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's linear acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **linear_accel_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum linear acceleration.

----

[float](class_float.md) **linear_accel_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum linear acceleration.

----

[bool](class_bool.md) **local_coords** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_use_local_coordinates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_local_coordinates**()

If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the **CPUParticles3D** node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the **CPUParticles3D** node (and its parents) when it is moved or rotated.

----

[Mesh](class_mesh.md) **mesh** [🔗](class_cpuparticles3d.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

The [Mesh](class_mesh.md) used for each particle. If `null`, particles will be spheres.

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_one_shot**()

If `true`, only one emission cycle occurs. If set `true` during a cycle, emission will stop at the cycle's end.

----

[Curve](class_curve.md) **orbit_velocity_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's orbital velocity will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **orbit_velocity_max** [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum orbit velocity.

----

[float](class_float.md) **orbit_velocity_min** [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum orbit velocity.

----

[bool](class_bool.md) **particle_flag_align_y** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md)) |const|

Align Y axis of particle with the direction of its velocity.

----

[bool](class_bool.md) **particle_flag_disable_z** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md)) |const|

If `true`, particles will not move on the Z axis.

----

[bool](class_bool.md) **particle_flag_rotate_y** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md)) |const|

If `true`, particles rotate around Y axis by [angle_min](class_cpuparticles3d.md).

----

[float](class_float.md) **preprocess** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_pre_process_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_process_time**()

Particle system starts as if it had already run for this many seconds.

----

[Curve](class_curve.md) **radial_accel_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's radial acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **radial_accel_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum radial acceleration.

----

[float](class_float.md) **radial_accel_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum radial acceleration.

----

[float](class_float.md) **randomness** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_randomness_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_randomness_ratio**()

Emission lifetime randomness ratio.

----

[Curve](class_curve.md) **scale_amount_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's scale will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **scale_amount_max** = `1.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum scale.

----

[float](class_float.md) **scale_amount_min** = `1.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum scale.

----

[Curve](class_curve.md) **scale_curve_x** [🔗](class_cpuparticles3d.md)

- |void| **set_scale_curve_x**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_scale_curve_x**()

Curve for the scale over life, along the x axis.

----

[Curve](class_curve.md) **scale_curve_y** [🔗](class_cpuparticles3d.md)

- |void| **set_scale_curve_y**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_scale_curve_y**()

Curve for the scale over life, along the y axis.

----

[Curve](class_curve.md) **scale_curve_z** [🔗](class_cpuparticles3d.md)

- |void| **set_scale_curve_z**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_scale_curve_z**()

Curve for the scale over life, along the z axis.

----

[int](class_int.md) **seed** = `0` [🔗](class_cpuparticles3d.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

Sets the random seed used by the particle system. Only effective if [use_fixed_seed](class_cpuparticles3d.md) is `true`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_cpuparticles3d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

Particle system's running speed scaling ratio. A value of `0` can be used to pause the particles.

----

[bool](class_bool.md) **split_scale** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_split_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_split_scale**()

If set to `true`, three different scale curves can be specified, one per scale axis.

----

[float](class_float.md) **spread** = `45.0` [🔗](class_cpuparticles3d.md)

- |void| **set_spread**(value\: [float](class_float.md))
- [float](class_float.md) **get_spread**()

Each particle's initial direction range from `+spread` to `-spread` degrees. Applied to X/Z plane and Y/Z planes.

----

[Curve](class_curve.md) **tangential_accel_curve** [🔗](class_cpuparticles3d.md)

- |void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Each particle's tangential acceleration will vary along this [Curve](class_curve.md). Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **tangential_accel_max** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Maximum tangent acceleration.

----

[float](class_float.md) **tangential_accel_min** = `0.0` [🔗](class_cpuparticles3d.md)

- |void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const|

Minimum tangent acceleration.

----

[bool](class_bool.md) **use_fixed_seed** = `false` [🔗](class_cpuparticles3d.md)

- |void| **set_use_fixed_seed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_fixed_seed**()

If `true`, particles will use the same seed for every simulation using the seed defined in [seed](class_cpuparticles3d.md). This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.

----

[AABB](class_aabb.md) **visibility_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_cpuparticles3d.md)

- |void| **set_visibility_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_visibility_aabb**()

The [AABB](class_aabb.md) that determines the node's region which needs to be visible on screen for the particle system to be active.

Grow the box if particles suddenly appear/disappear when the node enters/exits the screen. The [AABB](class_aabb.md) can be grown via code or with the **Particles → Generate AABB** editor tool.

----

## Method Descriptions

[AABB](class_aabb.md) **capture_aabb**() |const| [🔗](class_cpuparticles3d.md)

Returns the axis-aligned bounding box that contains all the particles that are active in the current frame.

----

|void| **convert_from_particles**(particles\: [Node](class_node.md)) [🔗](class_cpuparticles3d.md)

Sets this node's properties to match a given [GPUParticles3D](class_gpuparticles3d.md) node with an assigned [ParticleProcessMaterial](class_particleprocessmaterial.md).

----

[Curve](class_curve.md) **get_param_curve**(param\: [Parameter](class_cpuparticles3d.md)) |const| [🔗](class_cpuparticles3d.md)

Returns the [Curve](class_curve.md) of the parameter specified by [Parameter](class_cpuparticles3d.md).

----

[float](class_float.md) **get_param_max**(param\: [Parameter](class_cpuparticles3d.md)) |const| [🔗](class_cpuparticles3d.md)

Returns the maximum value range for the given parameter.

----

[float](class_float.md) **get_param_min**(param\: [Parameter](class_cpuparticles3d.md)) |const| [🔗](class_cpuparticles3d.md)

Returns the minimum value range for the given parameter.

----

[bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md)) |const| [🔗](class_cpuparticles3d.md)

Returns the enabled state of the given particle flag.

----

|void| **request_particles_process**(process_time\: [float](class_float.md), process_time_residual\: [float](class_float.md) = 0.0) [🔗](class_cpuparticles3d.md)

Requests the particles to process for extra process time during a single frame.

`process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with [speed_scale](class_cpuparticles3d.md) set to `0.0`, this is useful to be able to seek a particle system timeline.

----

|void| **restart**(keep_seed\: [bool](class_bool.md) = false) [🔗](class_cpuparticles3d.md)

Restarts the particle emitter.

If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.

----

|void| **set_param_curve**(param\: [Parameter](class_cpuparticles3d.md), curve\: [Curve](class_curve.md)) [🔗](class_cpuparticles3d.md)

Sets the [Curve](class_curve.md) of the parameter specified by [Parameter](class_cpuparticles3d.md). Should be a unit [Curve](class_curve.md).

----

|void| **set_param_max**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md)) [🔗](class_cpuparticles3d.md)

Sets the maximum value for the given parameter.

----

|void| **set_param_min**(param\: [Parameter](class_cpuparticles3d.md), value\: [float](class_float.md)) [🔗](class_cpuparticles3d.md)

Sets the minimum value for the given parameter.

----

|void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_cpuparticles3d.md), enable\: [bool](class_bool.md)) [🔗](class_cpuparticles3d.md)

Enables or disables the given particle flag.
