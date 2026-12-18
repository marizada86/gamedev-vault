---
title: "PhysicsServer2DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsserver2dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsserver2dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsserver2dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3aa1bfa75b374fff5450335ef2217ca16d7d05827d47d87428b79edd4981773c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsServer2DExtension

**Inherits:** [PhysicsServer2D](class_physicsserver2d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsServer2D](class_physicsserver2d.md) implementations.

## Description

This class extends [PhysicsServer2D](class_physicsserver2d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsServer2D](class_physicsserver2d.md).

## Methods

| \|void\| | [_area_add_shape](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_area_attach_canvas_instance_id](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_attach_object_instance_id](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_clear_shapes](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_area_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [int](class_int.md) | [_area_get_canvas_instance_id](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_collision_layer](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_collision_mask](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_object_instance_id](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_area_get_param](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_area_get_shape](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_shape_count](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform2D](class_transform2d.md) | [_area_get_shape_transform](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_area_get_space](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform2D](class_transform2d.md) | [_area_get_transform](class_physicsserver2dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_area_remove_shape](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_area_monitor_callback](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_collision_layer](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_collision_mask](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_monitor_callback](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_monitorable](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_param](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver2d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_pickable](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), pickable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape_disabled](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape_transform](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_space](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_transform](class_physicsserver2dextension.md)(area\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_collision_exception](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_central_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_torque](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_shape](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_central_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_central_impulse](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_impulse](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_torque](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_torque_impulse](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), impulse\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_attach_canvas_instance_id](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_attach_object_instance_id](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_clear_shapes](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_body_collide_shape](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), body_shape\: [int](class_int.md), shape\: [RID](class_rid.md), shape_xform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), r_results\: `void*`, result_max\: [int](class_int.md), r_result_count\: `int32_t*`) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_body_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [int](class_int.md) | [_body_get_canvas_instance_id](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [_body_get_collision_exceptions](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_collision_layer](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_collision_mask](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_body_get_collision_priority](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_body_get_constant_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_body_get_constant_torque](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_body_get_contacts_reported_depth_threshold](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [CCDMode](class_physicsserver2d.md) | [_body_get_continuous_collision_detection_mode](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md) | [_body_get_direct_state](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_body_get_max_contacts_reported](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [BodyMode](class_physicsserver2d.md) | [_body_get_mode](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_object_instance_id](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_body_get_param](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_body_get_shape](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_shape_count](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform2D](class_transform2d.md) | [_body_get_shape_transform](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_body_get_space](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_body_get_state](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_body_is_omitting_force_integration](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_body_remove_collision_exception](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_remove_shape](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_reset_mass_properties](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_axis_velocity](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), axis_velocity\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_layer](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_mask](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_priority](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), priority\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_constant_force](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_constant_torque](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_contacts_reported_depth_threshold](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), threshold\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_continuous_collision_detection_mode](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), mode\: [CCDMode](class_physicsserver2d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_force_integration_callback](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_max_contacts_reported](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), amount\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_mode](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver2d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_omit_force_integration](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_param](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver2d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_pickable](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), pickable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape_as_one_way_collision](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), enable\: [bool](class_bool.md), margin\: [float](class_float.md), direction\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape_disabled](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape_transform](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_space](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_state](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver2d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_state_sync_callback](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_body_test_motion](class_physicsserver2dextension.md)(body\: [RID](class_rid.md), from\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collide_separation_ray\: [bool](class_bool.md), recovery_as_collision\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionMotionResult*`) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_capsule_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_circle_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_concave_polygon_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_convex_polygon_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [float](class_float.md) | [_damped_spring_joint_get_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [DampedSpringParam](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_damped_spring_joint_set_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [DampedSpringParam](class_physicsserver2d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_end_sync](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_finish](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_flush_queries](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_free_rid](class_physicsserver2dextension.md)(rid\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_get_process_info](class_physicsserver2dextension.md)(process_info\: [ProcessInfo](class_physicsserver2d.md)) \|virtual\| \|required\| |
| \|void\| | [_init](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_is_flushing_queries](class_physicsserver2dextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_joint_clear](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_joint_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_joint_disable_collisions_between_bodies](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_joint_get_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [JointParam](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [JointType](class_physicsserver2d.md) | [_joint_get_type](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_joint_is_disabled_collisions_between_bodies](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_joint_make_damped_spring](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), anchor_a\: [Vector2](class_vector2.md), anchor_b\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_groove](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), a_groove1\: [Vector2](class_vector2.md), a_groove2\: [Vector2](class_vector2.md), b_anchor\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_pin](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), anchor\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_set_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [JointParam](class_physicsserver2d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_pin_joint_get_flag](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), flag\: [PinJointFlag](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_pin_joint_get_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_pin_joint_set_flag](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), flag\: [PinJointFlag](class_physicsserver2d.md), enabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_pin_joint_set_param](class_physicsserver2dextension.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver2d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_rectangle_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_segment_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_separation_ray_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_set_active](class_physicsserver2dextension.md)(active\: [bool](class_bool.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_shape_collide](class_physicsserver2dextension.md)(shape_A\: [RID](class_rid.md), xform_A\: [Transform2D](class_transform2d.md), motion_A\: [Vector2](class_vector2.md), shape_B\: [RID](class_rid.md), xform_B\: [Transform2D](class_transform2d.md), motion_B\: [Vector2](class_vector2.md), r_results\: `void*`, result_max\: [int](class_int.md), r_result_count\: `int32_t*`) \|virtual\| \|required\| |
| [float](class_float.md) | [_shape_get_custom_solver_bias](class_physicsserver2dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_shape_get_data](class_physicsserver2dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [ShapeType](class_physicsserver2d.md) | [_shape_get_type](class_physicsserver2dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_shape_set_custom_solver_bias](class_physicsserver2dextension.md)(shape\: [RID](class_rid.md), bias\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_shape_set_data](class_physicsserver2dextension.md)(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_space_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [int](class_int.md) | [_space_get_contact_count](class_physicsserver2dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [_space_get_contacts](class_physicsserver2dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) | [_space_get_direct_state](class_physicsserver2dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_space_get_param](class_physicsserver2dextension.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver2d.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_space_is_active](class_physicsserver2dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_space_set_active](class_physicsserver2dextension.md)(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_space_set_debug_contacts](class_physicsserver2dextension.md)(space\: [RID](class_rid.md), max_contacts\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_space_set_param](class_physicsserver2dextension.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver2d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_step](class_physicsserver2dextension.md)(step\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_sync](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_world_boundary_shape_create](class_physicsserver2dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [body_test_motion_is_excluding_body](class_physicsserver2dextension.md)(body\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [body_test_motion_is_excluding_object](class_physicsserver2dextension.md)(object\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

|void| **_area_add_shape**(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_add_shape()](class_physicsserver2d.md).

----

|void| **_area_attach_canvas_instance_id**(area\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_attach_canvas_instance_id()](class_physicsserver2d.md).

----

|void| **_area_attach_object_instance_id**(area\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_attach_object_instance_id()](class_physicsserver2d.md).

----

|void| **_area_clear_shapes**(area\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_clear_shapes()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_area_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_create()](class_physicsserver2d.md).

----

[int](class_int.md) **_area_get_canvas_instance_id**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_canvas_instance_id()](class_physicsserver2d.md).

----

[int](class_int.md) **_area_get_collision_layer**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_collision_layer()](class_physicsserver2d.md).

----

[int](class_int.md) **_area_get_collision_mask**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_collision_mask()](class_physicsserver2d.md).

----

[int](class_int.md) **_area_get_object_instance_id**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_object_instance_id()](class_physicsserver2d.md).

----

[Variant](class_variant.md) **_area_get_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_param()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_area_get_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_shape()](class_physicsserver2d.md).

----

[int](class_int.md) **_area_get_shape_count**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_shape_count()](class_physicsserver2d.md).

----

[Transform2D](class_transform2d.md) **_area_get_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_shape_transform()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_area_get_space**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_space()](class_physicsserver2d.md).

----

[Transform2D](class_transform2d.md) **_area_get_transform**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_get_transform()](class_physicsserver2d.md).

----

|void| **_area_remove_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_remove_shape()](class_physicsserver2d.md).

----

|void| **_area_set_area_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_area_monitor_callback()](class_physicsserver2d.md).

----

|void| **_area_set_collision_layer**(area\: [RID](class_rid.md), layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_collision_layer()](class_physicsserver2d.md).

----

|void| **_area_set_collision_mask**(area\: [RID](class_rid.md), mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_collision_mask()](class_physicsserver2d.md).

----

|void| **_area_set_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_monitor_callback()](class_physicsserver2d.md).

----

|void| **_area_set_monitorable**(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_monitorable()](class_physicsserver2d.md).

----

|void| **_area_set_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver2d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_param()](class_physicsserver2d.md).

----

|void| **_area_set_pickable**(area\: [RID](class_rid.md), pickable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

If set to `true`, allows the area with the given [RID](class_rid.md) to detect mouse inputs when the mouse cursor is hovering on it.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `area_set_pickable` method. Corresponds to [CollisionObject2D.input_pickable](class_collisionobject2d.md).

----

|void| **_area_set_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_shape()](class_physicsserver2d.md).

----

|void| **_area_set_shape_disabled**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_shape_disabled()](class_physicsserver2d.md).

----

|void| **_area_set_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_shape_transform()](class_physicsserver2d.md).

----

|void| **_area_set_space**(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_space()](class_physicsserver2d.md).

----

|void| **_area_set_transform**(area\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.area_set_transform()](class_physicsserver2d.md).

----

|void| **_body_add_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_add_collision_exception()](class_physicsserver2d.md).

----

|void| **_body_add_constant_central_force**(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_add_constant_central_force()](class_physicsserver2d.md).

----

|void| **_body_add_constant_force**(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_add_constant_force()](class_physicsserver2d.md).

----

|void| **_body_add_constant_torque**(body\: [RID](class_rid.md), torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_add_constant_torque()](class_physicsserver2d.md).

----

|void| **_body_add_shape**(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_add_shape()](class_physicsserver2d.md).

----

|void| **_body_apply_central_force**(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_central_force()](class_physicsserver2d.md).

----

|void| **_body_apply_central_impulse**(body\: [RID](class_rid.md), impulse\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_central_impulse()](class_physicsserver2d.md).

----

|void| **_body_apply_force**(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_force()](class_physicsserver2d.md).

----

|void| **_body_apply_impulse**(body\: [RID](class_rid.md), impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_impulse()](class_physicsserver2d.md).

----

|void| **_body_apply_torque**(body\: [RID](class_rid.md), torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_torque()](class_physicsserver2d.md).

----

|void| **_body_apply_torque_impulse**(body\: [RID](class_rid.md), impulse\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_apply_torque_impulse()](class_physicsserver2d.md).

----

|void| **_body_attach_canvas_instance_id**(body\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_attach_canvas_instance_id()](class_physicsserver2d.md).

----

|void| **_body_attach_object_instance_id**(body\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_attach_object_instance_id()](class_physicsserver2d.md).

----

|void| **_body_clear_shapes**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_clear_shapes()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_body_collide_shape**(body\: [RID](class_rid.md), body_shape\: [int](class_int.md), shape\: [RID](class_rid.md), shape_xform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), r_results\: `void*`, result_max\: [int](class_int.md), r_result_count\: `int32_t*`) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Given a `body`, a `shape`, and their respective parameters, this method should return `true` if a collision between the two would occur, with additional details passed in `r_results`.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `shape_collide` method. Corresponds to [PhysicsDirectSpaceState2D.collide_shape()](class_physicsdirectspacestate2d.md).

----

[RID](class_rid.md) **_body_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_create()](class_physicsserver2d.md).

----

[int](class_int.md) **_body_get_canvas_instance_id**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_canvas_instance_id()](class_physicsserver2d.md).

----

[Array](class_array.md)\[[RID](class_rid.md)\] **_body_get_collision_exceptions**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Returns the [RID](class_rid.md)s of all bodies added as collision exceptions for the given `body`. See also [_body_add_collision_exception()](class_physicsserver2dextension.md) and [_body_remove_collision_exception()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `body_get_collision_exceptions` method. Corresponds to [PhysicsBody2D.get_collision_exceptions()](class_physicsbody2d.md).

----

[int](class_int.md) **_body_get_collision_layer**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_collision_layer()](class_physicsserver2d.md).

----

[int](class_int.md) **_body_get_collision_mask**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_collision_mask()](class_physicsserver2d.md).

----

[float](class_float.md) **_body_get_collision_priority**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_collision_priority()](class_physicsserver2d.md).

----

[Vector2](class_vector2.md) **_body_get_constant_force**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_constant_force()](class_physicsserver2d.md).

----

[float](class_float.md) **_body_get_constant_torque**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_constant_torque()](class_physicsserver2d.md).

----

[float](class_float.md) **_body_get_contacts_reported_depth_threshold**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `body_get_contacts_reported_depth_threshold` method.

**Note:** This method is currently unused by Godot's default physics implementation.

----

[CCDMode](class_physicsserver2d.md) **_body_get_continuous_collision_detection_mode**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_continuous_collision_detection_mode()](class_physicsserver2d.md).

----

[PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md) **_body_get_direct_state**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_direct_state()](class_physicsserver2d.md).

----

[int](class_int.md) **_body_get_max_contacts_reported**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_max_contacts_reported()](class_physicsserver2d.md).

----

[BodyMode](class_physicsserver2d.md) **_body_get_mode**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_mode()](class_physicsserver2d.md).

----

[int](class_int.md) **_body_get_object_instance_id**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_object_instance_id()](class_physicsserver2d.md).

----

[Variant](class_variant.md) **_body_get_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_param()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_body_get_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_shape()](class_physicsserver2d.md).

----

[int](class_int.md) **_body_get_shape_count**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_shape_count()](class_physicsserver2d.md).

----

[Transform2D](class_transform2d.md) **_body_get_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_shape_transform()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_body_get_space**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_space()](class_physicsserver2d.md).

----

[Variant](class_variant.md) **_body_get_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_get_state()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_body_is_omitting_force_integration**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_is_omitting_force_integration()](class_physicsserver2d.md).

----

|void| **_body_remove_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_remove_collision_exception()](class_physicsserver2d.md).

----

|void| **_body_remove_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_remove_shape()](class_physicsserver2d.md).

----

|void| **_body_reset_mass_properties**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_reset_mass_properties()](class_physicsserver2d.md).

----

|void| **_body_set_axis_velocity**(body\: [RID](class_rid.md), axis_velocity\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_axis_velocity()](class_physicsserver2d.md).

----

|void| **_body_set_collision_layer**(body\: [RID](class_rid.md), layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_collision_layer()](class_physicsserver2d.md).

----

|void| **_body_set_collision_mask**(body\: [RID](class_rid.md), mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_collision_mask()](class_physicsserver2d.md).

----

|void| **_body_set_collision_priority**(body\: [RID](class_rid.md), priority\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_collision_priority()](class_physicsserver2d.md).

----

|void| **_body_set_constant_force**(body\: [RID](class_rid.md), force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_constant_force()](class_physicsserver2d.md).

----

|void| **_body_set_constant_torque**(body\: [RID](class_rid.md), torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_constant_torque()](class_physicsserver2d.md).

----

|void| **_body_set_contacts_reported_depth_threshold**(body\: [RID](class_rid.md), threshold\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `body_set_contacts_reported_depth_threshold` method.

**Note:** This method is currently unused by Godot's default physics implementation.

----

|void| **_body_set_continuous_collision_detection_mode**(body\: [RID](class_rid.md), mode\: [CCDMode](class_physicsserver2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_continuous_collision_detection_mode()](class_physicsserver2d.md).

----

|void| **_body_set_force_integration_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_force_integration_callback()](class_physicsserver2d.md).

----

|void| **_body_set_max_contacts_reported**(body\: [RID](class_rid.md), amount\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_max_contacts_reported()](class_physicsserver2d.md).

----

|void| **_body_set_mode**(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_mode()](class_physicsserver2d.md).

----

|void| **_body_set_omit_force_integration**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_omit_force_integration()](class_physicsserver2d.md).

----

|void| **_body_set_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver2d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_param()](class_physicsserver2d.md).

----

|void| **_body_set_pickable**(body\: [RID](class_rid.md), pickable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

If set to `true`, allows the body with the given [RID](class_rid.md) to detect mouse inputs when the mouse cursor is hovering on it.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `body_set_pickable` method. Corresponds to [CollisionObject2D.input_pickable](class_collisionobject2d.md).

----

|void| **_body_set_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_shape()](class_physicsserver2d.md).

----

|void| **_body_set_shape_as_one_way_collision**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), enable\: [bool](class_bool.md), margin\: [float](class_float.md), direction\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_shape_as_one_way_collision()](class_physicsserver2d.md).

----

|void| **_body_set_shape_disabled**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_shape_disabled()](class_physicsserver2d.md).

----

|void| **_body_set_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_shape_transform()](class_physicsserver2d.md).

----

|void| **_body_set_space**(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_space()](class_physicsserver2d.md).

----

|void| **_body_set_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver2d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_set_state()](class_physicsserver2d.md).

----

|void| **_body_set_state_sync_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Assigns the `body` to call the given `callable` during the synchronization phase of the loop, before [_step()](class_physicsserver2dextension.md) is called. See also [_sync()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D.body_set_state_sync_callback()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_body_test_motion**(body\: [RID](class_rid.md), from\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collide_separation_ray\: [bool](class_bool.md), recovery_as_collision\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionMotionResult*`) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.body_test_motion()](class_physicsserver2d.md). Unlike the exposed implementation, this method does not receive all of the arguments inside a [PhysicsTestMotionParameters2D](class_physicstestmotionparameters2d.md).

