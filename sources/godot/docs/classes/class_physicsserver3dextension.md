---
title: "PhysicsServer3DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsserver3dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsserver3dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsserver3dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 69d78ff56a46a7878df3f3865371dd5dcd840e28dcf81c276fea2d52becdd638
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsServer3DExtension

**Inherits:** [PhysicsServer3D](class_physicsserver3d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsServer3D](class_physicsserver3d.md) implementations.

## Description

This class extends [PhysicsServer3D](class_physicsserver3d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsServer3D](class_physicsserver3d.md).

## Methods

| \|void\| | [_area_add_shape](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_area_attach_object_instance_id](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_clear_shapes](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_area_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [int](class_int.md) | [_area_get_collision_layer](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_collision_mask](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_object_instance_id](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_area_get_param](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_area_get_shape](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_area_get_shape_count](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform3D](class_transform3d.md) | [_area_get_shape_transform](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_area_get_space](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform3D](class_transform3d.md) | [_area_get_transform](class_physicsserver3dextension.md)(area\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_area_remove_shape](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_area_monitor_callback](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_collision_layer](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_collision_mask](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_monitor_callback](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_monitorable](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_param](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_ray_pickable](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape_disabled](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_shape_transform](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_space](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_area_set_transform](class_physicsserver3dextension.md)(area\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_collision_exception](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_central_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_constant_torque](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_add_shape](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_central_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_central_impulse](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_impulse](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_torque](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_apply_torque_impulse](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_attach_object_instance_id](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), id\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_clear_shapes](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_body_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [_body_get_collision_exceptions](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_collision_layer](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_collision_mask](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_body_get_collision_priority](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_body_get_constant_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_body_get_constant_torque](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_body_get_contacts_reported_depth_threshold](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) | [_body_get_direct_state](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_body_get_max_contacts_reported](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [BodyMode](class_physicsserver3d.md) | [_body_get_mode](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_object_instance_id](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_body_get_param](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_body_get_shape](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_shape_count](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Transform3D](class_transform3d.md) | [_body_get_shape_transform](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_body_get_space](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_body_get_state](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_body_get_user_flags](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_body_is_axis_locked](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_body_is_continuous_collision_detection_enabled](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_body_is_omitting_force_integration](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_body_remove_collision_exception](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_remove_shape](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_reset_mass_properties](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_axis_lock](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_axis_velocity](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), axis_velocity\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_layer](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_mask](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_collision_priority](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), priority\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_constant_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_constant_torque](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_contacts_reported_depth_threshold](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), threshold\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_enable_continuous_collision_detection](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_force_integration_callback](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_max_contacts_reported](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), amount\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_mode](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver3d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_omit_force_integration](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_param](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_ray_pickable](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape_disabled](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_shape_transform](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_space](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_state](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_state_sync_callback](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) \|virtual\| \|required\| |
| \|void\| | [_body_set_user_flags](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), flags\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_body_test_motion](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), from\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), max_collisions\: [int](class_int.md), collide_separation_ray\: [bool](class_bool.md), recovery_as_collision\: [bool](class_bool.md), r_result\: `PhysicsServer3DExtensionMotionResult*`) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_box_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_capsule_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_concave_polygon_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [float](class_float.md) | [_cone_twist_joint_get_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_cone_twist_joint_set_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_convex_polygon_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_custom_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_cylinder_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_end_sync](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_finish](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_flush_queries](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_free_rid](class_physicsserver3dextension.md)(rid\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [Quaternion](class_quaternion.md) | [_generic_6dof_joint_get_angular_target_rotation](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_generic_6dof_joint_get_flag](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_generic_6dof_joint_get_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_generic_6dof_joint_set_angular_target_rotation](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), target_rotation\: [Quaternion](class_quaternion.md)) \|virtual\| \|required\| |
| \|void\| | [_generic_6dof_joint_set_flag](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_generic_6dof_joint_set_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_get_process_info](class_physicsserver3dextension.md)(process_info\: [ProcessInfo](class_physicsserver3d.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_heightmap_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_hinge_joint_get_flag](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_hinge_joint_get_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_hinge_joint_set_flag](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md), enabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_hinge_joint_set_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_init](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_is_flushing_queries](class_physicsserver3dextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_joint_clear](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_joint_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_joint_disable_collisions_between_bodies](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_joint_get_solver_priority](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [JointType](class_physicsserver3d.md) | [_joint_get_type](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_joint_is_disabled_collisions_between_bodies](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_joint_make_cone_twist](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_generic_6dof](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_hinge](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), hinge_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), hinge_B\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_hinge_simple](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), pivot_A\: [Vector3](class_vector3.md), axis_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), pivot_B\: [Vector3](class_vector3.md), axis_B\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_pin](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_make_slider](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_joint_set_solver_priority](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), priority\: [int](class_int.md)) \|virtual\| \|required\| |
| [Vector3](class_vector3.md) | [_pin_joint_get_local_a](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_pin_joint_get_local_b](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_pin_joint_get_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_pin_joint_set_local_a](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_pin_joint_set_local_b](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_pin_joint_set_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_separation_ray_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_set_active](class_physicsserver3dextension.md)(active\: [bool](class_bool.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_shape_get_custom_solver_bias](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_shape_get_data](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_shape_get_margin](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [ShapeType](class_physicsserver3d.md) | [_shape_get_type](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_shape_set_custom_solver_bias](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md), bias\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_shape_set_data](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_shape_set_margin](class_physicsserver3dextension.md)(shape\: [RID](class_rid.md), margin\: [float](class_float.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_slider_joint_get_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_slider_joint_set_param](class_physicsserver3dextension.md)(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_add_collision_exception](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_apply_central_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_apply_central_impulse](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_apply_point_force](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_apply_point_impulse](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_soft_body_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [AABB](class_aabb.md) | [_soft_body_get_bounds](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [_soft_body_get_collision_exceptions](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_soft_body_get_collision_layer](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_soft_body_get_collision_mask](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_damping_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_drag_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_linear_stiffness](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_soft_body_get_point_global_position](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_pressure_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_shrinking_factor](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_soft_body_get_simulation_precision](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_soft_body_get_space](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_soft_body_get_state](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_soft_body_get_total_mass](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_soft_body_is_point_pinned](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_soft_body_move_point](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), global_position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_pin_point](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), pin\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_remove_all_pinned_points](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_remove_collision_exception](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_collision_layer](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_collision_mask](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_damping_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), damping_coefficient\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_drag_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), drag_coefficient\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_linear_stiffness](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), linear_stiffness\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_mesh](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), mesh\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_pressure_coefficient](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), pressure_coefficient\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_ray_pickable](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_shrinking_factor](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), shrinking_factor\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_simulation_precision](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), simulation_precision\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_space](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_state](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), variant\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_total_mass](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), total_mass\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_set_transform](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |
| \|void\| | [_soft_body_update_rendering_server](class_physicsserver3dextension.md)(body\: [RID](class_rid.md), rendering_server_handler\: [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_space_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [int](class_int.md) | [_space_get_contact_count](class_physicsserver3dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [_space_get_contacts](class_physicsserver3dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) | [_space_get_direct_state](class_physicsserver3dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_space_get_param](class_physicsserver3dextension.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_space_is_active](class_physicsserver3dextension.md)(space\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_space_set_active](class_physicsserver3dextension.md)(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_space_set_debug_contacts](class_physicsserver3dextension.md)(space\: [RID](class_rid.md), max_contacts\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_space_set_param](class_physicsserver3dextension.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md), value\: [float](class_float.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_sphere_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| \|void\| | [_step](class_physicsserver3dextension.md)(step\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_sync](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_world_boundary_shape_create](class_physicsserver3dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [body_test_motion_is_excluding_body](class_physicsserver3dextension.md)(body\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [body_test_motion_is_excluding_object](class_physicsserver3dextension.md)(object\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

|void| **_area_add_shape**(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_attach_object_instance_id**(area\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_clear_shapes**(area\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_area_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_area_get_collision_layer**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_area_get_collision_mask**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_area_get_object_instance_id**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_area_get_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_area_get_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_area_get_shape_count**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Transform3D](class_transform3d.md) **_area_get_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_area_get_space**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Transform3D](class_transform3d.md) **_area_get_transform**(area\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_remove_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_area_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_collision_layer**(area\: [RID](class_rid.md), layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_collision_mask**(area\: [RID](class_rid.md), mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_monitorable**(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_ray_pickable**(area\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_shape_disabled**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_space**(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_area_set_transform**(area\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_add_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_add_constant_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_add_constant_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_add_constant_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_add_shape**(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_central_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_apply_torque_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_attach_object_instance_id**(body\: [RID](class_rid.md), id\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_clear_shapes**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_body_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[RID](class_rid.md)\] **_body_get_collision_exceptions**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_collision_layer**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_collision_mask**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_body_get_collision_priority**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_body_get_constant_force**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_body_get_constant_torque**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_body_get_contacts_reported_depth_threshold**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) **_body_get_direct_state**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_max_contacts_reported**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[BodyMode](class_physicsserver3d.md) **_body_get_mode**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_object_instance_id**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_body_get_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_body_get_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_shape_count**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Transform3D](class_transform3d.md) **_body_get_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_body_get_space**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_body_get_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_body_get_user_flags**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_body_is_axis_locked**(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_body_is_continuous_collision_detection_enabled**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_body_is_omitting_force_integration**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_remove_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_remove_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_reset_mass_properties**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_axis_lock**(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_axis_velocity**(body\: [RID](class_rid.md), axis_velocity\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_collision_layer**(body\: [RID](class_rid.md), layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_collision_mask**(body\: [RID](class_rid.md), mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_collision_priority**(body\: [RID](class_rid.md), priority\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_constant_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_constant_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_contacts_reported_depth_threshold**(body\: [RID](class_rid.md), threshold\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_enable_continuous_collision_detection**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_force_integration_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_max_contacts_reported**(body\: [RID](class_rid.md), amount\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_mode**(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_omit_force_integration**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_ray_pickable**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_shape_disabled**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_space**(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_state_sync_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_body_set_user_flags**(body\: [RID](class_rid.md), flags\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_body_test_motion**(body\: [RID](class_rid.md), from\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), max_collisions\: [int](class_int.md), collide_separation_ray\: [bool](class_bool.md), recovery_as_collision\: [bool](class_bool.md), r_result\: `PhysicsServer3DExtensionMotionResult*`) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_box_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_capsule_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_concave_polygon_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_cone_twist_joint_get_param**(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_cone_twist_joint_set_param**(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_convex_polygon_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_custom_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_cylinder_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_end_sync**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_finish**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_flush_queries**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_free_rid**(rid\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Quaternion](class_quaternion.md) **_generic_6dof_joint_get_angular_target_rotation**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_generic_6dof_joint_get_flag**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_generic_6dof_joint_get_param**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_generic_6dof_joint_set_angular_target_rotation**(joint\: [RID](class_rid.md), target_rotation\: [Quaternion](class_quaternion.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_generic_6dof_joint_set_flag**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_generic_6dof_joint_set_param**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_process_info**(process_info\: [ProcessInfo](class_physicsserver3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_heightmap_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_hinge_joint_get_flag**(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_hinge_joint_get_param**(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_hinge_joint_set_flag**(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md), enabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_hinge_joint_set_param**(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_init**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_flushing_queries**() |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_clear**(joint\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_joint_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_disable_collisions_between_bodies**(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_joint_get_solver_priority**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[JointType](class_physicsserver3d.md) **_joint_get_type**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_joint_is_disabled_collisions_between_bodies**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_cone_twist**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_generic_6dof**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_hinge**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), hinge_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), hinge_B\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_hinge_simple**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), pivot_A\: [Vector3](class_vector3.md), axis_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), pivot_B\: [Vector3](class_vector3.md), axis_B\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_pin**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_make_slider**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_joint_set_solver_priority**(joint\: [RID](class_rid.md), priority\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_pin_joint_get_local_a**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_pin_joint_get_local_b**(joint\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_pin_joint_get_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_pin_joint_set_local_a**(joint\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_pin_joint_set_local_b**(joint\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_pin_joint_set_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_separation_ray_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_active**(active\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_shape_get_custom_solver_bias**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_shape_get_data**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_shape_get_margin**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[ShapeType](class_physicsserver3d.md) **_shape_get_type**(shape\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_shape_set_custom_solver_bias**(shape\: [RID](class_rid.md), bias\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_shape_set_data**(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_shape_set_margin**(shape\: [RID](class_rid.md), margin\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_slider_joint_get_param**(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_slider_joint_set_param**(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_add_collision_exception**(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_apply_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_apply_central_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_apply_point_force**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_apply_point_impulse**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_soft_body_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[AABB](class_aabb.md) **_soft_body_get_bounds**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[RID](class_rid.md)\] **_soft_body_get_collision_exceptions**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_soft_body_get_collision_layer**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_soft_body_get_collision_mask**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_damping_coefficient**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_drag_coefficient**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_linear_stiffness**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_soft_body_get_point_global_position**(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_pressure_coefficient**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_shrinking_factor**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_soft_body_get_simulation_precision**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_soft_body_get_space**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_soft_body_get_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_soft_body_get_total_mass**(body\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_soft_body_is_point_pinned**(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_move_point**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), global_position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_pin_point**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), pin\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_remove_all_pinned_points**(body\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_remove_collision_exception**(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_collision_layer**(body\: [RID](class_rid.md), layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_collision_mask**(body\: [RID](class_rid.md), mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_damping_coefficient**(body\: [RID](class_rid.md), damping_coefficient\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_drag_coefficient**(body\: [RID](class_rid.md), drag_coefficient\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_linear_stiffness**(body\: [RID](class_rid.md), linear_stiffness\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_mesh**(body\: [RID](class_rid.md), mesh\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_pressure_coefficient**(body\: [RID](class_rid.md), pressure_coefficient\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_ray_pickable**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_shrinking_factor**(body\: [RID](class_rid.md), shrinking_factor\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_simulation_precision**(body\: [RID](class_rid.md), simulation_precision\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_space**(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), variant\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_total_mass**(body\: [RID](class_rid.md), total_mass\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_set_transform**(body\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_soft_body_update_rendering_server**(body\: [RID](class_rid.md), rendering_server_handler\: [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_space_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_space_get_contact_count**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedVector3Array](class_packedvector3array.md) **_space_get_contacts**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **_space_get_direct_state**(space\: [RID](class_rid.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_space_get_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_space_is_active**(space\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_space_set_active**(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_space_set_debug_contacts**(space\: [RID](class_rid.md), max_contacts\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_space_set_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md), value\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_sphere_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_step**(step\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_sync**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_world_boundary_shape_create**() |virtual| |required| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **body_test_motion_is_excluding_body**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **body_test_motion_is_excluding_object**(object\: [int](class_int.md)) |const| [🔗](class_physicsserver3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
