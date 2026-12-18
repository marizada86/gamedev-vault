---
title: "PhysicsDirectSpaceState2DExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectspacestate2dextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectspacestate2dextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectspacestate2dextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c9f0ab7f3e7165498a38c89f1326df8b72845a1ef0e7f8b65d289b9358ba210b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectSpaceState2DExtension

**Inherits:** [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **<** [Object](class_object.md)

Provides virtual methods that can be overridden to create custom [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) implementations.

## Description

This class extends [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md).

## Methods

| [bool](class_bool.md) | [_cast_motion](class_physicsdirectspacestate2dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_closest_safe\: `float*`, r_closest_unsafe\: `float*`) \|virtual\| \|required\| |
| --- | --- |
| [bool](class_bool.md) | [_collide_shape](class_physicsdirectspacestate2dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `void*`, max_results\: [int](class_int.md), r_result_count\: `int32_t*`) \|virtual\| \|required\| |
| [int](class_int.md) | [_intersect_point](class_physicsdirectspacestate2dextension.md)(position\: [Vector2](class_vector2.md), canvas_instance_id\: [int](class_int.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `PhysicsServer2DExtensionShapeResult*`, max_results\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_intersect_ray](class_physicsdirectspacestate2dextension.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), hit_from_inside\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionRayResult*`) \|virtual\| \|required\| |
| [int](class_int.md) | [_intersect_shape](class_physicsdirectspacestate2dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionShapeResult*`, max_results\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_rest_info](class_physicsdirectspacestate2dextension.md)(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_rest_info\: `PhysicsServer2DExtensionShapeRestInfo*`) \|virtual\| \|required\| |
| [bool](class_bool.md) | [is_body_excluded_from_query](class_physicsdirectspacestate2dextension.md)(body\: [RID](class_rid.md)) \|const\| |

----

## Method Descriptions

[bool](class_bool.md) **_cast_motion**(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_closest_safe\: `float*`, r_closest_unsafe\: `float*`) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_collide_shape**(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `void*`, max_results\: [int](class_int.md), r_result_count\: `int32_t*`) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_intersect_point**(position\: [Vector2](class_vector2.md), canvas_instance_id\: [int](class_int.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_results\: `PhysicsServer2DExtensionShapeResult*`, max_results\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_intersect_ray**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), hit_from_inside\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionRayResult*`) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_intersect_shape**(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_result\: `PhysicsServer2DExtensionShapeResult*`, max_results\: [int](class_int.md)) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_rest_info**(shape_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), margin\: [float](class_float.md), collision_mask\: [int](class_int.md), collide_with_bodies\: [bool](class_bool.md), collide_with_areas\: [bool](class_bool.md), r_rest_info\: `PhysicsServer2DExtensionShapeRestInfo*`) |virtual| |required| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **is_body_excluded_from_query**(body\: [RID](class_rid.md)) |const| [🔗](class_physicsdirectspacestate2dextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