----

[RID](class_rid.md) **_capsule_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.capsule_shape_create()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_circle_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.circle_shape_create()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_concave_polygon_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.concave_polygon_shape_create()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_convex_polygon_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.convex_polygon_shape_create()](class_physicsserver2d.md).

----

[float](class_float.md) **_damped_spring_joint_get_param**(joint\: [RID](class_rid.md), param\: [DampedSpringParam](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.damped_spring_joint_get_param()](class_physicsserver2d.md).

----

|void| **_damped_spring_joint_set_param**(joint\: [RID](class_rid.md), param\: [DampedSpringParam](class_physicsserver2d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.damped_spring_joint_set_param()](class_physicsserver2d.md).

----

|void| **_end_sync**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called to indicate that the physics server has stopped synchronizing. It is in the loop's iteration/physics phase, and can access physics objects even if running on a separate thread. See also [_sync()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `end_sync` method.

----

|void| **_finish**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called when the main loop finalizes to shut down the physics server. See also [MainLoop._finalize()](class_mainloop.md) and [_init()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `finish` method.

----

|void| **_flush_queries**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called every physics step before [_step()](class_physicsserver2dextension.md) to process all remaining queries.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `flush_queries` method.

----

|void| **_free_rid**(rid\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.free_rid()](class_physicsserver2d.md).

----

[int](class_int.md) **_get_process_info**(process_info\: [ProcessInfo](class_physicsserver2d.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.get_process_info()](class_physicsserver2d.md).

----

|void| **_init**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called when the main loop is initialized and creates a new instance of this physics server. See also [MainLoop._initialize()](class_mainloop.md) and [_finish()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `init` method.

----

[bool](class_bool.md) **_is_flushing_queries**() |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable method that should return `true` when the physics server is processing queries. See also [_flush_queries()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `is_flushing_queries` method.

----

|void| **_joint_clear**(joint\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_clear()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_joint_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_create()](class_physicsserver2d.md).

----

|void| **_joint_disable_collisions_between_bodies**(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_disable_collisions_between_bodies()](class_physicsserver2d.md).

----

[float](class_float.md) **_joint_get_param**(joint\: [RID](class_rid.md), param\: [JointParam](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_get_param()](class_physicsserver2d.md).

----

[JointType](class_physicsserver2d.md) **_joint_get_type**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_get_type()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_joint_is_disabled_collisions_between_bodies**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_is_disabled_collisions_between_bodies()](class_physicsserver2d.md).

----

|void| **_joint_make_damped_spring**(joint\: [RID](class_rid.md), anchor_a\: [Vector2](class_vector2.md), anchor_b\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_make_damped_spring()](class_physicsserver2d.md).

----

|void| **_joint_make_groove**(joint\: [RID](class_rid.md), a_groove1\: [Vector2](class_vector2.md), a_groove2\: [Vector2](class_vector2.md), b_anchor\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_make_groove()](class_physicsserver2d.md).

----

|void| **_joint_make_pin**(joint\: [RID](class_rid.md), anchor\: [Vector2](class_vector2.md), body_a\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_make_pin()](class_physicsserver2d.md).

----

|void| **_joint_set_param**(joint\: [RID](class_rid.md), param\: [JointParam](class_physicsserver2d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.joint_set_param()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_pin_joint_get_flag**(joint\: [RID](class_rid.md), flag\: [PinJointFlag](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.pin_joint_get_flag()](class_physicsserver2d.md).

----

[float](class_float.md) **_pin_joint_get_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.pin_joint_get_param()](class_physicsserver2d.md).

----

|void| **_pin_joint_set_flag**(joint\: [RID](class_rid.md), flag\: [PinJointFlag](class_physicsserver2d.md), enabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.pin_joint_set_flag()](class_physicsserver2d.md).

----

|void| **_pin_joint_set_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver2d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.pin_joint_set_param()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_rectangle_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.rectangle_shape_create()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_segment_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.segment_shape_create()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_separation_ray_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.separation_ray_shape_create()](class_physicsserver2d.md).

----

|void| **_set_active**(active\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.set_active()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_shape_collide**(shape_A\: [RID](class_rid.md), xform_A\: [Transform2D](class_transform2d.md), motion_A\: [Vector2](class_vector2.md), shape_B\: [RID](class_rid.md), xform_B\: [Transform2D](class_transform2d.md), motion_B\: [Vector2](class_vector2.md), r_results\: `void*`, result_max\: [int](class_int.md), r_result_count\: `int32_t*`) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Given two shapes and their parameters, should return `true` if a collision between the two would occur, with additional details passed in `r_results`.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `shape_collide` method. Corresponds to [PhysicsDirectSpaceState2D.collide_shape()](class_physicsdirectspacestate2d.md).

----

[float](class_float.md) **_shape_get_custom_solver_bias**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Should return the custom solver bias of the given `shape`, which defines how much bodies are forced to separate on contact when this shape is involved.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `shape_get_custom_solver_bias` method. Corresponds to [Shape2D.custom_solver_bias](class_shape2d.md).

----

[Variant](class_variant.md) **_shape_get_data**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.shape_get_data()](class_physicsserver2d.md).

----

[ShapeType](class_physicsserver2d.md) **_shape_get_type**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.shape_get_type()](class_physicsserver2d.md).

----

|void| **_shape_set_custom_solver_bias**(shape\: [RID](class_rid.md), bias\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Should set the custom solver bias for the given `shape`. It defines how much bodies are forced to separate on contact.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `shape_get_custom_solver_bias` method. Corresponds to [Shape2D.custom_solver_bias](class_shape2d.md).

----

|void| **_shape_set_data**(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.shape_set_data()](class_physicsserver2d.md).

----

[RID](class_rid.md) **_space_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_create()](class_physicsserver2d.md).

----

[int](class_int.md) **_space_get_contact_count**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Should return how many contacts have occurred during the last physics step in the given `space`. See also [_space_get_contacts()](class_physicsserver2dextension.md) and [_space_set_debug_contacts()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `space_get_contact_count` method.

----

[PackedVector2Array](class_packedvector2array.md) **_space_get_contacts**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Should return the positions of all contacts that have occurred during the last physics step in the given `space`. See also [_space_get_contact_count()](class_physicsserver2dextension.md) and [_space_set_debug_contacts()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `space_get_contacts` method.

----

[PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **_space_get_direct_state**(space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_get_direct_state()](class_physicsserver2d.md).

----

[float](class_float.md) **_space_get_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver2d.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_get_param()](class_physicsserver2d.md).

----

[bool](class_bool.md) **_space_is_active**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_is_active()](class_physicsserver2d.md).

----

|void| **_space_set_active**(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_set_active()](class_physicsserver2d.md).

----

|void| **_space_set_debug_contacts**(space\: [RID](class_rid.md), max_contacts\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Used internally to allow the given `space` to store contact points, up to `max_contacts`. This is automatically set for the main [World2D](class_world2d.md)'s space when [SceneTree.debug_collisions_hint](class_scenetree.md) is `true`, or by checking "Visible Collision Shapes" in the editor. Only works in debug builds.

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `space_set_debug_contacts` method.

----

|void| **_space_set_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver2d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.space_set_param()](class_physicsserver2d.md).

----

|void| **_step**(step\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called every physics step to process the physics simulation. `step` is the time elapsed since the last physics step, in seconds. It is usually the same as the value returned by [Node.get_physics_process_delta_time()](class_node.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `step` method.

----

|void| **_sync**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Called to indicate that the physics server is synchronizing and cannot access physics states if running on a separate thread. See also [_end_sync()](class_physicsserver2dextension.md).

Overridable version of [PhysicsServer2D](class_physicsserver2d.md)'s internal `sync` method.

----

[RID](class_rid.md) **_world_boundary_shape_create**() |virtual| |required| [🔗](class_physicsserver2dextension.md)

Overridable version of [PhysicsServer2D.world_boundary_shape_create()](class_physicsserver2d.md).

----

[bool](class_bool.md) **body_test_motion_is_excluding_body**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver2dextension.md)

Returns `true` if the body with the given [RID](class_rid.md) is being excluded from [_body_test_motion()](class_physicsserver2dextension.md). See also [Object.get_instance_id()](class_object.md).

----

[bool](class_bool.md) **body_test_motion_is_excluding_object**(object\: [int](class_int.md)) |const| [🔗](class_physicsserver2dextension.md)

Returns `true` if the object with the given instance ID is being excluded from [_body_test_motion()](class_physicsserver2dextension.md). See also [Object.get_instance_id()](class_object.md).
