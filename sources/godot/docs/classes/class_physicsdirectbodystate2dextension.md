---
title: "PhysicsDirectBodyState2DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectbodystate2dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectbodystate2dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectbodystate2dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 52c21a1f7d988211a95ab6a57356cd6b2c7d9b3924322514ee6b614caf18e39b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectBodyState2DExtension

**Inherits:** [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md) implementations.

## Description

This class extends [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md).

## Methods

| \|void\| | [_add_constant_central_force](class_physicsdirectbodystate2dextension.md)(force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_add_constant_force](class_physicsdirectbodystate2dextension.md)(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_add_constant_torque](class_physicsdirectbodystate2dextension.md)(torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_central_force](class_physicsdirectbodystate2dextension.md)(force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_central_impulse](class_physicsdirectbodystate2dextension.md)(impulse\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_force](class_physicsdirectbodystate2dextension.md)(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_impulse](class_physicsdirectbodystate2dextension.md)(impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_torque](class_physicsdirectbodystate2dextension.md)(torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_torque_impulse](class_physicsdirectbodystate2dextension.md)(impulse\: [float](class_float.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_get_angular_velocity](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_center_of_mass](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_center_of_mass_local](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_collision_layer](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_collision_mask](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_constant_force](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_constant_torque](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_get_contact_collider](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_collider_id](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Object](class_object.md) | [_get_contact_collider_object](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_collider_position](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_collider_shape](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_collider_velocity_at_position](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_count](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_impulse](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_local_normal](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_local_position](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_local_shape](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_contact_local_velocity_at_position](class_physicsdirectbodystate2dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_inverse_inertia](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_inverse_mass](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_linear_velocity](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) | [_get_space_state](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| |
| [float](class_float.md) | [_get_step](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_total_angular_damp](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_total_gravity](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_total_linear_damp](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Transform2D](class_transform2d.md) | [_get_transform](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_velocity_at_local_position](class_physicsdirectbodystate2dextension.md)(local_position\: [Vector2](class_vector2.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_integrate_forces](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_is_sleeping](class_physicsdirectbodystate2dextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_set_angular_velocity](class_physicsdirectbodystate2dextension.md)(velocity\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_set_collision_layer](class_physicsdirectbodystate2dextension.md)(layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_collision_mask](class_physicsdirectbodystate2dextension.md)(mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_constant_force](class_physicsdirectbodystate2dextension.md)(force\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_set_constant_torque](class_physicsdirectbodystate2dextension.md)(torque\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_set_linear_velocity](class_physicsdirectbodystate2dextension.md)(velocity\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_set_sleep_state](class_physicsdirectbodystate2dextension.md)(enabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_set_transform](class_physicsdirectbodystate2dextension.md)(transform\: [Transform2D](class_transform2d.md)) \|virtual\| \|required\| |

----

## Method Descriptions

|void| **_add_constant_central_force**(force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.add_constant_central_force()](class_physicsdirectbodystate2d.md).

----

|void| **_add_constant_force**(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.add_constant_force()](class_physicsdirectbodystate2d.md).

----

|void| **_add_constant_torque**(torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.add_constant_torque()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_central_force**(force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_central_force()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_central_impulse**(impulse\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_central_impulse()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_force**(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_force()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_impulse**(impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_impulse()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_torque**(torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_torque()](class_physicsdirectbodystate2d.md).

----

|void| **_apply_torque_impulse**(impulse\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.apply_torque_impulse()](class_physicsdirectbodystate2d.md).

----

[float](class_float.md) **_get_angular_velocity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.angular_velocity](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Vector2](class_vector2.md) **_get_center_of_mass**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.center_of_mass](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Vector2](class_vector2.md) **_get_center_of_mass_local**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.center_of_mass_local](class_physicsdirectbodystate2d.md) and its respective getter.

----

[int](class_int.md) **_get_collision_layer**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_collision_mask**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector2](class_vector2.md) **_get_constant_force**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_constant_force()](class_physicsdirectbodystate2d.md).

----

[float](class_float.md) **_get_constant_torque**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_constant_torque()](class_physicsdirectbodystate2d.md).

----

[RID](class_rid.md) **_get_contact_collider**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider()](class_physicsdirectbodystate2d.md).

----

[int](class_int.md) **_get_contact_collider_id**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider_id()](class_physicsdirectbodystate2d.md).

----

[Object](class_object.md) **_get_contact_collider_object**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider_object()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_collider_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider_position()](class_physicsdirectbodystate2d.md).

----

[int](class_int.md) **_get_contact_collider_shape**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider_shape()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_collider_velocity_at_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_collider_velocity_at_position()](class_physicsdirectbodystate2d.md).

----

[int](class_int.md) **_get_contact_count**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_count()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_impulse**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_impulse()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_local_normal**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_local_normal()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_local_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_local_position()](class_physicsdirectbodystate2d.md).

----

[int](class_int.md) **_get_contact_local_shape**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_local_shape()](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **_get_contact_local_velocity_at_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_contact_local_velocity_at_position()](class_physicsdirectbodystate2d.md).

----

[float](class_float.md) **_get_inverse_inertia**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.inverse_inertia](class_physicsdirectbodystate2d.md) and its respective getter.

----

[float](class_float.md) **_get_inverse_mass**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.inverse_mass](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Vector2](class_vector2.md) **_get_linear_velocity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.linear_velocity](class_physicsdirectbodystate2d.md) and its respective getter.

----

[PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **_get_space_state**() |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_space_state()](class_physicsdirectbodystate2d.md).

----

[float](class_float.md) **_get_step**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.step](class_physicsdirectbodystate2d.md) and its respective getter.

----

[float](class_float.md) **_get_total_angular_damp**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.total_angular_damp](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Vector2](class_vector2.md) **_get_total_gravity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.total_gravity](class_physicsdirectbodystate2d.md) and its respective getter.

----

[float](class_float.md) **_get_total_linear_damp**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.total_linear_damp](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Transform2D](class_transform2d.md) **_get_transform**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.transform](class_physicsdirectbodystate2d.md) and its respective getter.

----

[Vector2](class_vector2.md) **_get_velocity_at_local_position**(local_position\: [Vector2](class_vector2.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.get_velocity_at_local_position()](class_physicsdirectbodystate2d.md).

----

|void| **_integrate_forces**() |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.integrate_forces()](class_physicsdirectbodystate2d.md).

----

[bool](class_bool.md) **_is_sleeping**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.sleeping](class_physicsdirectbodystate2d.md) and its respective getter.

----

|void| **_set_angular_velocity**(velocity\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.angular_velocity](class_physicsdirectbodystate2d.md) and its respective setter.

----

|void| **_set_collision_layer**(layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_collision_mask**(mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_constant_force**(force\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.set_constant_force()](class_physicsdirectbodystate2d.md).

----

|void| **_set_constant_torque**(torque\: [float](class_float.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Overridable version of [PhysicsDirectBodyState2D.set_constant_torque()](class_physicsdirectbodystate2d.md).

----

|void| **_set_linear_velocity**(velocity\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.linear_velocity](class_physicsdirectbodystate2d.md) and its respective setter.

----

|void| **_set_sleep_state**(enabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.sleeping](class_physicsdirectbodystate2d.md) and its respective setter.

----

|void| **_set_transform**(transform\: [Transform2D](class_transform2d.md)) |virtual| |required| [🔗](class_physicsdirectbodystate2dextension.md)

Implement to override the behavior of [PhysicsDirectBodyState2D.transform](class_physicsdirectbodystate2d.md) and its respective setter.
