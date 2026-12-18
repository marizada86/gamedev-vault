---
title: "PhysicsDirectSpaceState3DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectspacestate3dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectspacestate3dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectspacestate3dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de92cc1d4a6a52e47c4a83028e34285eea68fc9f655cd887cd8b45fa143b7df9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectSpaceState3DExtension

**Inherits:** [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) implementations.

## Description

This class extends [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md).

## Methods

| [bool](class_bool.md) | [_cast_motion](class_physicsdirectspacestate3dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_closest_safe\: `float*`, r_closest_unsafe\: `float*`, r_info\: `PhysicsServer3DExtensionShapeRestInfo*`) \|virtual\| \|required\| |
| --- | --- |
| [bool](class_bool.md) | [_collide_shape](class_physicsdirectspacestate3dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `void*`, max_results\: [int](class_int.md), r_result_count\: `int32_t*`) \|virtual\| \|required\| |
| [Vector3](class_vector3.md) | [_get_closest_point_to_object_volume](class_physicsdirectspacestate3dextension.md)(object\: [RID](class_rid.md), point\: [Vector3](class_vector3.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_intersect_point](class_physicsdirectspacestate3dextension.md)(position\: [Vector3](class_vector3.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `PhysicsServer3DExtensionShapeResult*`, max_results\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_intersect_ray](class_physicsdirectspacestate3dextension.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), hit_from_inside\: [bool](class_bool.md), hit_back_faces\: [bool](class_bool.md), pick_ray\: [bool](class_bool.md), r_result\: `PhysicsServer3DExtensionRayResult*`) \|virtual\| \|required\| |
| [int](class_int.md) | [_intersect_shape](class_physicsdirectspacestate3dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_result_count\: `PhysicsServer3DExtensionShapeResult*`, max_results\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_rest_info](class_physicsdirectspacestate3dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_rest_info\: `PhysicsServer3DExtensionShapeRestInfo*`) \|virtual\| \|required\| |
| [bool](class_bool.md) | [is_body_excluded_from_query](class_physicsdirectspacestate3dextension.md)(body\: [RID](class_rid.md)) \|const\| |

----

## Method Descriptions

[bool](class_bool.md) **_cast_motion**(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_closest_safe\: `float*`, r_closest_unsafe\: `float*`, r_info\: `PhysicsServer3DExtensionShapeRestInfo*`) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_collide_shape**(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `void*`, max_results\: [int](class_int.md), r_result_count\: `int32_t*`) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector3](class_vector3.md) **_get_closest_point_to_object_volume**(object\: [RID](class_rid.md), point\: [Vector3](class_vector3.md)) |virtual| |required| |const| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_intersect_point**(position\: [Vector3](class_vector3.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `PhysicsServer3DExtensionShapeResult*`, max_results\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_intersect_ray**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), hit_from_inside\: [bool](class_bool.md), hit_back_faces\: [bool](class_bool.md), pick_ray\: [bool](class_bool.md), r_result\: `PhysicsServer3DExtensionRayResult*`) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_intersect_shape**(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_result_count\: `PhysicsServer3DExtensionShapeResult*`, max_results\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_rest_info**(shape_rid\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_rest_info\: `PhysicsServer3DExtensionShapeRestInfo*`) |virtual| |required| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **is_body_excluded_from_query**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsdirectspacestate3dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
