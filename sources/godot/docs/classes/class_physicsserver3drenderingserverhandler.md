---
title: "PhysicsServer3DRenderingServerHandler"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsserver3drenderingserverhandler.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsserver3drenderingserverhandler.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsserver3drenderingserverhandler.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 18adb3f81dc854ebd764bc0860acbfdbd345830ca2e9c016d7f989d1563078b3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsServer3DRenderingServerHandler

**Inherits:** [Object](class_object.md)

A class used to provide [PhysicsServer3DExtension._soft_body_update_rendering_server()](class_physicsserver3dextension.md) with a rendering handler for soft bodies.

## Methods

| \|void\| | [_set_aabb](class_physicsserver3drenderingserverhandler.md)(aabb\: [AABB](class_aabb.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_set_normal](class_physicsserver3drenderingserverhandler.md)(vertex_id\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [_set_vertex](class_physicsserver3drenderingserverhandler.md)(vertex_id\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) \|virtual\| \|required\| |
| \|void\| | [set_aabb](class_physicsserver3drenderingserverhandler.md)(aabb\: [AABB](class_aabb.md)) |
| \|void\| | [set_normal](class_physicsserver3drenderingserverhandler.md)(vertex_id\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) |
| \|void\| | [set_vertex](class_physicsserver3drenderingserverhandler.md)(vertex_id\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) |

----

## Method Descriptions

|void| **_set_aabb**(aabb\: [AABB](class_aabb.md)) |virtual| |required| [🔗](class_physicsserver3drenderingserverhandler.md)

Called by the [PhysicsServer3D](class_physicsserver3d.md) to set the bounding box for the [SoftBody3D](class_softbody3d.md).

----

|void| **_set_normal**(vertex_id\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3drenderingserverhandler.md)

Called by the [PhysicsServer3D](class_physicsserver3d.md) to set the normal for the [SoftBody3D](class_softbody3d.md) vertex at the index specified by `vertex_id`.

**Note:** The `normal` parameter used to be of type `const void*` prior to Godot 4.2.

----

|void| **_set_vertex**(vertex_id\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) |virtual| |required| [🔗](class_physicsserver3drenderingserverhandler.md)

Called by the [PhysicsServer3D](class_physicsserver3d.md) to set the position for the [SoftBody3D](class_softbody3d.md) vertex at the index specified by `vertex_id`.

**Note:** The `vertex` parameter used to be of type `const void*` prior to Godot 4.2.

----

|void| **set_aabb**(aabb\: [AABB](class_aabb.md)) [🔗](class_physicsserver3drenderingserverhandler.md)

Sets the bounding box for the [SoftBody3D](class_softbody3d.md).

----

|void| **set_normal**(vertex_id\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3drenderingserverhandler.md)

Sets the normal for the [SoftBody3D](class_softbody3d.md) vertex at the index specified by `vertex_id`.

----

|void| **set_vertex**(vertex_id\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) [🔗](class_physicsserver3drenderingserverhandler.md)

Sets the position for the [SoftBody3D](class_softbody3d.md) vertex at the index specified by `vertex_id`.
