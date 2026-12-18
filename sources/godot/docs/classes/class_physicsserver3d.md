---
title: "PhysicsServer3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsserver3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsserver3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsserver3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f89b8216a01ba845ae100c2a38e07b3854b0b0d4f5a940ee216e3ba5c1287abd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsServer3D

**Inherits:** [Object](class_object.md)

**Inherited By:** [PhysicsServer3DExtension](class_physicsserver3dextension.md)

A server interface for low-level 3D physics access.

## Description

PhysicsServer3D is the server responsible for all 3D physics. It can directly create and manipulate all physics objects:

- A *space* is a self-contained world for a physics simulation. It contains bodies, areas, and joints. Its state can be queried for collision and intersection information, and several parameters of the simulation can be modified.

- A *shape* is a geometric shape such as a sphere, a box, a cylinder, or a polygon. It can be used for collision detection by adding it to a body/area, possibly with an extra transformation relative to the body/area's origin. Bodies/areas can have multiple (transformed) shapes added to them, and a single shape can be added to bodies/areas multiple times with different local transformations.

- A *body* is a physical object which can be in static, kinematic, or rigid mode. Its state (such as position and velocity) can be queried and updated. A force integration callback can be set to customize the body's physics.

- An *area* is a region in space which can be used to detect bodies and areas entering and exiting it. A body monitoring callback can be set to report entering/exiting body shapes, and similarly an area monitoring callback can be set. Gravity and damping can be overridden within the area by setting area parameters.

- A *joint* is a constraint, either between two bodies or on one body relative to a point. Parameters such as the joint bias and the rest length of a spring joint can be adjusted.

Physics objects in **PhysicsServer3D** may be created and manipulated independently; they do not have to be tied to nodes in the scene tree.

**Note:** All the 3D physics nodes use the physics server internally. Adding a physics node to the scene tree will cause a corresponding physics object to be created in the physics server. A rigid body node registers a callback that updates the node's transform with the transform of the respective body object in the physics server (every physics update). An area node registers a callback to inform the area node about overlaps with the respective area object in the physics server. The raycast node queries the direct state of the relevant space in the physics server.

## Methods

