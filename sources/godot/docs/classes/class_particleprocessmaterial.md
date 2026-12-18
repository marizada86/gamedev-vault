---
title: "ParticleProcessMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_particleprocessmaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_particleprocessmaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_particleprocessmaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 176cddc21aac5a545e5c8d974d52a40b0c795315676a26e277f887f483a48633
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ParticleProcessMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds a particle configuration for [GPUParticles2D](class_gpuparticles2d.md) or [GPUParticles3D](class_gpuparticles3d.md) nodes.

## Description

**ParticleProcessMaterial** defines particle properties and behavior. It is used in the `process_material` of the [GPUParticles2D](class_gpuparticles2d.md) and [GPUParticles3D](class_gpuparticles3d.md) nodes. Some of this material's properties are applied to each particle when emitted, while others can have a [CurveTexture](class_curvetexture.md) or a [GradientTexture1D](class_gradienttexture1d.md) applied to vary numerical or color values over the lifetime of the particle.

## Properties

| [Texture2D](class_texture2d.md) | [alpha_curve](class_particleprocessmaterial.md) |  |
| --- | --- | --- |
| [Texture2D](class_texture2d.md) | [angle_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [angle_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [angle_min](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [angular_velocity_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [angular_velocity_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [angular_velocity_min](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [anim_offset_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [anim_offset_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [anim_offset_min](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [anim_speed_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [anim_speed_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [anim_speed_min](class_particleprocessmaterial.md) | `0.0` |
| [bool](class_bool.md) | [attractor_interaction_enabled](class_particleprocessmaterial.md) | `true` |
| [float](class_float.md) | [collision_bounce](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [collision_friction](class_particleprocessmaterial.md) |  |
| [CollisionMode](class_particleprocessmaterial.md) | [collision_mode](class_particleprocessmaterial.md) | `0` |
| [bool](class_bool.md) | [collision_use_scale](class_particleprocessmaterial.md) | `false` |
| [Color](class_color.md) | [color](class_particleprocessmaterial.md) | `Color(1, 1, 1, 1)` |
| [Texture2D](class_texture2d.md) | [color_initial_ramp](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [color_ramp](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [damping_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [damping_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [damping_min](class_particleprocessmaterial.md) | `0.0` |
| [Vector3](class_vector3.md) | [direction](class_particleprocessmaterial.md) | `Vector3(1, 0, 0)` |
| [Texture2D](class_texture2d.md) | [directional_velocity_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [directional_velocity_max](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [directional_velocity_min](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [emission_box_extents](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [emission_color_texture](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [emission_curve](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [emission_normal_texture](class_particleprocessmaterial.md) |  |
| [int](class_int.md) | [emission_point_count](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [emission_point_texture](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [emission_ring_axis](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [emission_ring_cone_angle](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [emission_ring_height](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [emission_ring_inner_radius](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [emission_ring_radius](class_particleprocessmaterial.md) |  |
| [EmissionShape](class_particleprocessmaterial.md) | [emission_shape](class_particleprocessmaterial.md) | `0` |
| [Vector3](class_vector3.md) | [emission_shape_offset](class_particleprocessmaterial.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [emission_shape_scale](class_particleprocessmaterial.md) | `Vector3(1, 1, 1)` |
| [float](class_float.md) | [emission_sphere_radius](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [flatness](class_particleprocessmaterial.md) | `0.0` |
| [Vector3](class_vector3.md) | [gravity](class_particleprocessmaterial.md) | `Vector3(0, -9.8, 0)` |
| [Texture2D](class_texture2d.md) | [hue_variation_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [hue_variation_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [hue_variation_min](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [inherit_velocity_ratio](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [initial_velocity_min](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [lifetime_randomness](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [linear_accel_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [linear_accel_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [linear_accel_min](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [orbit_velocity_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [orbit_velocity_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [orbit_velocity_min](class_particleprocessmaterial.md) | `0.0` |
| [bool](class_bool.md) | [particle_flag_align_y](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [particle_flag_damping_as_friction](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [particle_flag_disable_z](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [particle_flag_inherit_emitter_scale](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [particle_flag_preserve_color](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [particle_flag_rotate_y](class_particleprocessmaterial.md) | `false` |
| [Texture2D](class_texture2d.md) | [radial_accel_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [radial_accel_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [radial_accel_min](class_particleprocessmaterial.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [radial_velocity_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [radial_velocity_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [radial_velocity_min](class_particleprocessmaterial.md) | `0.0` |
| [Vector3](class_vector3.md) | [rotation_3d_max](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [rotation_3d_min](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [rotation_velocity_3d_curve](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [rotation_velocity_3d_max](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [rotation_velocity_3d_min](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [scale_3d_max](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [scale_3d_min](class_particleprocessmaterial.md) |  |
| [Texture2D](class_texture2d.md) | [scale_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [scale_max](class_particleprocessmaterial.md) | `1.0` |
| [float](class_float.md) | [scale_min](class_particleprocessmaterial.md) | `1.0` |
| [Texture2D](class_texture2d.md) | [scale_over_velocity_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [scale_over_velocity_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [scale_over_velocity_min](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [spread](class_particleprocessmaterial.md) | `45.0` |
| [int](class_int.md) | [sub_emitter_amount_at_collision](class_particleprocessmaterial.md) |  |
| [int](class_int.md) | [sub_emitter_amount_at_end](class_particleprocessmaterial.md) |  |
| [int](class_int.md) | [sub_emitter_amount_at_start](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [sub_emitter_frequency](class_particleprocessmaterial.md) |  |
| [bool](class_bool.md) | [sub_emitter_keep_velocity](class_particleprocessmaterial.md) | `false` |
| [SubEmitterMode](class_particleprocessmaterial.md) | [sub_emitter_mode](class_particleprocessmaterial.md) | `0` |
| [Texture2D](class_texture2d.md) | [tangential_accel_curve](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [tangential_accel_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [tangential_accel_min](class_particleprocessmaterial.md) | `0.0` |
| [bool](class_bool.md) | [turbulence_enabled](class_particleprocessmaterial.md) | `false` |
| [float](class_float.md) | [turbulence_influence_max](class_particleprocessmaterial.md) | `0.1` |
| [float](class_float.md) | [turbulence_influence_min](class_particleprocessmaterial.md) | `0.1` |
| [Texture2D](class_texture2d.md) | [turbulence_influence_over_life](class_particleprocessmaterial.md) |  |
| [float](class_float.md) | [turbulence_initial_displacement_max](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [turbulence_initial_displacement_min](class_particleprocessmaterial.md) | `0.0` |
| [float](class_float.md) | [turbulence_noise_scale](class_particleprocessmaterial.md) | `9.0` |
| [Vector3](class_vector3.md) | [turbulence_noise_speed](class_particleprocessmaterial.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [turbulence_noise_speed_random](class_particleprocessmaterial.md) | `0.2` |
| [float](class_float.md) | [turbulence_noise_strength](class_particleprocessmaterial.md) | `1.0` |
| [bool](class_bool.md) | [use_rotation_3d](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [use_rotation_velocity_3d](class_particleprocessmaterial.md) | `false` |
| [bool](class_bool.md) | [use_scale_3d](class_particleprocessmaterial.md) | `false` |
| [Texture2D](class_texture2d.md) | [velocity_limit_curve](class_particleprocessmaterial.md) |  |
| [Vector3](class_vector3.md) | [velocity_pivot](class_particleprocessmaterial.md) | `Vector3(0, 0, 0)` |

## Methods

| [Vector2](class_vector2.md) | [get_param](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_param_max](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md)) \|const\| |
| [float](class_float.md) | [get_param_min](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_param_texture](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md)) \|const\| |
| [bool](class_bool.md) | [get_particle_flag](class_particleprocessmaterial.md)(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) \|const\| |
| \|void\| | [set_param](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md), value\: [Vector2](class_vector2.md)) |
| \|void\| | [set_param_max](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_min](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_texture](class_particleprocessmaterial.md)(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_particle_flag](class_particleprocessmaterial.md)(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md)) |

----

## Signals

**emission_shape_changed**() [🔗](class_particleprocessmaterial.md)

Emitted when this material's emission shape is changed in any way. This includes changes to [emission_shape](class_particleprocessmaterial.md), [emission_shape_scale](class_particleprocessmaterial.md), or [emission_sphere_radius](class_particleprocessmaterial.md), and any other property that affects the emission shape's offset, size, scale, or orientation.

**Note:** This signal is only emitted inside the editor for performance reasons.

----

## Enumerations

enum **Parameter**: [🔗](class_particleprocessmaterial.md)

[Parameter](class_particleprocessmaterial.md) **PARAM_INITIAL_LINEAR_VELOCITY** = `0`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set initial velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_ANGULAR_VELOCITY** = `1`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set angular velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_ORBIT_VELOCITY** = `2`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set orbital velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_LINEAR_ACCEL** = `3`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set linear acceleration properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_RADIAL_ACCEL** = `4`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set radial acceleration properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_TANGENTIAL_ACCEL** = `5`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set tangential acceleration properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_DAMPING** = `6`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set damping properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_ANGLE** = `7`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set angle properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_SCALE** = `8`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set scale properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_HUE_VARIATION** = `9`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set hue variation properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_ANIM_SPEED** = `10`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set animation speed properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_ANIM_OFFSET** = `11`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set animation offset properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_RADIAL_VELOCITY** = `15`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set radial velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_DIRECTIONAL_VELOCITY** = `16`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set directional velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_SCALE_OVER_VELOCITY** = `17`

Use with [set_param_min()](class_particleprocessmaterial.md), [set_param_max()](class_particleprocessmaterial.md), and [set_param_texture()](class_particleprocessmaterial.md) to set scale over velocity properties.

[Parameter](class_particleprocessmaterial.md) **PARAM_MAX** = `18`

Represents the size of the [Parameter](class_particleprocessmaterial.md) enum.

[Parameter](class_particleprocessmaterial.md) **PARAM_TURB_VEL_INFLUENCE** = `13`

Use with [set_param_min()](class_particleprocessmaterial.md) and [set_param_max()](class_particleprocessmaterial.md) to set the turbulence minimum und maximum influence on each particles velocity.

[Parameter](class_particleprocessmaterial.md) **PARAM_TURB_INIT_DISPLACEMENT** = `14`

Use with [set_param_min()](class_particleprocessmaterial.md) and [set_param_max()](class_particleprocessmaterial.md) to set the turbulence minimum and maximum displacement of the particles spawn position.

[Parameter](class_particleprocessmaterial.md) **PARAM_TURB_INFLUENCE_OVER_LIFE** = `12`

Use with [set_param_texture()](class_particleprocessmaterial.md) to set the turbulence influence over the particles life time.

----

enum **ParticleFlags**: [🔗](class_particleprocessmaterial.md)

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_ALIGN_Y_TO_VELOCITY** = `0`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_align_y](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_ROTATE_Y** = `1`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_rotate_y](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_DISABLE_Z** = `2`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_disable_z](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_DAMPING_AS_FRICTION** = `3`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_damping_as_friction](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_INHERIT_EMITTER_SCALE** = `4`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_inherit_emitter_scale](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_PRESERVE_COLOR** = `5`

Use with [set_particle_flag()](class_particleprocessmaterial.md) to set [particle_flag_preserve_color](class_particleprocessmaterial.md).

[ParticleFlags](class_particleprocessmaterial.md) **PARTICLE_FLAG_MAX** = `6`

Represents the size of the [ParticleFlags](class_particleprocessmaterial.md) enum.

----

enum **EmissionShape**: [🔗](class_particleprocessmaterial.md)

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_POINT** = `0`

All particles will be emitted from a single point.

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_SPHERE** = `1`

Particles will be emitted in the volume of a sphere.

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_SPHERE_SURFACE** = `2`

Particles will be emitted on the surface of a sphere.

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_BOX** = `3`

Particles will be emitted in the volume of a box.

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_POINTS** = `4`

Particles will be emitted at a position determined by sampling a random point on the [emission_point_texture](class_particleprocessmaterial.md). Particle color will be modulated by [emission_color_texture](class_particleprocessmaterial.md).

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_DIRECTED_POINTS** = `5`

Particles will be emitted at a position determined by sampling a random point on the [emission_point_texture](class_particleprocessmaterial.md). Particle velocity and rotation will be set based on [emission_normal_texture](class_particleprocessmaterial.md). Particle color will be modulated by [emission_color_texture](class_particleprocessmaterial.md).

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_RING** = `6`

Particles will be emitted in a ring or cylinder.

[EmissionShape](class_particleprocessmaterial.md) **EMISSION_SHAPE_MAX** = `7`

Represents the size of the [EmissionShape](class_particleprocessmaterial.md) enum.

----

enum **SubEmitterMode**: [🔗](class_particleprocessmaterial.md)

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_DISABLED** = `0`

The subemitter is disabled.

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_CONSTANT** = `1`

The submitter is emitted on the constant interval defined by [sub_emitter_frequency](class_particleprocessmaterial.md).

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_AT_END** = `2`

The subemitter is emitted at the end of the particle's lifetime.

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_AT_COLLISION** = `3`

The subemitter is emitted when the particle collides.

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_AT_START** = `4`

The subemitter is emitted when the particle spawns.

[SubEmitterMode](class_particleprocessmaterial.md) **SUB_EMITTER_MAX** = `5`

Represents the size of the [SubEmitterMode](class_particleprocessmaterial.md) enum.

----

enum **CollisionMode**: [🔗](class_particleprocessmaterial.md)

[CollisionMode](class_particleprocessmaterial.md) **COLLISION_DISABLED** = `0`

No collision for particles. Particles will go through [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) nodes.

[CollisionMode](class_particleprocessmaterial.md) **COLLISION_RIGID** = `1`

[RigidBody3D](class_rigidbody3d.md)-style collision for particles using [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) nodes.

[CollisionMode](class_particleprocessmaterial.md) **COLLISION_HIDE_ON_CONTACT** = `2`

Hide particles instantly when colliding with a [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) node. This can be combined with a subemitter that uses the [COLLISION_RIGID](class_particleprocessmaterial.md) collision mode to "replace" the parent particle with the subemitter on impact.

[CollisionMode](class_particleprocessmaterial.md) **COLLISION_MAX** = `3`

Represents the size of the [CollisionMode](class_particleprocessmaterial.md) enum.

----

## Property Descriptions

[Texture2D](class_texture2d.md) **alpha_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_alpha_curve**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_alpha_curve**()

The alpha value of each particle's color will be multiplied by this [CurveTexture](class_curvetexture.md) over its lifetime.

**Note:** [alpha_curve](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALPHA *= COLOR.a;` must be inserted in the shader's `fragment()` function. Otherwise, [alpha_curve](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **angle_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's rotation will be animated along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **angle_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum initial rotation applied to each particle, in degrees.

Only applied when [particle_flag_disable_z](class_particleprocessmaterial.md) or [particle_flag_rotate_y](class_particleprocessmaterial.md) are `true` or the [BaseMaterial3D](class_basematerial3d.md) being used to draw the particle is using [BaseMaterial3D.BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[float](class_float.md) **angle_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [angle_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **angular_velocity_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's angular velocity (rotation speed) will vary along this [CurveTexture](class_curvetexture.md) over its lifetime.

----

[float](class_float.md) **angular_velocity_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum initial angular velocity (rotation speed) applied to each particle in *degrees* per second.

Only applied when [particle_flag_disable_z](class_particleprocessmaterial.md) or [particle_flag_rotate_y](class_particleprocessmaterial.md) are `true` or the [BaseMaterial3D](class_basematerial3d.md) being used to draw the particle is using [BaseMaterial3D.BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[float](class_float.md) **angular_velocity_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [angular_velocity_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **anim_offset_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's animation offset will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **anim_offset_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum animation offset that corresponds to frame index in the texture. `0` is the first frame, `1` is the last one. See [CanvasItemMaterial.particles_animation](class_canvasitemmaterial.md).

----

[float](class_float.md) **anim_offset_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [anim_offset_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **anim_speed_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's animation speed will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **anim_speed_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum particle animation speed. Animation speed of `1` means that the particles will make full `0` to `1` offset cycle during lifetime, `2` means `2` cycles etc.

With animation speed greater than `1`, remember to enable [CanvasItemMaterial.particles_anim_loop](class_canvasitemmaterial.md) property if you want the animation to repeat.

----

[float](class_float.md) **anim_speed_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [anim_speed_max](class_particleprocessmaterial.md).

----

[bool](class_bool.md) **attractor_interaction_enabled** = `true` [🔗](class_particleprocessmaterial.md)

- |void| **set_attractor_interaction_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_attractor_interaction_enabled**()

If `true`, interaction with particle attractors is enabled. In 3D, attraction only occurs within the area defined by the [GPUParticles3D](class_gpuparticles3d.md) node's [GPUParticles3D.visibility_aabb](class_gpuparticles3d.md).

----

[float](class_float.md) **collision_bounce** [🔗](class_particleprocessmaterial.md)

- |void| **set_collision_bounce**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_bounce**()

The particles' bounciness. Values range from `0` (no bounce) to `1` (full bounciness). Only effective if [collision_mode](class_particleprocessmaterial.md) is [COLLISION_RIGID](class_particleprocessmaterial.md).

----

[float](class_float.md) **collision_friction** [🔗](class_particleprocessmaterial.md)

- |void| **set_collision_friction**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_friction**()

The particles' friction. Values range from `0` (frictionless) to `1` (maximum friction). Only effective if [collision_mode](class_particleprocessmaterial.md) is [COLLISION_RIGID](class_particleprocessmaterial.md).

----

[CollisionMode](class_particleprocessmaterial.md) **collision_mode** = `0` [🔗](class_particleprocessmaterial.md)

- |void| **set_collision_mode**(value\: [CollisionMode](class_particleprocessmaterial.md))
- [CollisionMode](class_particleprocessmaterial.md) **get_collision_mode**()

The particles' collision mode.

**Note:** 3D Particles can only collide with [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) nodes, not [PhysicsBody3D](class_physicsbody3d.md) nodes. To make particles collide with various objects, you can add [GPUParticlesCollision3D](class_gpuparticlescollision3d.md) nodes as children of [PhysicsBody3D](class_physicsbody3d.md) nodes. In 3D, collisions only occur within the area defined by the [GPUParticles3D](class_gpuparticles3d.md) node's [GPUParticles3D.visibility_aabb](class_gpuparticles3d.md).

**Note:** 2D Particles can only collide with [LightOccluder2D](class_lightoccluder2d.md) nodes, not [PhysicsBody2D](class_physicsbody2d.md) nodes.

----

[bool](class_bool.md) **collision_use_scale** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_collision_use_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collision_using_scale**()

If `true`, [GPUParticles3D.collision_base_size](class_gpuparticles3d.md) is multiplied by the particle's effective scale (see [scale_min](class_particleprocessmaterial.md), [scale_max](class_particleprocessmaterial.md), [scale_curve](class_particleprocessmaterial.md), and [scale_over_velocity_curve](class_particleprocessmaterial.md)).

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_particleprocessmaterial.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

Each particle's initial color. If the [GPUParticles2D](class_gpuparticles2d.md)'s `texture` is defined, it will be multiplied by this color.

**Note:** [color](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **color_initial_ramp** [🔗](class_particleprocessmaterial.md)

- |void| **set_color_initial_ramp**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_color_initial_ramp**()

Each particle's initial color will vary along this [GradientTexture1D](class_gradienttexture1d.md) (multiplied with [color](class_particleprocessmaterial.md)).

**Note:** [color_initial_ramp](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color_initial_ramp](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **color_ramp** [🔗](class_particleprocessmaterial.md)

- |void| **set_color_ramp**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_color_ramp**()

Each particle's color will vary along this [GradientTexture1D](class_gradienttexture1d.md) over its lifetime (multiplied with [color](class_particleprocessmaterial.md)).

**Note:** [color_ramp](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color_ramp](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **damping_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Damping will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **damping_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

The maximum rate at which particles lose velocity. For example value of `100` means that the particle will go from `100` velocity to `0` in `1` second.

----

[float](class_float.md) **damping_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [damping_max](class_particleprocessmaterial.md).

----

[Vector3](class_vector3.md) **direction** = `Vector3(1, 0, 0)` [🔗](class_particleprocessmaterial.md)

- |void| **set_direction**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_direction**()

Unit vector specifying the particles' emission direction.

----

[Texture2D](class_texture2d.md) **directional_velocity_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

A curve that specifies the velocity along each of the axes of the particle system along its lifetime.

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **directional_velocity_max** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum directional velocity value, which is multiplied by [directional_velocity_curve](class_particleprocessmaterial.md).

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **directional_velocity_min** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum directional velocity value, which is multiplied by [directional_velocity_curve](class_particleprocessmaterial.md).

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[Vector3](class_vector3.md) **emission_box_extents** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_box_extents**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_box_extents**()

The box's extents if [emission_shape](class_particleprocessmaterial.md) is set to [EMISSION_SHAPE_BOX](class_particleprocessmaterial.md).

**Note:** [emission_box_extents](class_particleprocessmaterial.md) starts from the center point and applies the X, Y, and Z values in both directions. The size is twice the area of the extents.

----

[Texture2D](class_texture2d.md) **emission_color_texture** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_color_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_emission_color_texture**()

Particle color will be modulated by color determined by sampling this texture at the same point as the [emission_point_texture](class_particleprocessmaterial.md).

**Note:** [emission_color_texture](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [emission_color_texture](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **emission_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_curve**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_emission_curve**()

Each particle's color will be multiplied by this [CurveTexture](class_curvetexture.md) over its lifetime.

**Note:** [emission_curve](class_particleprocessmaterial.md) multiplies the particle mesh's vertex colors. To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [emission_curve](class_particleprocessmaterial.md) will have no visible effect.

----

[Texture2D](class_texture2d.md) **emission_normal_texture** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_normal_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_emission_normal_texture**()

Particle velocity and rotation will be set by sampling this texture at the same point as the [emission_point_texture](class_particleprocessmaterial.md). Used only in [EMISSION_SHAPE_DIRECTED_POINTS](class_particleprocessmaterial.md). Can be created automatically from mesh or node by selecting "Create Emission Points from Mesh/Node" under the "Particles" tool in the toolbar.

----

[int](class_int.md) **emission_point_count** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_point_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_emission_point_count**()

The number of emission points if [emission_shape](class_particleprocessmaterial.md) is set to [EMISSION_SHAPE_POINTS](class_particleprocessmaterial.md) or [EMISSION_SHAPE_DIRECTED_POINTS](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **emission_point_texture** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_point_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_emission_point_texture**()

Particles will be emitted at positions determined by sampling this texture at a random position. Used with [EMISSION_SHAPE_POINTS](class_particleprocessmaterial.md) and [EMISSION_SHAPE_DIRECTED_POINTS](class_particleprocessmaterial.md). Can be created automatically from mesh or node by selecting "Create Emission Points from Mesh/Node" under the "Particles" tool in the toolbar.

----

[Vector3](class_vector3.md) **emission_ring_axis** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_ring_axis**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_ring_axis**()

The axis of the ring when using the emitter [EMISSION_SHAPE_RING](class_particleprocessmaterial.md).

----

[float](class_float.md) **emission_ring_cone_angle** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_ring_cone_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_cone_angle**()

The angle of the cone when using the emitter [EMISSION_SHAPE_RING](class_particleprocessmaterial.md). The default angle of 90 degrees results in a ring, while an angle of 0 degrees results in a cone. Intermediate values will result in a ring where one end is larger than the other.

**Note:** Depending on [emission_ring_height](class_particleprocessmaterial.md), the angle may be clamped if the ring's end is reached to form a perfect cone.

----

[float](class_float.md) **emission_ring_height** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_ring_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_height**()

The height of the ring when using the emitter [EMISSION_SHAPE_RING](class_particleprocessmaterial.md).

----

[float](class_float.md) **emission_ring_inner_radius** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_ring_inner_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_inner_radius**()

The inner radius of the ring when using the emitter [EMISSION_SHAPE_RING](class_particleprocessmaterial.md).

----

[float](class_float.md) **emission_ring_radius** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_ring_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_ring_radius**()

The radius of the ring when using the emitter [EMISSION_SHAPE_RING](class_particleprocessmaterial.md).

----

[EmissionShape](class_particleprocessmaterial.md) **emission_shape** = `0` [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_shape**(value\: [EmissionShape](class_particleprocessmaterial.md))
- [EmissionShape](class_particleprocessmaterial.md) **get_emission_shape**()

Particles will be emitted inside this region.

----

[Vector3](class_vector3.md) **emission_shape_offset** = `Vector3(0, 0, 0)` [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_shape_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_shape_offset**()

The offset for the [emission_shape](class_particleprocessmaterial.md), in local space.

----

[Vector3](class_vector3.md) **emission_shape_scale** = `Vector3(1, 1, 1)` [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_shape_scale**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_emission_shape_scale**()

The scale of the [emission_shape](class_particleprocessmaterial.md), in local space.

----

[float](class_float.md) **emission_sphere_radius** [🔗](class_particleprocessmaterial.md)

- |void| **set_emission_sphere_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_sphere_radius**()

The sphere's radius if [emission_shape](class_particleprocessmaterial.md) is set to [EMISSION_SHAPE_SPHERE](class_particleprocessmaterial.md).

----

[float](class_float.md) **flatness** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_flatness**(value\: [float](class_float.md))
- [float](class_float.md) **get_flatness**()

Amount of [spread](class_particleprocessmaterial.md) along the Y axis.

----

[Vector3](class_vector3.md) **gravity** = `Vector3(0, -9.8, 0)` [🔗](class_particleprocessmaterial.md)

- |void| **set_gravity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_gravity**()

Gravity applied to every particle.

----

[Texture2D](class_texture2d.md) **hue_variation_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's hue will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **hue_variation_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum initial hue variation applied to each particle. It will shift the particle color's hue.

----

[float](class_float.md) **hue_variation_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [hue_variation_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **inherit_velocity_ratio** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_inherit_velocity_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_inherit_velocity_ratio**()

Percentage of the velocity of the respective [GPUParticles2D](class_gpuparticles2d.md) or [GPUParticles3D](class_gpuparticles3d.md) inherited by each particle when spawning.

----

[float](class_float.md) **initial_velocity_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum initial velocity magnitude for each particle. Direction comes from [direction](class_particleprocessmaterial.md) and [spread](class_particleprocessmaterial.md).

----

[float](class_float.md) **initial_velocity_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [initial_velocity_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **lifetime_randomness** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_lifetime_randomness**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime_randomness**()

Particle lifetime randomness ratio. The equation for the lifetime of a particle is `lifetime * (1.0 - randf() * lifetime_randomness)`. For example, a [lifetime_randomness](class_particleprocessmaterial.md) of `0.4` scales the lifetime between `0.6` to `1.0` of its original value.

----

[Texture2D](class_texture2d.md) **linear_accel_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's linear acceleration will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **linear_accel_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum linear acceleration applied to each particle in the direction of motion.

----

[float](class_float.md) **linear_accel_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [linear_accel_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **orbit_velocity_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's orbital velocity will vary along this [CurveTexture](class_curvetexture.md).

**Note:** For 3D orbital velocity, use a [CurveXYZTexture](class_curvexyztexture.md).

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **orbit_velocity_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum orbital velocity applied to each particle. Makes the particles circle around origin. Specified in number of full rotations around origin per second.

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **orbit_velocity_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [orbit_velocity_max](class_particleprocessmaterial.md).

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[bool](class_bool.md) **particle_flag_align_y** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

Align Y axis of particle with the direction of its velocity.

----

[bool](class_bool.md) **particle_flag_damping_as_friction** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

Changes the behavior of the damping properties from a linear deceleration to a deceleration based on speed percentage.

----

[bool](class_bool.md) **particle_flag_disable_z** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

If `true`, particles will not move on the z axis.

----

[bool](class_bool.md) **particle_flag_inherit_emitter_scale** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

If `true`, particles will inherit the scale of the emitter.

**Note:** This has no effect when [GPUParticles3D.local_coords](class_gpuparticles3d.md) is `true`, since particles in local space are already affected by the emitter's scale.

----

[bool](class_bool.md) **particle_flag_preserve_color** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

If `true`, preserves the color given by manual emission. To use when using [GPUParticles3D.emit_particle()](class_gpuparticles3d.md) or when working with subemitters.

----

[bool](class_bool.md) **particle_flag_rotate_y** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const|

If `true`, particles rotate around Y axis by [angle_min](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **radial_accel_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's radial acceleration will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **radial_accel_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum radial acceleration applied to each particle. Makes particle accelerate away from the origin or towards it if negative.

----

[float](class_float.md) **radial_accel_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [radial_accel_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **radial_velocity_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

A [CurveTexture](class_curvetexture.md) that defines the velocity over the particle's lifetime away (or toward) the [velocity_pivot](class_particleprocessmaterial.md).

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **radial_velocity_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum radial velocity applied to each particle. Makes particles move away from the [velocity_pivot](class_particleprocessmaterial.md), or toward it if negative.

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[float](class_float.md) **radial_velocity_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum radial velocity applied to each particle. Makes particles move away from the [velocity_pivot](class_particleprocessmaterial.md), or toward it if negative.

**Note:** Animated velocities will not be affected by damping, use [velocity_limit_curve](class_particleprocessmaterial.md) instead.

----

[Vector3](class_vector3.md) **rotation_3d_max** [🔗](class_particleprocessmaterial.md)

- |void| **set_rotation_3d_max**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation_3d_max**()

The maximum 3D orientation, in degrees. Works only in 3D and if [use_rotation_3d](class_particleprocessmaterial.md) is enabled.

----

[Vector3](class_vector3.md) **rotation_3d_min** [🔗](class_particleprocessmaterial.md)

- |void| **set_rotation_3d_min**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation_3d_min**()

The minimum 3D orientation, in degrees. Works only in 3D and if [use_rotation_3d](class_particleprocessmaterial.md) is enabled.

----

[Texture2D](class_texture2d.md) **rotation_velocity_3d_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_rotation_velocity_3d_curve**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_rotation_velocity_3d_curve**()

Rotation velocity curve over lifetime, per-axis. Enable [use_rotation_velocity_3d](class_particleprocessmaterial.md) to use this.

----

[Vector3](class_vector3.md) **rotation_velocity_3d_max** [🔗](class_particleprocessmaterial.md)

- |void| **set_rotation_velocity_3d_max**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation_velocity_3d_max**()

Maximum 3D rotation velocity on the particle's local axis. Enable [use_rotation_velocity_3d](class_particleprocessmaterial.md) to use this.

----

[Vector3](class_vector3.md) **rotation_velocity_3d_min** [🔗](class_particleprocessmaterial.md)

- |void| **set_rotation_velocity_3d_min**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation_velocity_3d_min**()

Minimum 3D rotation velocity on the particle's local axis. Enable [use_rotation_velocity_3d](class_particleprocessmaterial.md) to use this.

----

[Vector3](class_vector3.md) **scale_3d_max** [🔗](class_particleprocessmaterial.md)

- |void| **set_scale_3d_max**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_scale_3d_max**()

The maximum value of the random scale vector for each particle.

Works only if [use_scale_3d](class_particleprocessmaterial.md) is enabled.

----

[Vector3](class_vector3.md) **scale_3d_min** [🔗](class_particleprocessmaterial.md)

- |void| **set_scale_3d_min**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_scale_3d_min**()

The minimum value of the random scale vector for each particle.

Works only if [use_scale_3d](class_particleprocessmaterial.md) is enabled.

----

[Texture2D](class_texture2d.md) **scale_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's scale will vary along this [CurveTexture](class_curvetexture.md) over its lifetime. If a [CurveXYZTexture](class_curvexyztexture.md) is supplied instead, the scale will be separated per-axis.

----

[float](class_float.md) **scale_max** = `1.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum initial scale applied to each particle.

----

[float](class_float.md) **scale_min** = `1.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [scale_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **scale_over_velocity_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Either a [CurveTexture](class_curvetexture.md) or a [CurveXYZTexture](class_curvexyztexture.md) that scales each particle based on its velocity.

----

[float](class_float.md) **scale_over_velocity_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum velocity value reference for [scale_over_velocity_curve](class_particleprocessmaterial.md).

[scale_over_velocity_curve](class_particleprocessmaterial.md) will be interpolated between [scale_over_velocity_min](class_particleprocessmaterial.md) and [scale_over_velocity_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **scale_over_velocity_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum velocity value reference for [scale_over_velocity_curve](class_particleprocessmaterial.md).

[scale_over_velocity_curve](class_particleprocessmaterial.md) will be interpolated between [scale_over_velocity_min](class_particleprocessmaterial.md) and [scale_over_velocity_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **spread** = `45.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_spread**(value\: [float](class_float.md))
- [float](class_float.md) **get_spread**()

Each particle's initial direction range from `+spread` to `-spread` degrees.

----

[int](class_int.md) **sub_emitter_amount_at_collision** [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_amount_at_collision**(value\: [int](class_int.md))
- [int](class_int.md) **get_sub_emitter_amount_at_collision**()

The amount of particles to spawn from the subemitter node when a collision occurs. When combined with [COLLISION_HIDE_ON_CONTACT](class_particleprocessmaterial.md) on the main particles material, this can be used to achieve effects such as raindrops hitting the ground.

**Note:** This value shouldn't exceed [GPUParticles2D.amount](class_gpuparticles2d.md) or [GPUParticles3D.amount](class_gpuparticles3d.md) defined on the *subemitter node* (not the main node), relative to the subemitter's particle lifetime. If the number of particles is exceeded, no new particles will spawn from the subemitter until enough particles have expired.

----

[int](class_int.md) **sub_emitter_amount_at_end** [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_amount_at_end**(value\: [int](class_int.md))
- [int](class_int.md) **get_sub_emitter_amount_at_end**()

The amount of particles to spawn from the subemitter node when the particle expires.

**Note:** This value shouldn't exceed [GPUParticles2D.amount](class_gpuparticles2d.md) or [GPUParticles3D.amount](class_gpuparticles3d.md) defined on the *subemitter node* (not the main node), relative to the subemitter's particle lifetime. If the number of particles is exceeded, no new particles will spawn from the subemitter until enough particles have expired.

----

[int](class_int.md) **sub_emitter_amount_at_start** [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_amount_at_start**(value\: [int](class_int.md))
- [int](class_int.md) **get_sub_emitter_amount_at_start**()

The amount of particles to spawn from the subemitter node when the particle spawns.

**Note:** This value shouldn't exceed [GPUParticles2D.amount](class_gpuparticles2d.md) or [GPUParticles3D.amount](class_gpuparticles3d.md) defined on the *subemitter node* (not the main node), relative to the subemitter's particle lifetime. If the number of particles is exceeded, no new particles will spawn from the subemitter until enough particles have expired.

----

[float](class_float.md) **sub_emitter_frequency** [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_frequency**(value\: [float](class_float.md))
- [float](class_float.md) **get_sub_emitter_frequency**()

The frequency at which particles should be emitted from the subemitter node. One particle will be spawned every [sub_emitter_frequency](class_particleprocessmaterial.md) seconds.

**Note:** This value shouldn't exceed [GPUParticles2D.amount](class_gpuparticles2d.md) or [GPUParticles3D.amount](class_gpuparticles3d.md) defined on the *subemitter node* (not the main node), relative to the subemitter's particle lifetime. If the number of particles is exceeded, no new particles will spawn from the subemitter until enough particles have expired.

----

[bool](class_bool.md) **sub_emitter_keep_velocity** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_keep_velocity**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_sub_emitter_keep_velocity**()

If `true`, the subemitter inherits the parent particle's velocity when it spawns.

----

[SubEmitterMode](class_particleprocessmaterial.md) **sub_emitter_mode** = `0` [🔗](class_particleprocessmaterial.md)

- |void| **set_sub_emitter_mode**(value\: [SubEmitterMode](class_particleprocessmaterial.md))
- [SubEmitterMode](class_particleprocessmaterial.md) **get_sub_emitter_mode**()

The particle subemitter mode (see [GPUParticles2D.sub_emitter](class_gpuparticles2d.md) and [GPUParticles3D.sub_emitter](class_gpuparticles3d.md)).

----

[Texture2D](class_texture2d.md) **tangential_accel_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's tangential acceleration will vary along this [CurveTexture](class_curvetexture.md).

----

[float](class_float.md) **tangential_accel_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum tangential acceleration applied to each particle. Tangential acceleration is perpendicular to the particle's velocity giving the particles a swirling motion.

----

[float](class_float.md) **tangential_accel_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum equivalent of [tangential_accel_max](class_particleprocessmaterial.md).

----

[bool](class_bool.md) **turbulence_enabled** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_turbulence_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_turbulence_enabled**()

If `true`, enables turbulence for the particle system. Turbulence can be used to vary particle movement according to its position (based on a 3D noise pattern). In 3D, [GPUParticlesAttractorVectorField3D](class_gpuparticlesattractorvectorfield3d.md) with [NoiseTexture3D](class_noisetexture3d.md) can be used as an alternative to turbulence that works in world space and with multiple particle systems reacting in the same way.

**Note:** Enabling turbulence has a high performance cost on the GPU. Only enable turbulence on a few particle systems at once at most, and consider disabling it when targeting mobile/web platforms.

----

[float](class_float.md) **turbulence_influence_max** = `0.1` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum turbulence influence on each particle.

The actual amount of turbulence influence on each particle is calculated as a random value between [turbulence_influence_min](class_particleprocessmaterial.md) and [turbulence_influence_max](class_particleprocessmaterial.md) and multiplied by the amount of turbulence influence from [turbulence_influence_over_life](class_particleprocessmaterial.md).

----

[float](class_float.md) **turbulence_influence_min** = `0.1` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum turbulence influence on each particle.

The actual amount of turbulence influence on each particle is calculated as a random value between [turbulence_influence_min](class_particleprocessmaterial.md) and [turbulence_influence_max](class_particleprocessmaterial.md) and multiplied by the amount of turbulence influence from [turbulence_influence_over_life](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **turbulence_influence_over_life** [🔗](class_particleprocessmaterial.md)

- |void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Each particle's amount of turbulence will be influenced along this [CurveTexture](class_curvetexture.md) over its life time.

----

[float](class_float.md) **turbulence_initial_displacement_max** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Maximum displacement of each particle's spawn position by the turbulence.

The actual amount of displacement will be a factor of the underlying turbulence multiplied by a random value between [turbulence_initial_displacement_min](class_particleprocessmaterial.md) and [turbulence_initial_displacement_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **turbulence_initial_displacement_min** = `0.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const|

Minimum displacement of each particle's spawn position by the turbulence.

The actual amount of displacement will be a factor of the underlying turbulence multiplied by a random value between [turbulence_initial_displacement_min](class_particleprocessmaterial.md) and [turbulence_initial_displacement_max](class_particleprocessmaterial.md).

----

[float](class_float.md) **turbulence_noise_scale** = `9.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_turbulence_noise_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_turbulence_noise_scale**()

This value controls the overall scale/frequency of the turbulence noise pattern.

A small scale will result in smaller features with more detail while a high scale will result in smoother noise with larger features.

----

[Vector3](class_vector3.md) **turbulence_noise_speed** = `Vector3(0, 0, 0)` [🔗](class_particleprocessmaterial.md)

- |void| **set_turbulence_noise_speed**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_turbulence_noise_speed**()

A scrolling velocity for the turbulence field. This sets a directional trend for the pattern to move in over time.

The default value of `Vector3(0, 0, 0)` turns off the scrolling.

----

[float](class_float.md) **turbulence_noise_speed_random** = `0.2` [🔗](class_particleprocessmaterial.md)

- |void| **set_turbulence_noise_speed_random**(value\: [float](class_float.md))
- [float](class_float.md) **get_turbulence_noise_speed_random**()

The in-place rate of change of the turbulence field. This defines how quickly the noise pattern varies over time.

A value of 0.0 will result in a fixed pattern.

----

[float](class_float.md) **turbulence_noise_strength** = `1.0` [🔗](class_particleprocessmaterial.md)

- |void| **set_turbulence_noise_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_turbulence_noise_strength**()

The turbulence noise strength. Increasing this will result in a stronger, more contrasting, flow pattern.

----

[bool](class_bool.md) **use_rotation_3d** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_use_rotation_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_rotation_3d**()

Enable the usage of [rotation_3d_min](class_particleprocessmaterial.md) and [rotation_3d_max](class_particleprocessmaterial.md).

----

[bool](class_bool.md) **use_rotation_velocity_3d** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_using_rotation_velocity_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_rotation_velocity_3d**()

Enable 3D rotation velocity.

----

[bool](class_bool.md) **use_scale_3d** = `false` [🔗](class_particleprocessmaterial.md)

- |void| **set_use_scale_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_scale_3d**()

Enable the usage of [scale_3d_min](class_particleprocessmaterial.md) and [scale_3d_max](class_particleprocessmaterial.md).

----

[Texture2D](class_texture2d.md) **velocity_limit_curve** [🔗](class_particleprocessmaterial.md)

- |void| **set_velocity_limit_curve**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_velocity_limit_curve**()

A [CurveTexture](class_curvetexture.md) that defines the maximum velocity of a particle during its lifetime.

----

[Vector3](class_vector3.md) **velocity_pivot** = `Vector3(0, 0, 0)` [🔗](class_particleprocessmaterial.md)

- |void| **set_velocity_pivot**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_velocity_pivot**()

A pivot point used to calculate radial and orbital velocity of particles.

----

## Method Descriptions

[Vector2](class_vector2.md) **get_param**(param\: [Parameter](class_particleprocessmaterial.md)) |const| [🔗](class_particleprocessmaterial.md)

Returns the minimum and maximum values of the given `param` as a vector.

The `x` component of the returned vector corresponds to minimum and the `y` component corresponds to maximum.

----

[float](class_float.md) **get_param_max**(param\: [Parameter](class_particleprocessmaterial.md)) |const| [🔗](class_particleprocessmaterial.md)

Returns the maximum value range for the given parameter.

----

[float](class_float.md) **get_param_min**(param\: [Parameter](class_particleprocessmaterial.md)) |const| [🔗](class_particleprocessmaterial.md)

Returns the minimum value range for the given parameter.

----

[Texture2D](class_texture2d.md) **get_param_texture**(param\: [Parameter](class_particleprocessmaterial.md)) |const| [🔗](class_particleprocessmaterial.md)

Returns the [Texture2D](class_texture2d.md) used by the specified parameter.

----

[bool](class_bool.md) **get_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md)) |const| [🔗](class_particleprocessmaterial.md)

Returns `true` if the specified particle flag is enabled.

----

|void| **set_param**(param\: [Parameter](class_particleprocessmaterial.md), value\: [Vector2](class_vector2.md)) [🔗](class_particleprocessmaterial.md)

Sets the minimum and maximum values of the given `param`.

The `x` component of the argument vector corresponds to minimum and the `y` component corresponds to maximum.

----

|void| **set_param_max**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md)) [🔗](class_particleprocessmaterial.md)

Sets the maximum value range for the given parameter.

----

|void| **set_param_min**(param\: [Parameter](class_particleprocessmaterial.md), value\: [float](class_float.md)) [🔗](class_particleprocessmaterial.md)

Sets the minimum value range for the given parameter.

----

|void| **set_param_texture**(param\: [Parameter](class_particleprocessmaterial.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_particleprocessmaterial.md)

Sets the [Texture2D](class_texture2d.md) for the specified [Parameter](class_particleprocessmaterial.md).

----

|void| **set_particle_flag**(particle_flag\: [ParticleFlags](class_particleprocessmaterial.md), enable\: [bool](class_bool.md)) [🔗](class_particleprocessmaterial.md)

Sets the `particle_flag` to `enable`.
