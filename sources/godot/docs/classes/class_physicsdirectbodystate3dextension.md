---
title: "PhysicsDirectBodyState3DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectbodystate3dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectbodystate3dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectbodystate3dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e5a65424de311fb7124361a5df1ec529013688ed7194bd61d3718125107bf7b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectBodyState3DExtension

**Inherits:** [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) implementations.

## Description

This class extends [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md).

## Methods

| \|void\| | [_add_constant_central_force](class_physicsdirectbodystate3dextension.md)(force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_add_constant_force](class_physicsdirectbodystate3dextension.md)(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_add_constant_torque](class_physicsdirectbodystate3dextension.md)(torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_central_force](class_physicsdirectbodystate3dextension.md)(force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_central_impulse](class_physicsdirectbodystate3dextension.md)(impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_force](class_physicsdirectbodystate3dextension.md)(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_impulse](class_physicsdirectbodystate3dextension.md)(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_torque](class_physicsdirectbodystate3dextension.md)(torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_apply_torque_impulse](class_physicsdirectbodystate3dextension.md)(impulse\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| [Vector3](class_vector3.md) | [_get_angular_velocity](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_center_of_mass](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_center_of_mass_local](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_collision_layer](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_collision_mask](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_constant_force](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_constant_torque](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_get_contact_collider](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_collider_id](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Object](class_object.md) | [_get_contact_collider_object](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_collider_position](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_collider_shape](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_collider_velocity_at_position](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_count](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_impulse](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_local_normal](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_local_position](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_contact_local_shape](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_contact_local_velocity_at_position](class_physicsdirectbodystate3dextension.md)(contact_idx\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_inverse_inertia](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Basis](class_basis.md) | [_get_inverse_inertia_tensor](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_inverse_mass](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_linear_velocity](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Basis](class_basis.md) | [_get_principal_inertia_axes](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) | [_get_space_state](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| |
| [float](class_float.md) | [_get_step](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_total_angular_damp](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_total_gravity](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_get_total_linear_damp](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Transform3D](class_transform3d.md) | [_get_transform](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector3](class_vector3.md) | [_get_velocity_at_local_position](class_physicsdirectbodystate3dextension.md)(local_position\: [Vector3](class_vector3.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_integrate_forces](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_is_sleeping](class_physicsdirectbodystate3dextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_set_angular_velocity](class_physicsdirectbodystate3dextension.md)(velocity\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_set_collision_layer](class_physicsdirectbodystate3dextension.md)(layer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_collision_mask](class_physicsdirectbodystate3dextension.md)(mask\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_constant_force](class_physicsdirectbodystate3dextension.md)(force\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_set_constant_torque](class_physicsdirectbodystate3dextension.md)(torque\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_set_linear_velocity](class_physicsdirectbodystate3dextension.md)(velocity\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_set_sleep_state](class_physicsdirectbodystate3dextension.md)(enabled\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_set_transform](class_physicsdirectbodystate3dextension.md)(transform\: [Transform3D](class_transform3d.md)) \|virtual\| \|required\| |

----

## Method Descriptions

|void| **_add_constant_central_force**(force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_add_constant_force**(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_add_constant_torque**(torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_central_force**(force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_central_impulse**(impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_force**(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_impulse**(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_torque**(torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_apply_torque_impulse**(impulse\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_angular_velocity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_center_of_mass**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_center_of_mass_local**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_collision_layer**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_collision_mask**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_constant_force**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_constant_torque**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **_get_contact_collider**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_contact_collider_id**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Object](class_object.md) **_get_contact_collider_object**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_collider_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_contact_collider_shape**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_collider_velocity_at_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_contact_count**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_impulse**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_local_normal**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_local_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_contact_local_shape**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_contact_local_velocity_at_position**(contact_idx\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_inverse_inertia**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Basis](class_basis.md) **_get_inverse_inertia_tensor**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_get_inverse_mass**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_linear_velocity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Basis](class_basis.md) **_get_principal_inertia_axes**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **_get_space_state**() |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_get_step**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_get_total_angular_damp**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_total_gravity**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **_get_total_linear_damp**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Transform3D](class_transform3d.md) **_get_transform**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_velocity_at_local_position**(local_position\: [Vector3](class_vector3.md)) |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_integrate_forces**() |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_sleeping**() |virtual| |required| |const| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_angular_velocity**(velocity\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_collision_layer**(layer\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_collision_mask**(mask\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_constant_force**(force\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_constant_torque**(torque\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_linear_velocity**(velocity\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_sleep_state**(enabled\: [bool](class_bool.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_transform**(transform\: [Transform3D](class_transform3d.md)) |virtual| |required| [🔗](class_physicsdirectbodystate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