| \|void\| | [area_add_shape](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), disabled\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [area_attach_object_instance_id](class_physicsserver3d.md)(area\: [RID](class_rid.md), id\: [int](class_int.md)) |
| \|void\| | [area_clear_shapes](class_physicsserver3d.md)(area\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [area_create](class_physicsserver3d.md)() |
| [int](class_int.md) | [area_get_collision_layer](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [area_get_collision_mask](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [area_get_object_instance_id](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| [Variant](class_variant.md) | [area_get_param](class_physicsserver3d.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md)) \|const\| |
| [RID](class_rid.md) | [area_get_shape](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [area_get_shape_count](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [area_get_shape_transform](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [area_get_space](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [area_get_transform](class_physicsserver3d.md)(area\: [RID](class_rid.md)) \|const\| |
| \|void\| | [area_remove_shape](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |
| \|void\| | [area_set_area_monitor_callback](class_physicsserver3d.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [area_set_collision_layer](class_physicsserver3d.md)(area\: [RID](class_rid.md), layer\: [int](class_int.md)) |
| \|void\| | [area_set_collision_mask](class_physicsserver3d.md)(area\: [RID](class_rid.md), mask\: [int](class_int.md)) |
| \|void\| | [area_set_monitor_callback](class_physicsserver3d.md)(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [area_set_monitorable](class_physicsserver3d.md)(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) |
| \|void\| | [area_set_param](class_physicsserver3d.md)(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |
| \|void\| | [area_set_ray_pickable](class_physicsserver3d.md)(area\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |
| \|void\| | [area_set_shape](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |
| \|void\| | [area_set_shape_disabled](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [area_set_shape_transform](class_physicsserver3d.md)(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [area_set_space](class_physicsserver3d.md)(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) |
| \|void\| | [area_set_transform](class_physicsserver3d.md)(area\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [body_add_collision_exception](class_physicsserver3d.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |
| \|void\| | [body_add_constant_central_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [body_add_constant_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [body_add_constant_torque](class_physicsserver3d.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |
| \|void\| | [body_add_shape](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), disabled\: [bool](class_bool.md) = false) |
| \|void\| | [body_apply_central_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [body_apply_central_impulse](class_physicsserver3d.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [body_apply_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [body_apply_impulse](class_physicsserver3d.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [body_apply_torque](class_physicsserver3d.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |
| \|void\| | [body_apply_torque_impulse](class_physicsserver3d.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [body_attach_object_instance_id](class_physicsserver3d.md)(body\: [RID](class_rid.md), id\: [int](class_int.md)) |
| \|void\| | [body_clear_shapes](class_physicsserver3d.md)(body\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [body_create](class_physicsserver3d.md)() |
| [int](class_int.md) | [body_get_collision_layer](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [body_get_collision_mask](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [body_get_collision_priority](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [body_get_constant_force](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [body_get_constant_torque](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) | [body_get_direct_state](class_physicsserver3d.md)(body\: [RID](class_rid.md)) |
| [int](class_int.md) | [body_get_max_contacts_reported](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [BodyMode](class_physicsserver3d.md) | [body_get_mode](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [body_get_object_instance_id](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Variant](class_variant.md) | [body_get_param](class_physicsserver3d.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md)) \|const\| |
| [RID](class_rid.md) | [body_get_shape](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [body_get_shape_count](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [body_get_shape_transform](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [body_get_space](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Variant](class_variant.md) | [body_get_state](class_physicsserver3d.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) \|const\| |
| [bool](class_bool.md) | [body_is_axis_locked](class_physicsserver3d.md)(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md)) \|const\| |
| [bool](class_bool.md) | [body_is_continuous_collision_detection_enabled](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [body_is_omitting_force_integration](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| \|void\| | [body_remove_collision_exception](class_physicsserver3d.md)(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) |
| \|void\| | [body_remove_shape](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |
| \|void\| | [body_reset_mass_properties](class_physicsserver3d.md)(body\: [RID](class_rid.md)) |
| \|void\| | [body_set_axis_lock](class_physicsserver3d.md)(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) |
| \|void\| | [body_set_axis_velocity](class_physicsserver3d.md)(body\: [RID](class_rid.md), axis_velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [body_set_collision_layer](class_physicsserver3d.md)(body\: [RID](class_rid.md), layer\: [int](class_int.md)) |
| \|void\| | [body_set_collision_mask](class_physicsserver3d.md)(body\: [RID](class_rid.md), mask\: [int](class_int.md)) |
| \|void\| | [body_set_collision_priority](class_physicsserver3d.md)(body\: [RID](class_rid.md), priority\: [float](class_float.md)) |
| \|void\| | [body_set_constant_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [body_set_constant_torque](class_physicsserver3d.md)(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) |
| \|void\| | [body_set_enable_continuous_collision_detection](class_physicsserver3d.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |
| \|void\| | [body_set_force_integration_callback](class_physicsserver3d.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md) = null) |
| \|void\| | [body_set_max_contacts_reported](class_physicsserver3d.md)(body\: [RID](class_rid.md), amount\: [int](class_int.md)) |
| \|void\| | [body_set_mode](class_physicsserver3d.md)(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver3d.md)) |
| \|void\| | [body_set_omit_force_integration](class_physicsserver3d.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |
| \|void\| | [body_set_param](class_physicsserver3d.md)(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |
| \|void\| | [body_set_ray_pickable](class_physicsserver3d.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |
| \|void\| | [body_set_shape](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) |
| \|void\| | [body_set_shape_disabled](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [body_set_shape_transform](class_physicsserver3d.md)(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [body_set_space](class_physicsserver3d.md)(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) |
| \|void\| | [body_set_state](class_physicsserver3d.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), value\: [Variant](class_variant.md)) |
| \|void\| | [body_set_state_sync_callback](class_physicsserver3d.md)(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) |
| [bool](class_bool.md) | [body_test_motion](class_physicsserver3d.md)(body\: [RID](class_rid.md), parameters\: [PhysicsTestMotionParameters3D](class_physicstestmotionparameters3d.md), result\: [PhysicsTestMotionResult3D](class_physicstestmotionresult3d.md) = null) |
| [RID](class_rid.md) | [box_shape_create](class_physicsserver3d.md)() |
| [RID](class_rid.md) | [capsule_shape_create](class_physicsserver3d.md)() |
| [RID](class_rid.md) | [concave_polygon_shape_create](class_physicsserver3d.md)() |
| [float](class_float.md) | [cone_twist_joint_get_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md)) \|const\| |
| \|void\| | [cone_twist_joint_set_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |
| [RID](class_rid.md) | [convex_polygon_shape_create](class_physicsserver3d.md)() |
| [RID](class_rid.md) | [custom_shape_create](class_physicsserver3d.md)() |
| [RID](class_rid.md) | [cylinder_shape_create](class_physicsserver3d.md)() |
| \|void\| | [free_rid](class_physicsserver3d.md)(rid\: [RID](class_rid.md)) |
| [Quaternion](class_quaternion.md) | [generic_6dof_joint_get_angular_target_rotation](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [generic_6dof_joint_get_flag](class_physicsserver3d.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md)) \|const\| |
| [float](class_float.md) | [generic_6dof_joint_get_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md)) \|const\| |
| \|void\| | [generic_6dof_joint_set_angular_target_rotation](class_physicsserver3d.md)(joint\: [RID](class_rid.md), target_rotation\: [Quaternion](class_quaternion.md)) |
| \|void\| | [generic_6dof_joint_set_flag](class_physicsserver3d.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md), enable\: [bool](class_bool.md)) |
| \|void\| | [generic_6dof_joint_set_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md), value\: [float](class_float.md)) |
| [int](class_int.md) | [get_process_info](class_physicsserver3d.md)(process_info\: [ProcessInfo](class_physicsserver3d.md)) |
| [RID](class_rid.md) | [heightmap_shape_create](class_physicsserver3d.md)() |
| [bool](class_bool.md) | [hinge_joint_get_flag](class_physicsserver3d.md)(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md)) \|const\| |
| [float](class_float.md) | [hinge_joint_get_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md)) \|const\| |
| \|void\| | [hinge_joint_set_flag](class_physicsserver3d.md)(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [hinge_joint_set_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |
| \|void\| | [joint_clear](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [joint_create](class_physicsserver3d.md)() |
| \|void\| | [joint_disable_collisions_between_bodies](class_physicsserver3d.md)(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) |
| [int](class_int.md) | [joint_get_solver_priority](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| [JointType](class_physicsserver3d.md) | [joint_get_type](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [joint_is_disabled_collisions_between_bodies](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| \|void\| | [joint_make_cone_twist](class_physicsserver3d.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |
| \|void\| | [joint_make_generic_6dof](class_physicsserver3d.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |
| \|void\| | [joint_make_hinge](class_physicsserver3d.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), hinge_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), hinge_B\: [Transform3D](class_transform3d.md)) |
| \|void\| | [joint_make_pin](class_physicsserver3d.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) |
| \|void\| | [joint_make_slider](class_physicsserver3d.md)(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) |
| \|void\| | [joint_set_solver_priority](class_physicsserver3d.md)(joint\: [RID](class_rid.md), priority\: [int](class_int.md)) |
| [Vector3](class_vector3.md) | [pin_joint_get_local_a](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [pin_joint_get_local_b](class_physicsserver3d.md)(joint\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [pin_joint_get_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md)) \|const\| |
| \|void\| | [pin_joint_set_local_a](class_physicsserver3d.md)(joint\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md)) |
| \|void\| | [pin_joint_set_local_b](class_physicsserver3d.md)(joint\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) |
| \|void\| | [pin_joint_set_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |
| [RID](class_rid.md) | [separation_ray_shape_create](class_physicsserver3d.md)() |
| \|void\| | [set_active](class_physicsserver3d.md)(active\: [bool](class_bool.md)) |
| [Variant](class_variant.md) | [shape_get_data](class_physicsserver3d.md)(shape\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [shape_get_margin](class_physicsserver3d.md)(shape\: [RID](class_rid.md)) \|const\| |
| [ShapeType](class_physicsserver3d.md) | [shape_get_type](class_physicsserver3d.md)(shape\: [RID](class_rid.md)) \|const\| |
| \|void\| | [shape_set_data](class_physicsserver3d.md)(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) |
| \|void\| | [shape_set_margin](class_physicsserver3d.md)(shape\: [RID](class_rid.md), margin\: [float](class_float.md)) |
| [float](class_float.md) | [slider_joint_get_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md)) \|const\| |
| \|void\| | [slider_joint_set_param](class_physicsserver3d.md)(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) |
| \|void\| | [soft_body_add_collision_exception](class_physicsserver3d.md)(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |
| \|void\| | [soft_body_apply_central_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [soft_body_apply_central_impulse](class_physicsserver3d.md)(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [soft_body_apply_point_force](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [soft_body_apply_point_impulse](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) |
| [RID](class_rid.md) | [soft_body_create](class_physicsserver3d.md)() |
| [AABB](class_aabb.md) | [soft_body_get_bounds](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [soft_body_get_collision_layer](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [soft_body_get_collision_mask](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_damping_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_drag_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_linear_stiffness](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [soft_body_get_point_global_position](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_pressure_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_shrinking_factor](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [soft_body_get_simulation_precision](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [soft_body_get_space](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [Variant](class_variant.md) | [soft_body_get_state](class_physicsserver3d.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) \|const\| |
| [float](class_float.md) | [soft_body_get_total_mass](class_physicsserver3d.md)(body\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [soft_body_is_point_pinned](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) \|const\| |
| \|void\| | [soft_body_move_point](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), global_position\: [Vector3](class_vector3.md)) |
| \|void\| | [soft_body_pin_point](class_physicsserver3d.md)(body\: [RID](class_rid.md), point_index\: [int](class_int.md), pin\: [bool](class_bool.md)) |
| \|void\| | [soft_body_remove_all_pinned_points](class_physicsserver3d.md)(body\: [RID](class_rid.md)) |
| \|void\| | [soft_body_remove_collision_exception](class_physicsserver3d.md)(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) |
| \|void\| | [soft_body_set_collision_layer](class_physicsserver3d.md)(body\: [RID](class_rid.md), layer\: [int](class_int.md)) |
| \|void\| | [soft_body_set_collision_mask](class_physicsserver3d.md)(body\: [RID](class_rid.md), mask\: [int](class_int.md)) |
| \|void\| | [soft_body_set_damping_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md), damping_coefficient\: [float](class_float.md)) |
| \|void\| | [soft_body_set_drag_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md), drag_coefficient\: [float](class_float.md)) |
| \|void\| | [soft_body_set_linear_stiffness](class_physicsserver3d.md)(body\: [RID](class_rid.md), stiffness\: [float](class_float.md)) |
| \|void\| | [soft_body_set_mesh](class_physicsserver3d.md)(body\: [RID](class_rid.md), mesh\: [RID](class_rid.md)) |
| \|void\| | [soft_body_set_pressure_coefficient](class_physicsserver3d.md)(body\: [RID](class_rid.md), pressure_coefficient\: [float](class_float.md)) |
| \|void\| | [soft_body_set_ray_pickable](class_physicsserver3d.md)(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) |
| \|void\| | [soft_body_set_shrinking_factor](class_physicsserver3d.md)(body\: [RID](class_rid.md), shrinking_factor\: [float](class_float.md)) |
| \|void\| | [soft_body_set_simulation_precision](class_physicsserver3d.md)(body\: [RID](class_rid.md), simulation_precision\: [int](class_int.md)) |
| \|void\| | [soft_body_set_space](class_physicsserver3d.md)(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) |
| \|void\| | [soft_body_set_state](class_physicsserver3d.md)(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), variant\: [Variant](class_variant.md)) |
| \|void\| | [soft_body_set_total_mass](class_physicsserver3d.md)(body\: [RID](class_rid.md), total_mass\: [float](class_float.md)) |
| \|void\| | [soft_body_set_transform](class_physicsserver3d.md)(body\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [soft_body_update_rendering_server](class_physicsserver3d.md)(body\: [RID](class_rid.md), rendering_server_handler\: [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.md)) |
| [RID](class_rid.md) | [space_create](class_physicsserver3d.md)() |
| [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) | [space_get_direct_state](class_physicsserver3d.md)(space\: [RID](class_rid.md)) |
| [float](class_float.md) | [space_get_param](class_physicsserver3d.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md)) \|const\| |
| [bool](class_bool.md) | [space_is_active](class_physicsserver3d.md)(space\: [RID](class_rid.md)) \|const\| |
| \|void\| | [space_set_active](class_physicsserver3d.md)(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) |
| \|void\| | [space_set_param](class_physicsserver3d.md)(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md), value\: [float](class_float.md)) |
| [RID](class_rid.md) | [sphere_shape_create](class_physicsserver3d.md)() |
| [RID](class_rid.md) | [world_boundary_shape_create](class_physicsserver3d.md)() |

----

## Enumerations

enum **JointType**: [🔗](class_physicsserver3d.md)

[JointType](class_physicsserver3d.md) **JOINT_TYPE_PIN** = `0`

The [Joint3D](class_joint3d.md) is a [PinJoint3D](class_pinjoint3d.md).

[JointType](class_physicsserver3d.md) **JOINT_TYPE_HINGE** = `1`

The [Joint3D](class_joint3d.md) is a [HingeJoint3D](class_hingejoint3d.md).

[JointType](class_physicsserver3d.md) **JOINT_TYPE_SLIDER** = `2`

The [Joint3D](class_joint3d.md) is a [SliderJoint3D](class_sliderjoint3d.md).

[JointType](class_physicsserver3d.md) **JOINT_TYPE_CONE_TWIST** = `3`

The [Joint3D](class_joint3d.md) is a [ConeTwistJoint3D](class_conetwistjoint3d.md).

[JointType](class_physicsserver3d.md) **JOINT_TYPE_6DOF** = `4`

The [Joint3D](class_joint3d.md) is a [Generic6DOFJoint3D](class_generic6dofjoint3d.md).

[JointType](class_physicsserver3d.md) **JOINT_TYPE_MAX** = `5`

Represents the size of the [JointType](class_physicsserver3d.md) enum.

----

enum **PinJointParam**: [🔗](class_physicsserver3d.md)

[PinJointParam](class_physicsserver3d.md) **PIN_JOINT_BIAS** = `0`

The strength with which the pinned objects try to stay in positional relation to each other. The higher, the stronger.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[PinJointParam](class_physicsserver3d.md) **PIN_JOINT_DAMPING** = `1`

The strength with which the pinned objects try to stay in velocity relation to each other. The higher, the stronger.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[PinJointParam](class_physicsserver3d.md) **PIN_JOINT_IMPULSE_CLAMP** = `2`

If above 0, this value is the maximum value for an impulse that this Joint3D puts on its ends.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

----

enum **HingeJointParam**: [🔗](class_physicsserver3d.md)

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_BIAS** = `0`

The speed with which the two bodies get pulled together when they move in different directions.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_LIMIT_UPPER** = `1`

The maximum rotation across the Hinge.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_LIMIT_LOWER** = `2`

The minimum rotation across the Hinge.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_LIMIT_BIAS** = `3`

The speed with which the rotation across the axis perpendicular to the hinge gets corrected.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_LIMIT_SOFTNESS** = `4`

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_LIMIT_RELAXATION** = `5`

The lower this value, the more the rotation gets slowed down.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_MOTOR_TARGET_VELOCITY** = `6`

Target speed for the motor.

[HingeJointParam](class_physicsserver3d.md) **HINGE_JOINT_MOTOR_MAX_IMPULSE** = `7`

Maximum acceleration for the motor.

----

enum **HingeJointFlag**: [🔗](class_physicsserver3d.md)

[HingeJointFlag](class_physicsserver3d.md) **HINGE_JOINT_FLAG_USE_LIMIT** = `0`

If `true`, the Hinge has a maximum and a minimum rotation.

[HingeJointFlag](class_physicsserver3d.md) **HINGE_JOINT_FLAG_ENABLE_MOTOR** = `1`

If `true`, a motor turns the Hinge.

----

enum **SliderJointParam**: [🔗](class_physicsserver3d.md)

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_LIMIT_UPPER** = `0`

The maximum difference between the pivot points on their X axis before damping happens.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_LIMIT_LOWER** = `1`

The minimum difference between the pivot points on their X axis before damping happens.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_LIMIT_SOFTNESS** = `2`

A factor applied to the movement across the slider axis once the limits get surpassed. The lower, the slower the movement.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_LIMIT_RESTITUTION** = `3`

The amount of restitution once the limits are surpassed. The lower, the more velocity-energy gets lost.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_LIMIT_DAMPING** = `4`

The amount of damping once the slider limits are surpassed.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_MOTION_SOFTNESS** = `5`

A factor applied to the movement across the slider axis as long as the slider is in the limits. The lower, the slower the movement.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_MOTION_RESTITUTION** = `6`

The amount of restitution inside the slider limits.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_MOTION_DAMPING** = `7`

The amount of damping inside the slider limits.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_ORTHOGONAL_SOFTNESS** = `8`

A factor applied to the movement across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_ORTHOGONAL_RESTITUTION** = `9`

The amount of restitution when movement is across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_LINEAR_ORTHOGONAL_DAMPING** = `10`

The amount of damping when movement is across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_LIMIT_UPPER** = `11`

The upper limit of rotation in the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_LIMIT_LOWER** = `12`

The lower limit of rotation in the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_LIMIT_SOFTNESS** = `13`

A factor applied to the all rotation once the limit is surpassed.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_LIMIT_RESTITUTION** = `14`

The amount of restitution of the rotation when the limit is surpassed.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_LIMIT_DAMPING** = `15`

The amount of damping of the rotation when the limit is surpassed.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_MOTION_SOFTNESS** = `16`

A factor that gets applied to the all rotation in the limits.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_MOTION_RESTITUTION** = `17`

The amount of restitution of the rotation in the limits.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_MOTION_DAMPING** = `18`

The amount of damping of the rotation in the limits.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_ORTHOGONAL_SOFTNESS** = `19`

A factor that gets applied to the all rotation across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_ORTHOGONAL_RESTITUTION** = `20`

The amount of restitution of the rotation across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_ANGULAR_ORTHOGONAL_DAMPING** = `21`

The amount of damping of the rotation across axes orthogonal to the slider.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SliderJointParam](class_physicsserver3d.md) **SLIDER_JOINT_MAX** = `22`

Represents the size of the [SliderJointParam](class_physicsserver3d.md) enum.

----

enum **ConeTwistJointParam**: [🔗](class_physicsserver3d.md)

[ConeTwistJointParam](class_physicsserver3d.md) **CONE_TWIST_JOINT_SWING_SPAN** = `0`

Swing is rotation from side to side, around the axis perpendicular to the twist axis.

The swing span defines, how much rotation will not get corrected along the swing axis.

Could be defined as looseness in the [ConeTwistJoint3D](class_conetwistjoint3d.md). If below 0.05, this behavior is locked.

[ConeTwistJointParam](class_physicsserver3d.md) **CONE_TWIST_JOINT_TWIST_SPAN** = `1`

Twist is the rotation around the twist axis, this value defined how far the joint can twist. Twist is locked if below 0.05.

[ConeTwistJointParam](class_physicsserver3d.md) **CONE_TWIST_JOINT_BIAS** = `2`

The speed with which the swing or twist will take place. The higher, the faster.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[ConeTwistJointParam](class_physicsserver3d.md) **CONE_TWIST_JOINT_SOFTNESS** = `3`

The ease with which the Joint3D twists, if it's too low, it takes more force to twist the joint.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[ConeTwistJointParam](class_physicsserver3d.md) **CONE_TWIST_JOINT_RELAXATION** = `4`

Defines, how fast the swing- and twist-speed-difference on both sides gets synced.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

----

enum **G6DOFJointAxisParam**: [🔗](class_physicsserver3d.md)

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_LOWER_LIMIT** = `0`

The minimum difference between the pivot points' axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_UPPER_LIMIT** = `1`

The maximum difference between the pivot points' axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_LIMIT_SOFTNESS** = `2`

A factor that gets applied to the movement across the axes. The lower, the slower the movement.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_RESTITUTION** = `3`

The amount of restitution on the axes movement. The lower, the more velocity-energy gets lost.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_DAMPING** = `4`

The amount of damping that happens at the linear motion across the axes.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_MOTOR_TARGET_VELOCITY** = `5`

The velocity that the joint's linear motor will attempt to reach.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_MOTOR_FORCE_LIMIT** = `6`

**Deprecated:** Use [G6DOF_JOINT_LINEAR_DRIVE_FORCE_LIMIT](class_physicsserver3d.md) instead, which applies in both spring and motor modes.

The maximum force that the linear motor can apply while trying to reach the target velocity.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_SPRING_STIFFNESS** = `7`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_SPRING_DAMPING** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_SPRING_EQUILIBRIUM_POINT** = `9`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_LOWER_LIMIT** = `10`

The minimum rotation in negative direction to break loose and rotate around the axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_UPPER_LIMIT** = `11`

The minimum rotation in positive direction to break loose and rotate around the axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_LIMIT_SOFTNESS** = `12`

A factor that gets multiplied onto all rotations across the axes.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_DAMPING** = `13`

The amount of rotational damping across the axes. The lower, the more damping occurs.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_RESTITUTION** = `14`

The amount of rotational restitution across the axes. The lower, the more restitution occurs.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_FORCE_LIMIT** = `15`

The maximum amount of force that can occur, when rotating around the axes.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_ERP** = `16`

When correcting the crossing of limits in rotation across the axes, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_MOTOR_TARGET_VELOCITY** = `17`

Target speed for the motor at the axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_MOTOR_FORCE_LIMIT** = `18`

**Deprecated:** Use [G6DOF_JOINT_ANGULAR_DRIVE_TORQUE_LIMIT](class_physicsserver3d.md) instead, which applies in both spring and motor modes.

Maximum acceleration for the motor at the axes.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_SPRING_STIFFNESS** = `19`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_SPRING_DAMPING** = `20`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_SPRING_EQUILIBRIUM_POINT** = `21`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_LINEAR_DRIVE_FORCE_LIMIT** = `22`

The maximum force the joint can apply along this linear axis.

Used by both the spring drive and the linear motor; supersedes [G6DOF_JOINT_LINEAR_MOTOR_FORCE_LIMIT](class_physicsserver3d.md) when set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_ANGULAR_DRIVE_TORQUE_LIMIT** = `23`

The maximum torque the joint can apply around this angular axis.

Used by both the spring drive and the angular motor; supersedes [G6DOF_JOINT_ANGULAR_MOTOR_FORCE_LIMIT](class_physicsserver3d.md) when set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

[G6DOFJointAxisParam](class_physicsserver3d.md) **G6DOF_JOINT_MAX** = `24`

Represents the size of the [G6DOFJointAxisParam](class_physicsserver3d.md) enum.

----

enum **G6DOFJointAxisFlag**: [🔗](class_physicsserver3d.md)

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_LINEAR_LIMIT** = `0`

If set, linear motion is possible within the given limits.

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_ANGULAR_LIMIT** = `1`

If set, rotational motion is possible.

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_ANGULAR_SPRING** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_LINEAR_SPRING** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_ANGULAR_MOTOR** = `4`

If set, there is a rotational or angular motor across these axes.

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_MOTOR** = `4`

**Deprecated:** Use [G6DOF_JOINT_FLAG_ENABLE_ANGULAR_MOTOR](class_physicsserver3d.md) instead.

If set, there is a rotational or angular motor across these axes.

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_ENABLE_LINEAR_MOTOR** = `5`

If set, there is a linear motor on this axis that targets a specific velocity.

[G6DOFJointAxisFlag](class_physicsserver3d.md) **G6DOF_JOINT_FLAG_MAX** = `6`

Represents the size of the [G6DOFJointAxisFlag](class_physicsserver3d.md) enum.

----

enum **ShapeType**: [🔗](class_physicsserver3d.md)

[ShapeType](class_physicsserver3d.md) **SHAPE_WORLD_BOUNDARY** = `0`

Constant for creating a world boundary shape (used by the [WorldBoundaryShape3D](class_worldboundaryshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_SEPARATION_RAY** = `1`

Constant for creating a separation ray shape (used by the [SeparationRayShape3D](class_separationrayshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_SPHERE** = `2`

Constant for creating a sphere shape (used by the [SphereShape3D](class_sphereshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_BOX** = `3`

Constant for creating a box shape (used by the [BoxShape3D](class_boxshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_CAPSULE** = `4`

Constant for creating a capsule shape (used by the [CapsuleShape3D](class_capsuleshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_CYLINDER** = `5`

Constant for creating a cylinder shape (used by the [CylinderShape3D](class_cylindershape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_CONVEX_POLYGON** = `6`

Constant for creating a convex polygon shape (used by the [ConvexPolygonShape3D](class_convexpolygonshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_CONCAVE_POLYGON** = `7`

Constant for creating a concave polygon (trimesh) shape (used by the [ConcavePolygonShape3D](class_concavepolygonshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_HEIGHTMAP** = `8`

Constant for creating a heightmap shape (used by the [HeightMapShape3D](class_heightmapshape3d.md) resource).

[ShapeType](class_physicsserver3d.md) **SHAPE_SOFT_BODY** = `9`

Constant used internally for a soft body shape. Any attempt to create this kind of shape results in an error.

[ShapeType](class_physicsserver3d.md) **SHAPE_CUSTOM** = `10`

Constant used internally for a custom shape. Any attempt to create this kind of shape results in an error when using Godot Physics or Jolt Physics.

----

enum **AreaParameter**: [🔗](class_physicsserver3d.md)

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_GRAVITY_OVERRIDE_MODE** = `0`

Constant to set/get gravity override mode in an area. See [AreaSpaceOverrideMode](class_physicsserver3d.md) for possible values.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_GRAVITY** = `1`

Constant to set/get gravity strength in an area.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_GRAVITY_VECTOR** = `2`

Constant to set/get gravity vector/center in an area.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_GRAVITY_IS_POINT** = `3`

Constant to set/get whether the gravity vector of an area is a direction, or a center point.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_GRAVITY_POINT_UNIT_DISTANCE** = `4`

Constant to set/get the distance at which the gravity strength is equal to the gravity controlled by [AREA_PARAM_GRAVITY](class_physicsserver3d.md). For example, on a planet 100 meters in radius with a surface gravity of 4.0 m/s², set the gravity to 4.0 and the unit distance to 100.0. The gravity will have falloff according to the inverse square law, so in the example, at 200 meters from the center the gravity will be 1.0 m/s² (twice the distance, 1/4th the gravity), at 50 meters it will be 16.0 m/s² (half the distance, 4× the gravity), and so on.

The above is true only when the unit distance is a positive number. When this is set to 0.0, the gravity will be constant regardless of distance.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_LINEAR_DAMP_OVERRIDE_MODE** = `5`

Constant to set/get linear damping override mode in an area. See [AreaSpaceOverrideMode](class_physicsserver3d.md) for possible values.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_LINEAR_DAMP** = `6`

Constant to set/get the linear damping factor of an area.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_ANGULAR_DAMP_OVERRIDE_MODE** = `7`

Constant to set/get angular damping override mode in an area. See [AreaSpaceOverrideMode](class_physicsserver3d.md) for possible values.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_ANGULAR_DAMP** = `8`

Constant to set/get the angular damping factor of an area.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_PRIORITY** = `9`

Constant to set/get the priority (order of processing) of an area.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_WIND_FORCE_MAGNITUDE** = `10`

Constant to set/get the magnitude of area-specific wind force. This wind force only applies to [SoftBody3D](class_softbody3d.md) nodes. Other physics bodies are currently not affected by wind.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_WIND_SOURCE** = `11`

Constant to set/get the 3D vector that specifies the origin from which an area-specific wind blows.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_WIND_DIRECTION** = `12`

Constant to set/get the 3D vector that specifies the direction in which an area-specific wind blows.

[AreaParameter](class_physicsserver3d.md) **AREA_PARAM_WIND_ATTENUATION_FACTOR** = `13`

Constant to set/get the exponential rate at which wind force decreases with distance from its origin.

----

enum **AreaSpaceOverrideMode**: [🔗](class_physicsserver3d.md)

[AreaSpaceOverrideMode](class_physicsserver3d.md) **AREA_SPACE_OVERRIDE_DISABLED** = `0`

This area does not affect gravity/damp. These are generally areas that exist only to detect collisions, and objects entering or exiting them.

[AreaSpaceOverrideMode](class_physicsserver3d.md) **AREA_SPACE_OVERRIDE_COMBINE** = `1`

This area adds its gravity/damp values to whatever has been calculated so far. This way, many overlapping areas can combine their physics to make interesting effects.

[AreaSpaceOverrideMode](class_physicsserver3d.md) **AREA_SPACE_OVERRIDE_COMBINE_REPLACE** = `2`

This area adds its gravity/damp values to whatever has been calculated so far. Then stops taking into account the rest of the areas, even the default one.

[AreaSpaceOverrideMode](class_physicsserver3d.md) **AREA_SPACE_OVERRIDE_REPLACE** = `3`

This area replaces any gravity/damp, even the default one, and stops taking into account the rest of the areas.

[AreaSpaceOverrideMode](class_physicsserver3d.md) **AREA_SPACE_OVERRIDE_REPLACE_COMBINE** = `4`

This area replaces any gravity/damp calculated so far, but keeps calculating the rest of the areas, down to the default one.

----

enum **BodyMode**: [🔗](class_physicsserver3d.md)

[BodyMode](class_physicsserver3d.md) **BODY_MODE_STATIC** = `0`

Constant for static bodies. In this mode, a body can be only moved by user code and doesn't collide with other bodies along its path when moved.

[BodyMode](class_physicsserver3d.md) **BODY_MODE_KINEMATIC** = `1`

Constant for kinematic bodies. In this mode, a body can be only moved by user code and collides with other bodies along its path.

[BodyMode](class_physicsserver3d.md) **BODY_MODE_RIGID** = `2`

Constant for rigid bodies. In this mode, a body can be pushed by other bodies and has forces applied.

[BodyMode](class_physicsserver3d.md) **BODY_MODE_RIGID_LINEAR** = `3`

Constant for linear rigid bodies. In this mode, a body can not rotate, and only its linear velocity is affected by external forces.

----

enum **BodyParameter**: [🔗](class_physicsserver3d.md)

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_BOUNCE** = `0`

Constant to set/get a body's bounce factor.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_FRICTION** = `1`

Constant to set/get a body's friction.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_MASS** = `2`

Constant to set/get a body's mass.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_INERTIA** = `3`

Constant to set/get a body's inertia.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_CENTER_OF_MASS** = `4`

Constant to set/get a body's center of mass position in the body's local coordinate system.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_GRAVITY_SCALE** = `5`

Constant to set/get a body's gravity multiplier.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_LINEAR_DAMP_MODE** = `6`

Constant to set/get a body's linear damping mode. See [BodyDampMode](class_physicsserver3d.md) for possible values.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_ANGULAR_DAMP_MODE** = `7`

Constant to set/get a body's angular damping mode. See [BodyDampMode](class_physicsserver3d.md) for possible values.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_LINEAR_DAMP** = `8`

Constant to set/get a body's linear damping factor.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_ANGULAR_DAMP** = `9`

Constant to set/get a body's angular damping factor.

[BodyParameter](class_physicsserver3d.md) **BODY_PARAM_MAX** = `10`

Represents the size of the [BodyParameter](class_physicsserver3d.md) enum.

----

enum **BodyDampMode**: [🔗](class_physicsserver3d.md)

[BodyDampMode](class_physicsserver3d.md) **BODY_DAMP_MODE_COMBINE** = `0`

The body's damping value is added to any value set in areas or the default value.

[BodyDampMode](class_physicsserver3d.md) **BODY_DAMP_MODE_REPLACE** = `1`

The body's damping value replaces any value set in areas or the default value.

----

enum **BodyState**: [🔗](class_physicsserver3d.md)

[BodyState](class_physicsserver3d.md) **BODY_STATE_TRANSFORM** = `0`

Constant to set/get the current transform matrix of the body.

[BodyState](class_physicsserver3d.md) **BODY_STATE_LINEAR_VELOCITY** = `1`

Constant to set/get the current linear velocity of the body.

[BodyState](class_physicsserver3d.md) **BODY_STATE_ANGULAR_VELOCITY** = `2`

Constant to set/get the current angular velocity of the body.

[BodyState](class_physicsserver3d.md) **BODY_STATE_SLEEPING** = `3`

Constant to sleep/wake up a body, or to get whether it is sleeping.

[BodyState](class_physicsserver3d.md) **BODY_STATE_CAN_SLEEP** = `4`

Constant to set/get whether the body can sleep.

----

enum **AreaBodyStatus**: [🔗](class_physicsserver3d.md)

[AreaBodyStatus](class_physicsserver3d.md) **AREA_BODY_ADDED** = `0`

The value of the first parameter and area callback function receives, when an object enters one of its shapes.

[AreaBodyStatus](class_physicsserver3d.md) **AREA_BODY_REMOVED** = `1`

The value of the first parameter and area callback function receives, when an object exits one of its shapes.

----

enum **ProcessInfo**: [🔗](class_physicsserver3d.md)

[ProcessInfo](class_physicsserver3d.md) **INFO_ACTIVE_OBJECTS** = `0`

Constant to get the number of objects that are not sleeping.

[ProcessInfo](class_physicsserver3d.md) **INFO_COLLISION_PAIRS** = `1`

Constant to get the number of possible collisions.

[ProcessInfo](class_physicsserver3d.md) **INFO_ISLAND_COUNT** = `2`

Constant to get the number of space regions where a collision could occur.

----

enum **SpaceParameter**: [🔗](class_physicsserver3d.md)

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_CONTACT_RECYCLE_RADIUS** = `0`

Constant to set/get the maximum distance a pair of bodies has to move before their collision status has to be recalculated.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_CONTACT_MAX_SEPARATION** = `1`

Constant to set/get the maximum distance a shape can be from another before they are considered separated and the contact is discarded.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_CONTACT_MAX_ALLOWED_PENETRATION** = `2`

Constant to set/get the maximum distance a shape can penetrate another shape before it is considered a collision.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_CONTACT_DEFAULT_BIAS** = `3`

Constant to set/get the default solver bias for all physics contacts. A solver bias is a factor controlling how much two objects "rebound", after overlapping, to avoid leaving them in that state because of numerical imprecision.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_BODY_LINEAR_VELOCITY_SLEEP_THRESHOLD** = `4`

Constant to set/get the threshold linear velocity of activity. A body marked as potentially inactive for both linear and angular velocity will be put to sleep after the time given.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_BODY_ANGULAR_VELOCITY_SLEEP_THRESHOLD** = `5`

Constant to set/get the threshold angular velocity of activity. A body marked as potentially inactive for both linear and angular velocity will be put to sleep after the time given.

**Note:** Only supported when using GodotPhysics3D. This parameter is ignored when using Jolt Physics.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_BODY_TIME_TO_SLEEP** = `6`

Constant to set/get the maximum time of activity. A body marked as potentially inactive for both linear and angular velocity will be put to sleep after this time.

[SpaceParameter](class_physicsserver3d.md) **SPACE_PARAM_SOLVER_ITERATIONS** = `7`

Constant to set/get the number of solver iterations for contacts and constraints. The greater the number of iterations, the more accurate the collisions and constraints will be. However, a greater number of iterations requires more CPU power, which can decrease performance.

----

enum **BodyAxis**: [🔗](class_physicsserver3d.md)

[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_LINEAR_X** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_LINEAR_Y** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_LINEAR_Z** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_ANGULAR_X** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_ANGULAR_Y** = `16`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[BodyAxis](class_physicsserver3d.md) **BODY_AXIS_ANGULAR_Z** = `32`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

|void| **area_add_shape**(area\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), disabled\: [bool](class_bool.md) = false) [🔗](class_physicsserver3d.md)

Adds a shape to the area, along with a transform matrix. Shapes are usually referenced by their index, so you should track which shape has a given index.

----

|void| **area_attach_object_instance_id**(area\: [RID](class_rid.md), id\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Assigns the area to a descendant of [Object](class_object.md), so it can exist in the node tree.

----

|void| **area_clear_shapes**(area\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Removes all shapes from an area. It does not delete the shapes, so they can be reassigned later.

----

[RID](class_rid.md) **area_create**() [🔗](class_physicsserver3d.md)

Creates a 3D area object in the physics server, and returns the [RID](class_rid.md) that identifies it. The default settings for the created area include a collision layer and mask set to `1`, and `monitorable` set to `false`.

Use [area_add_shape()](class_physicsserver3d.md) to add shapes to it, use [area_set_transform()](class_physicsserver3d.md) to set its transform, and use [area_set_space()](class_physicsserver3d.md) to add the area to a space. If you want the area to be detectable use [area_set_monitorable()](class_physicsserver3d.md).

----

[int](class_int.md) **area_get_collision_layer**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers an area belongs to.

----

[int](class_int.md) **area_get_collision_mask**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers an area can contact with.

----

[int](class_int.md) **area_get_object_instance_id**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Gets the instance ID of the object the area is assigned to.

----

[Variant](class_variant.md) **area_get_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns an area parameter value. A list of available parameters is on the [AreaParameter](class_physicsserver3d.md) constants.

----

[RID](class_rid.md) **area_get_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns the [RID](class_rid.md) of the nth shape of an area.

----

[int](class_int.md) **area_get_shape_count**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the number of shapes assigned to an area.

----

[Transform3D](class_transform3d.md) **area_get_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns the transform matrix of a shape within an area.

----

[RID](class_rid.md) **area_get_space**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the space assigned to the area.

----

[Transform3D](class_transform3d.md) **area_get_transform**(area\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the transform matrix for an area.

----

|void| **area_remove_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Removes a shape from an area. It does not delete the shape, so it can be reassigned later.

----

|void| **area_set_area_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_physicsserver3d.md)

Sets the area's area monitor callback. This callback will be called when any other (shape of an) area enters or exits (a shape of) the given area, and must take the following five parameters:

1. an integer `status`: either [AREA_BODY_ADDED](class_physicsserver3d.md) or [AREA_BODY_REMOVED](class_physicsserver3d.md) depending on whether the other area's shape entered or exited the area,

2. an [RID](class_rid.md) `area_rid`: the [RID](class_rid.md) of the other area that entered or exited the area,

3. an integer `instance_id`: the `ObjectID` attached to the other area,

4. an integer `area_shape_idx`: the index of the shape of the other area that entered or exited the area,

5. an integer `self_shape_idx`: the index of the shape of the area where the other area entered or exited.

By counting (or keeping track of) the shapes that enter and exit, it can be determined if an area (with all its shapes) is entering for the first time or exiting for the last time.

----

|void| **area_set_collision_layer**(area\: [RID](class_rid.md), layer\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Assigns the area to one or many physics layers.

----

|void| **area_set_collision_mask**(area\: [RID](class_rid.md), mask\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets which physics layers the area will monitor.

----

|void| **area_set_monitor_callback**(area\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_physicsserver3d.md)

Sets the area's body monitor callback. This callback will be called when any other (shape of a) body enters or exits (a shape of) the given area, and must take the following five parameters:

1. an integer `status`: either [AREA_BODY_ADDED](class_physicsserver3d.md) or [AREA_BODY_REMOVED](class_physicsserver3d.md) depending on whether the other body shape entered or exited the area,

2. an [RID](class_rid.md) `body_rid`: the [RID](class_rid.md) of the body that entered or exited the area,

3. an integer `instance_id`: the `ObjectID` attached to the body,

4. an integer `body_shape_idx`: the index of the shape of the body that entered or exited the area,

5. an integer `self_shape_idx`: the index of the shape of the area where the body entered or exited.

By counting (or keeping track of) the shapes that enter and exit, it can be determined if a body (with all its shapes) is entering for the first time or exiting for the last time.

----

|void| **area_set_monitorable**(area\: [RID](class_rid.md), monitorable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **area_set_param**(area\: [RID](class_rid.md), param\: [AreaParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) [🔗](class_physicsserver3d.md)

Sets the value for an area parameter. A list of available parameters is on the [AreaParameter](class_physicsserver3d.md) constants.

----

|void| **area_set_ray_pickable**(area\: [RID](class_rid.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets object pickable with rays.

----

|void| **area_set_shape**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Substitutes a given area shape by another. The old shape is selected by its index, the new one by its [RID](class_rid.md).

----

|void| **area_set_shape_disabled**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **area_set_shape_transform**(area\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

Sets the transform matrix for an area shape.

----

|void| **area_set_space**(area\: [RID](class_rid.md), space\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Assigns a space to the area.

----

|void| **area_set_transform**(area\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

Sets the transform matrix for an area.

----

|void| **body_add_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Adds a body to the list of bodies exempt from collisions.

----

|void| **body_add_constant_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Adds a constant directional force without affecting rotation that keeps being applied over time until cleared with `body_set_constant_force(body, Vector3(0, 0, 0))`.

This is equivalent to using [body_add_constant_force()](class_physicsserver3d.md) at the body's center of mass.

----

|void| **body_add_constant_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_physicsserver3d.md)

Adds a constant positioned force to the body that keeps being applied over time until cleared with `body_set_constant_force(body, Vector3(0, 0, 0))`.

`position` is the offset from the body origin in global coordinates.

----

|void| **body_add_constant_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Adds a constant rotational force without affecting position that keeps being applied over time until cleared with `body_set_constant_torque(body, Vector3(0, 0, 0))`.

----

|void| **body_add_shape**(body\: [RID](class_rid.md), shape\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), disabled\: [bool](class_bool.md) = false) [🔗](class_physicsserver3d.md)

Adds a shape to the body, along with a transform matrix. Shapes are usually referenced by their index, so you should track which shape has a given index.

----

|void| **body_apply_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies a directional force without affecting rotation. A force is time dependent and meant to be applied every physics update.

This is equivalent to using [body_apply_force()](class_physicsserver3d.md) at the body's center of mass.

----

|void| **body_apply_central_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies a directional impulse without affecting rotation.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

This is equivalent to using [body_apply_impulse()](class_physicsserver3d.md) at the body's center of mass.

----

|void| **body_apply_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_physicsserver3d.md)

Applies a positioned force to the body. A force is time dependent and meant to be applied every physics update.

`position` is the offset from the body origin in global coordinates.

----

|void| **body_apply_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_physicsserver3d.md)

Applies a positioned impulse to the body.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

`position` is the offset from the body origin in global coordinates.

----

|void| **body_apply_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies a rotational force without affecting position. A force is time dependent and meant to be applied every physics update.

----

|void| **body_apply_torque_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies a rotational impulse to the body without affecting the position.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

----

|void| **body_attach_object_instance_id**(body\: [RID](class_rid.md), id\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Assigns the body to a descendant of [Object](class_object.md), so it can exist in the node tree.

----

|void| **body_clear_shapes**(body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Removes all shapes from a body.

----

[RID](class_rid.md) **body_create**() [🔗](class_physicsserver3d.md)

Creates a 3D body object in the physics server, and returns the [RID](class_rid.md) that identifies it. The default settings for the created area include a collision layer and mask set to `1`, and body mode set to [BODY_MODE_RIGID](class_physicsserver3d.md).

Use [body_add_shape()](class_physicsserver3d.md) to add shapes to it, use [body_set_state()](class_physicsserver3d.md) to set its transform, and use [body_set_space()](class_physicsserver3d.md) to add the body to a space.

----

[int](class_int.md) **body_get_collision_layer**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers a body belongs to.

----

[int](class_int.md) **body_get_collision_mask**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers a body can collide with.

----

[float](class_float.md) **body_get_collision_priority**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the body's collision priority.

----

[Vector3](class_vector3.md) **body_get_constant_force**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the body's total constant positional forces applied during each physics update.

See [body_add_constant_force()](class_physicsserver3d.md) and [body_add_constant_central_force()](class_physicsserver3d.md).

----

[Vector3](class_vector3.md) **body_get_constant_torque**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the body's total constant rotational forces applied during each physics update.

See [body_add_constant_torque()](class_physicsserver3d.md).

----

[PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) **body_get_direct_state**(body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Returns the [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) of the body. Returns `null` if the body is destroyed or removed from the physics space.

----

[int](class_int.md) **body_get_max_contacts_reported**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the maximum contacts that can be reported. See [body_set_max_contacts_reported()](class_physicsserver3d.md).

----

[BodyMode](class_physicsserver3d.md) **body_get_mode**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the body mode.

----

[int](class_int.md) **body_get_object_instance_id**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Gets the instance ID of the object the area is assigned to.

----

[Variant](class_variant.md) **body_get_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns the value of a body parameter. A list of available parameters is on the [BodyParameter](class_physicsserver3d.md) constants.

----

[RID](class_rid.md) **body_get_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns the [RID](class_rid.md) of the nth shape of a body.

----

[int](class_int.md) **body_get_shape_count**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the number of shapes assigned to a body.

----

[Transform3D](class_transform3d.md) **body_get_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns the transform matrix of a body shape.

----

[RID](class_rid.md) **body_get_space**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the [RID](class_rid.md) of the space assigned to a body.

----

[Variant](class_variant.md) **body_get_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns a body state.

----

[bool](class_bool.md) **body_is_axis_locked**(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **body_is_continuous_collision_detection_enabled**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

If `true`, the continuous collision detection mode is enabled.

----

[bool](class_bool.md) **body_is_omitting_force_integration**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns `true` if the body is omitting the standard force integration. See [body_set_omit_force_integration()](class_physicsserver3d.md).

----

|void| **body_remove_collision_exception**(body\: [RID](class_rid.md), excepted_body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Removes a body from the list of bodies exempt from collisions.

Continuous collision detection tries to predict where a moving body will collide, instead of moving it and correcting its movement if it collided.

----

|void| **body_remove_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Removes a shape from a body. The shape is not deleted, so it can be reused afterwards.

----

|void| **body_reset_mass_properties**(body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Restores the default inertia and center of mass based on shapes to cancel any custom values previously set using [body_set_param()](class_physicsserver3d.md).

----

|void| **body_set_axis_lock**(body\: [RID](class_rid.md), axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **body_set_axis_velocity**(body\: [RID](class_rid.md), axis_velocity\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Sets an axis velocity. The velocity in the given vector axis will be set as the given vector length. This is useful for jumping behavior.

----

|void| **body_set_collision_layer**(body\: [RID](class_rid.md), layer\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the physics layer or layers a body belongs to.

----

|void| **body_set_collision_mask**(body\: [RID](class_rid.md), mask\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the physics layer or layers a body can collide with.

----

|void| **body_set_collision_priority**(body\: [RID](class_rid.md), priority\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the body's collision priority.

----

|void| **body_set_constant_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Sets the body's total constant positional forces applied during each physics update.

See [body_add_constant_force()](class_physicsserver3d.md) and [body_add_constant_central_force()](class_physicsserver3d.md).

----

|void| **body_set_constant_torque**(body\: [RID](class_rid.md), torque\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Sets the body's total constant rotational forces applied during each physics update.

See [body_add_constant_torque()](class_physicsserver3d.md).

----

|void| **body_set_enable_continuous_collision_detection**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

If `true`, the continuous collision detection mode is enabled.

Continuous collision detection tries to predict where a moving body will collide, instead of moving it and correcting its movement if it collided.

----

|void| **body_set_force_integration_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md), userdata\: [Variant](class_variant.md) = null) [🔗](class_physicsserver3d.md)

Sets the body's custom force integration callback function to `callable`. Use an empty [Callable](class_callable.md) (`Callable()`) to clear the custom callback.

The function `callable` will be called every physics tick, before the standard force integration (see [body_set_omit_force_integration()](class_physicsserver3d.md)). It can be used for example to update the body's linear and angular velocity based on contact with other bodies.

If `userdata` is not `null`, the function `callable` must take the following two parameters:

1. `state`: a [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md), used to retrieve and modify the body's state,

2. `userdata`: a [Variant](class_variant.md); its value will be the `userdata` passed into this method.

If `userdata` is `null`, then `callable` must take only the `state` parameter.

----

|void| **body_set_max_contacts_reported**(body\: [RID](class_rid.md), amount\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the maximum contacts to report. Bodies can keep a log of the contacts with other bodies. This is enabled by setting the maximum number of contacts reported to a number greater than 0.

----

|void| **body_set_mode**(body\: [RID](class_rid.md), mode\: [BodyMode](class_physicsserver3d.md)) [🔗](class_physicsserver3d.md)

Sets the body mode.

----

|void| **body_set_omit_force_integration**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets whether the body omits the standard force integration. If `enable` is `true`, the body will not automatically use applied forces, torques, and damping to update the body's linear and angular velocity. In this case, [body_set_force_integration_callback()](class_physicsserver3d.md) can be used to manually update the linear and angular velocity instead.

This method is called when the property [RigidBody3D.custom_integrator](class_rigidbody3d.md) is set.

----

|void| **body_set_param**(body\: [RID](class_rid.md), param\: [BodyParameter](class_physicsserver3d.md), value\: [Variant](class_variant.md)) [🔗](class_physicsserver3d.md)

Sets a body parameter. A list of available parameters is on the [BodyParameter](class_physicsserver3d.md) constants.

----

|void| **body_set_ray_pickable**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets the body pickable with rays if `enable` is set.

----

|void| **body_set_shape**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), shape\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Substitutes a given body shape by another. The old shape is selected by its index, the new one by its [RID](class_rid.md).

----

|void| **body_set_shape_disabled**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **body_set_shape_transform**(body\: [RID](class_rid.md), shape_idx\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

Sets the transform matrix for a body shape.

----

|void| **body_set_space**(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Assigns a space to the body (see [space_create()](class_physicsserver3d.md)).

----

|void| **body_set_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), value\: [Variant](class_variant.md)) [🔗](class_physicsserver3d.md)

Sets a body state.

----

|void| **body_set_state_sync_callback**(body\: [RID](class_rid.md), callable\: [Callable](class_callable.md)) [🔗](class_physicsserver3d.md)

Sets the body's state synchronization callback function to `callable`. Use an empty [Callable](class_callable.md) (`Callable()`) to clear the callback.

The function `callable` will be called every physics frame, assuming that the body was active during the previous physics tick, and can be used to fetch the latest state from the physics server.

The function `callable` must take the following parameters:

1. `state`: a [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md), used to retrieve the body's state.

----

[bool](class_bool.md) **body_test_motion**(body\: [RID](class_rid.md), parameters\: [PhysicsTestMotionParameters3D](class_physicstestmotionparameters3d.md), result\: [PhysicsTestMotionResult3D](class_physicstestmotionresult3d.md) = null) [🔗](class_physicsserver3d.md)

Returns `true` if a collision would result from moving along a motion vector from a given point in space. [PhysicsTestMotionParameters3D](class_physicstestmotionparameters3d.md) is passed to set motion parameters. [PhysicsTestMotionResult3D](class_physicstestmotionresult3d.md) can be passed to return additional information.

----

[RID](class_rid.md) **box_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D box shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the box's half-extents.

----

[RID](class_rid.md) **capsule_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D capsule shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the capsule's height and radius.

----

[RID](class_rid.md) **concave_polygon_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D concave polygon shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the concave polygon's triangles.

----

[float](class_float.md) **cone_twist_joint_get_param**(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Gets a cone twist joint parameter.

----

|void| **cone_twist_joint_set_param**(joint\: [RID](class_rid.md), param\: [ConeTwistJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets a cone twist joint parameter.

----

[RID](class_rid.md) **convex_polygon_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D convex polygon shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the convex polygon's points.

----

[RID](class_rid.md) **custom_shape_create**() [🔗](class_physicsserver3d.md)

Creates a custom shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the shape's data.

**Note:** Custom shapes are not supported by the built-in physics servers, so calling this method always produces an error when using Godot Physics or Jolt Physics. Custom physics servers implemented as GDExtensions may support a custom shape.

----

[RID](class_rid.md) **cylinder_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D cylinder shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the cylinder's height and radius.

----

|void| **free_rid**(rid\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Destroys any of the objects created by PhysicsServer3D. If the [RID](class_rid.md) passed is not one of the objects that can be created by PhysicsServer3D, an error will be sent to the console.

----

[Quaternion](class_quaternion.md) **generic_6dof_joint_get_angular_target_rotation**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the target angular orientation of a generic 6DOF joint as a body-space quaternion describing the desired orientation of body B relative to body A.

**Note:** Only for Jolt backend. Other 3D physics backends return the identity quaternion.

----

[bool](class_bool.md) **generic_6dof_joint_get_flag**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns the value of a generic 6DOF joint flag.

----

[float](class_float.md) **generic_6dof_joint_get_param**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns the value of a generic 6DOF joint parameter.

----

|void| **generic_6dof_joint_set_angular_target_rotation**(joint\: [RID](class_rid.md), target_rotation\: [Quaternion](class_quaternion.md)) [🔗](class_physicsserver3d.md)

Sets the target angular orientation of a generic 6DOF joint as a body-space quaternion describing the desired orientation of body B relative to body A.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

|void| **generic_6dof_joint_set_flag**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), flag\: [G6DOFJointAxisFlag](class_physicsserver3d.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets the value of a given generic 6DOF joint flag.

----

|void| **generic_6dof_joint_set_param**(joint\: [RID](class_rid.md), axis\: [Axis](class_vector3.md), param\: [G6DOFJointAxisParam](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the value of a given generic 6DOF joint parameter.

----

[int](class_int.md) **get_process_info**(process_info\: [ProcessInfo](class_physicsserver3d.md)) [🔗](class_physicsserver3d.md)

Returns the value of a physics engine state specified by `process_info`.

----

[RID](class_rid.md) **heightmap_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D heightmap shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the heightmap's data.

----

[bool](class_bool.md) **hinge_joint_get_flag**(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Gets a hinge joint flag.

----

[float](class_float.md) **hinge_joint_get_param**(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Gets a hinge joint parameter.

----

|void| **hinge_joint_set_flag**(joint\: [RID](class_rid.md), flag\: [HingeJointFlag](class_physicsserver3d.md), enabled\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets a hinge joint flag.

----

|void| **hinge_joint_set_param**(joint\: [RID](class_rid.md), param\: [HingeJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets a hinge joint parameter.

----

|void| **joint_clear**(joint\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **joint_create**() [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **joint_disable_collisions_between_bodies**(joint\: [RID](class_rid.md), disable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets whether the bodies attached to the [Joint3D](class_joint3d.md) will collide with each other.

----

[int](class_int.md) **joint_get_solver_priority**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Gets the priority value of the Joint3D.

**Note:** Only supported when using GodotPhysics3D. This method always returns `1` when using Jolt Physics, as it does not support joint solver priority.

----

[JointType](class_physicsserver3d.md) **joint_get_type**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the type of the Joint3D.

----

[bool](class_bool.md) **joint_is_disabled_collisions_between_bodies**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns whether the bodies attached to the [Joint3D](class_joint3d.md) will collide with each other.

----

|void| **joint_make_cone_twist**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **joint_make_generic_6dof**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

Make the joint a generic six degrees of freedom (6DOF) joint. Use [generic_6dof_joint_set_flag()](class_physicsserver3d.md) and [generic_6dof_joint_set_param()](class_physicsserver3d.md) to set the joint's flags and parameters respectively.

----

|void| **joint_make_hinge**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), hinge_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), hinge_B\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **joint_make_pin**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md), body_B\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **joint_make_slider**(joint\: [RID](class_rid.md), body_A\: [RID](class_rid.md), local_ref_A\: [Transform3D](class_transform3d.md), body_B\: [RID](class_rid.md), local_ref_B\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **joint_set_solver_priority**(joint\: [RID](class_rid.md), priority\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the priority value of the Joint3D.

**Note:** Only supported when using GodotPhysics3D. This method has no effect when using Jolt Physics, as it does not support joint solver priority.

----

[Vector3](class_vector3.md) **pin_joint_get_local_a**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns position of the joint in the local space of body a of the joint.

----

[Vector3](class_vector3.md) **pin_joint_get_local_b**(joint\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns position of the joint in the local space of body b of the joint.

----

[float](class_float.md) **pin_joint_get_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Gets a pin joint parameter.

----

|void| **pin_joint_set_local_a**(joint\: [RID](class_rid.md), local_A\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Sets position of the joint in the local space of body a of the joint.

----

|void| **pin_joint_set_local_b**(joint\: [RID](class_rid.md), local_B\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Sets position of the joint in the local space of body b of the joint.

----

|void| **pin_joint_set_param**(joint\: [RID](class_rid.md), param\: [PinJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets a pin joint parameter.

----

[RID](class_rid.md) **separation_ray_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D separation ray shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the shape's `length` and `slide_on_slope` properties.

----

|void| **set_active**(active\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Activates or deactivates the 3D physics engine.

----

[Variant](class_variant.md) **shape_get_data**(shape\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the shape data that configures the shape, such as the half-extents of a box or the triangles of a concave (trimesh) shape. See [shape_set_data()](class_physicsserver3d.md) for the precise format of this data in each case.

----

[float](class_float.md) **shape_get_margin**(shape\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the collision margin for the shape.

**Note:** This is not used in Godot Physics, so will always return `0`.

----

[ShapeType](class_physicsserver3d.md) **shape_get_type**(shape\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the shape's type.

----

|void| **shape_set_data**(shape\: [RID](class_rid.md), data\: [Variant](class_variant.md)) [🔗](class_physicsserver3d.md)

Sets the shape data that configures the shape. The `data` to be passed depends on the shape's type (see [shape_get_type()](class_physicsserver3d.md)):

- [SHAPE_WORLD_BOUNDARY](class_physicsserver3d.md): a [Plane](class_plane.md),

- [SHAPE_SEPARATION_RAY](class_physicsserver3d.md): a dictionary containing the key `"length"` with a [float](class_float.md) value and the key `"slide_on_slope"` with a [bool](class_bool.md) value,

- [SHAPE_SPHERE](class_physicsserver3d.md): a [float](class_float.md) that is the radius of the sphere,

- [SHAPE_BOX](class_physicsserver3d.md): a [Vector3](class_vector3.md) containing the half-extents of the box,

- [SHAPE_CAPSULE](class_physicsserver3d.md): a dictionary containing the keys `"height"` and `"radius"` with [float](class_float.md) values,

- [SHAPE_CYLINDER](class_physicsserver3d.md): a dictionary containing the keys `"height"` and `"radius"` with [float](class_float.md) values,

- [SHAPE_CONVEX_POLYGON](class_physicsserver3d.md): a [PackedVector3Array](class_packedvector3array.md) of points defining a convex polygon (the shape will be the convex hull of the points),

- [SHAPE_CONCAVE_POLYGON](class_physicsserver3d.md): a dictionary containing the key `"faces"` with a [PackedVector3Array](class_packedvector3array.md) value (with a length divisible by 3, so that each 3-tuple of points forms a face) and the key `"backface_collision"` with a [bool](class_bool.md) value,

- [SHAPE_HEIGHTMAP](class_physicsserver3d.md): a dictionary containing the keys `"width"` and `"depth"` with [int](class_int.md) values, and the key `"heights"` with a value that is a packed array of [float](class_float.md)s of length `width * depth` (that is a [PackedFloat32Array](class_packedfloat32array.md), or a [PackedFloat64Array](class_packedfloat64array.md) if Godot was compiled with the `precision=double` option), and optionally the keys `"min_height"` and `"max_height"` with [float](class_float.md) values,

- [SHAPE_SOFT_BODY](class_physicsserver3d.md): the input `data` is ignored and this method has no effect,

- [SHAPE_CUSTOM](class_physicsserver3d.md): the input `data` is interpreted by a custom physics server, if it supports custom shapes.

----

|void| **shape_set_margin**(shape\: [RID](class_rid.md), margin\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the collision margin for the shape.

**Note:** This is not used in Godot Physics.

----

[float](class_float.md) **slider_joint_get_param**(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Gets a slider joint parameter.

----

|void| **slider_joint_set_param**(joint\: [RID](class_rid.md), param\: [SliderJointParam](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Gets a slider joint parameter.

----

|void| **soft_body_add_collision_exception**(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Adds the given body to the list of bodies exempt from collisions.

----

|void| **soft_body_apply_central_force**(body\: [RID](class_rid.md), force\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Distributes and applies a force to all points. A force is time dependent and meant to be applied every physics update.

----

|void| **soft_body_apply_central_impulse**(body\: [RID](class_rid.md), impulse\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Distributes and applies an impulse to all points.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

----

|void| **soft_body_apply_point_force**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies a force to a point. A force is time dependent and meant to be applied every physics update.

----

|void| **soft_body_apply_point_impulse**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Applies an impulse to a point.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

----

[RID](class_rid.md) **soft_body_create**() [🔗](class_physicsserver3d.md)

Creates a new soft body and returns its internal [RID](class_rid.md).

----

[AABB](class_aabb.md) **soft_body_get_bounds**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the bounds of the given soft body in global coordinates.

----

[int](class_int.md) **soft_body_get_collision_layer**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers that the given soft body belongs to.

----

[int](class_int.md) **soft_body_get_collision_mask**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the physics layer or layers that the given soft body can collide with.

----

[float](class_float.md) **soft_body_get_damping_coefficient**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the damping coefficient of the given soft body.

----

[float](class_float.md) **soft_body_get_drag_coefficient**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the drag coefficient of the given soft body.

----

[float](class_float.md) **soft_body_get_linear_stiffness**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the linear stiffness of the given soft body.

----

[Vector3](class_vector3.md) **soft_body_get_point_global_position**(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns the current position of the given soft body point in global coordinates.

----

[float](class_float.md) **soft_body_get_pressure_coefficient**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the pressure coefficient of the given soft body.

----

[float](class_float.md) **soft_body_get_shrinking_factor**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the shrinking factor of the given soft body.

----

[int](class_int.md) **soft_body_get_simulation_precision**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the simulation precision of the given soft body.

----

[RID](class_rid.md) **soft_body_get_space**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the [RID](class_rid.md) of the space assigned to the given soft body.

----

[Variant](class_variant.md) **soft_body_get_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns the given soft body state.

**Note:** Godot's default physics implementation does not support [BODY_STATE_LINEAR_VELOCITY](class_physicsserver3d.md), [BODY_STATE_ANGULAR_VELOCITY](class_physicsserver3d.md), [BODY_STATE_SLEEPING](class_physicsserver3d.md), or [BODY_STATE_CAN_SLEEP](class_physicsserver3d.md).

----

[float](class_float.md) **soft_body_get_total_mass**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns the total mass assigned to the given soft body.

----

[bool](class_bool.md) **soft_body_is_point_pinned**(body\: [RID](class_rid.md), point_index\: [int](class_int.md)) |const| [🔗](class_physicsserver3d.md)

Returns whether the given soft body point is pinned.

----

|void| **soft_body_move_point**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), global_position\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3d.md)

Moves the given soft body point to a position in global coordinates.

----

|void| **soft_body_pin_point**(body\: [RID](class_rid.md), point_index\: [int](class_int.md), pin\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Pins or unpins the given soft body point based on the value of `pin`.

**Note:** Pinning a point effectively makes it kinematic, preventing it from being affected by forces, but you can still move it using [soft_body_move_point()](class_physicsserver3d.md).

----

|void| **soft_body_remove_all_pinned_points**(body\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Unpins all points of the given soft body.

----

|void| **soft_body_remove_collision_exception**(body\: [RID](class_rid.md), body_b\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Removes the given body from the list of bodies exempt from collisions.

----

|void| **soft_body_set_collision_layer**(body\: [RID](class_rid.md), layer\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the physics layer or layers the given soft body belongs to.

----

|void| **soft_body_set_collision_mask**(body\: [RID](class_rid.md), mask\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the physics layer or layers the given soft body can collide with.

----

|void| **soft_body_set_damping_coefficient**(body\: [RID](class_rid.md), damping_coefficient\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the damping coefficient of the given soft body. Higher values will slow down the body more noticeably when forces are applied.

----

|void| **soft_body_set_drag_coefficient**(body\: [RID](class_rid.md), drag_coefficient\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the drag coefficient of the given soft body. Higher values increase this body's air resistance.

**Note:** This value is currently unused by Godot's default physics implementation.

----

|void| **soft_body_set_linear_stiffness**(body\: [RID](class_rid.md), stiffness\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the linear stiffness of the given soft body. Higher values will result in a stiffer body, while lower values will increase the body's ability to bend. The value can be between `0.0` and `1.0` (inclusive).

----

|void| **soft_body_set_mesh**(body\: [RID](class_rid.md), mesh\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Sets the mesh of the given soft body.

----

|void| **soft_body_set_pressure_coefficient**(body\: [RID](class_rid.md), pressure_coefficient\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the pressure coefficient of the given soft body. Simulates pressure build-up from inside this body. Higher values increase the strength of this effect.

----

|void| **soft_body_set_ray_pickable**(body\: [RID](class_rid.md), enable\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Sets whether the given soft body will be pickable when using object picking.

----

|void| **soft_body_set_shrinking_factor**(body\: [RID](class_rid.md), shrinking_factor\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the shrinking factor of the given soft body.

----

|void| **soft_body_set_simulation_precision**(body\: [RID](class_rid.md), simulation_precision\: [int](class_int.md)) [🔗](class_physicsserver3d.md)

Sets the simulation precision of the given soft body. Increasing this value will improve the resulting simulation, but can affect performance. Use with care.

----

|void| **soft_body_set_space**(body\: [RID](class_rid.md), space\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Assigns a space to the given soft body (see [space_create()](class_physicsserver3d.md)).

----

|void| **soft_body_set_state**(body\: [RID](class_rid.md), state\: [BodyState](class_physicsserver3d.md), variant\: [Variant](class_variant.md)) [🔗](class_physicsserver3d.md)

Sets the given body state for the given body.

**Note:** Godot's default physics implementation does not support [BODY_STATE_LINEAR_VELOCITY](class_physicsserver3d.md), [BODY_STATE_ANGULAR_VELOCITY](class_physicsserver3d.md), [BODY_STATE_SLEEPING](class_physicsserver3d.md), or [BODY_STATE_CAN_SLEEP](class_physicsserver3d.md).

----

|void| **soft_body_set_total_mass**(body\: [RID](class_rid.md), total_mass\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the total mass for the given soft body.

----

|void| **soft_body_set_transform**(body\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_physicsserver3d.md)

Sets the global transform of the given soft body.

----

|void| **soft_body_update_rendering_server**(body\: [RID](class_rid.md), rendering_server_handler\: [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.md)) [🔗](class_physicsserver3d.md)

Requests that the physics server updates the rendering server with the latest positions of the given soft body's points through the `rendering_server_handler` interface.

----

[RID](class_rid.md) **space_create**() [🔗](class_physicsserver3d.md)

Creates a space. A space is a collection of parameters for the physics engine that can be assigned to an area or a body. It can be assigned to an area with [area_set_space()](class_physicsserver3d.md), or to a body with [body_set_space()](class_physicsserver3d.md).

----

[PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **space_get_direct_state**(space\: [RID](class_rid.md)) [🔗](class_physicsserver3d.md)

Returns the state of a space, a [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md). This object can be used to make collision/intersection queries.

----

[float](class_float.md) **space_get_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md)) |const| [🔗](class_physicsserver3d.md)

Returns the value of a space parameter.

----

[bool](class_bool.md) **space_is_active**(space\: [RID](class_rid.md)) |const| [🔗](class_physicsserver3d.md)

Returns whether the space is active.

----

|void| **space_set_active**(space\: [RID](class_rid.md), active\: [bool](class_bool.md)) [🔗](class_physicsserver3d.md)

Marks a space as active. It will not have an effect, unless it is assigned to an area or body.

----

|void| **space_set_param**(space\: [RID](class_rid.md), param\: [SpaceParameter](class_physicsserver3d.md), value\: [float](class_float.md)) [🔗](class_physicsserver3d.md)

Sets the value for a space parameter. A list of available parameters is on the [SpaceParameter](class_physicsserver3d.md) constants.

----

[RID](class_rid.md) **sphere_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D sphere shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the sphere's radius.

----

[RID](class_rid.md) **world_boundary_shape_create**() [🔗](class_physicsserver3d.md)

Creates a 3D world boundary shape in the physics server, and returns the [RID](class_rid.md) that identifies it. Use [shape_set_data()](class_physicsserver3d.md) to set the shape's normal direction and distance properties.
