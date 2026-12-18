---
title: "EditorNode3DGizmo"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editornode3dgizmo.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editornode3dgizmo.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editornode3dgizmo.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 830afabcb17050389c68947c5c090585fb9c298c1696795ff392b6a8fd348313
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorNode3DGizmo

**Inherits:** [Node3DGizmo](class_node3dgizmo.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Gizmo for editing [Node3D](class_node3d.md) objects.

## Description

Gizmo that is used for providing custom visualization and editing (handles and subgizmos) for [Node3D](class_node3d.md) objects. Can be overridden to create custom gizmos, but for simple gizmos creating an [EditorNode3DGizmoPlugin](class_editornode3dgizmoplugin.md) is usually recommended.

## Methods

| \|void\| | [_begin_handle_action](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_commit_handle](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md), restore\: [Variant](class_variant.md), cancel\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_commit_subgizmos](class_editornode3dgizmo.md)(ids\: [PackedInt32Array](class_packedint32array.md), restores\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], cancel\: [bool](class_bool.md)) \|virtual\| |
| [String](class_string.md) | [_get_handle_name](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_handle_value](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [Transform3D](class_transform3d.md) | [_get_subgizmo_transform](class_editornode3dgizmo.md)(id\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_handle_highlighted](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| \|void\| | [_redraw](class_editornode3dgizmo.md)() \|virtual\| |
| \|void\| | [_set_handle](class_editornode3dgizmo.md)(id\: [int](class_int.md), secondary\: [bool](class_bool.md), camera\: [Camera3D](class_camera3d.md), point\: [Vector2](class_vector2.md)) \|virtual\| |
| \|void\| | [_set_subgizmo_transform](class_editornode3dgizmo.md)(id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| |
| [PackedInt32Array](class_packedint32array.md) | [_subgizmos_intersect_frustum](class_editornode3dgizmo.md)(camera\: [Camera3D](class_camera3d.md), frustum\: [Array](class_array.md)\[[Plane](class_plane.md)\]) \|virtual\| \|const\| |
| [int](class_int.md) | [_subgizmos_intersect_ray](class_editornode3dgizmo.md)(camera\: [Camera3D](class_camera3d.md), point\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| \|void\| | [add_collision_segments](class_editornode3dgizmo.md)(segments\: [PackedVector3Array](class_packedvector3array.md)) |
| \|void\| | [add_collision_triangles](class_editornode3dgizmo.md)(triangles\: [TriangleMesh](class_trianglemesh.md)) |
| \|void\| | [add_handles](class_editornode3dgizmo.md)(handles\: [PackedVector3Array](class_packedvector3array.md), material\: [Material](class_material.md), ids\: [PackedInt32Array](class_packedint32array.md), billboard\: [bool](class_bool.md) = false, secondary\: [bool](class_bool.md) = false) |
| \|void\| | [add_lines](class_editornode3dgizmo.md)(lines\: [PackedVector3Array](class_packedvector3array.md), material\: [Material](class_material.md), billboard\: [bool](class_bool.md) = false, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [add_mesh](class_editornode3dgizmo.md)(mesh\: [Mesh](class_mesh.md), material\: [Material](class_material.md) = null, transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), skeleton\: [SkinReference](class_skinreference.md) = null) |
| \|void\| | [add_unscaled_billboard](class_editornode3dgizmo.md)(material\: [Material](class_material.md), default_scale\: [float](class_float.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [clear](class_editornode3dgizmo.md)() |
| [Node3D](class_node3d.md) | [get_node_3d](class_editornode3dgizmo.md)() \|const\| |
| [EditorNode3DGizmoPlugin](class_editornode3dgizmoplugin.md) | [get_plugin](class_editornode3dgizmo.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_subgizmo_selection](class_editornode3dgizmo.md)() \|const\| |
| [bool](class_bool.md) | [is_selected](class_editornode3dgizmo.md)() \|const\| |
| [bool](class_bool.md) | [is_subgizmo_selected](class_editornode3dgizmo.md)(id\: [int](class_int.md)) \|const\| |
| \|void\| | [set_hidden](class_editornode3dgizmo.md)(hidden\: [bool](class_bool.md)) |
| \|void\| | [set_node_3d](class_editornode3dgizmo.md)(node\: [Node](class_node.md)) |

----

## Method Descriptions

|void| **_begin_handle_action**(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmo.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_commit_handle**(id\: [int](class_int.md), secondary\: [bool](class_bool.md), restore\: [Variant](class_variant.md), cancel\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmo.md)

Override this method to commit a handle being edited (handles must have been previously added by [add_handles()](class_editornode3dgizmo.md)). This usually means creating an [UndoRedo](class_undoredo.md) action for the change, using the current handle value as "do" and the `restore` argument as "undo".

If the `cancel` argument is `true`, the `restore` value should be directly set, without any [UndoRedo](class_undoredo.md) action.

The `secondary` argument is `true` when the committed handle is secondary (see [add_handles()](class_editornode3dgizmo.md) for more information).

----

|void| **_commit_subgizmos**(ids\: [PackedInt32Array](class_packedint32array.md), restores\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], cancel\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmo.md)

Override this method to commit a group of subgizmos being edited (see [_subgizmos_intersect_ray()](class_editornode3dgizmo.md) and [_subgizmos_intersect_frustum()](class_editornode3dgizmo.md)). This usually means creating an [UndoRedo](class_undoredo.md) action for the change, using the current transforms as "do" and the `restores` transforms as "undo".

If the `cancel` argument is `true`, the `restores` transforms should be directly set, without any [UndoRedo](class_undoredo.md) action.

----

[String](class_string.md) **_get_handle_name**(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to return the name of an edited handle (handles must have been previously added by [add_handles()](class_editornode3dgizmo.md)). Handles can be named for reference to the user when editing.

The `secondary` argument is `true` when the requested handle is secondary (see [add_handles()](class_editornode3dgizmo.md) for more information).

----

[Variant](class_variant.md) **_get_handle_value**(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to return the current value of a handle. This value will be requested at the start of an edit and used as the `restore` argument in [_commit_handle()](class_editornode3dgizmo.md).

The `secondary` argument is `true` when the requested handle is secondary (see [add_handles()](class_editornode3dgizmo.md) for more information).

----

[Transform3D](class_transform3d.md) **_get_subgizmo_transform**(id\: [int](class_int.md)) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to return the current transform of a subgizmo. This transform will be requested at the start of an edit and used as the `restore` argument in [_commit_subgizmos()](class_editornode3dgizmo.md).

----

[bool](class_bool.md) **_is_handle_highlighted**(id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to return `true` whenever the given handle should be highlighted in the editor.

The `secondary` argument is `true` when the requested handle is secondary (see [add_handles()](class_editornode3dgizmo.md) for more information).

----

|void| **_redraw**() |virtual| [🔗](class_editornode3dgizmo.md)

Override this method to add all the gizmo elements whenever a gizmo update is requested. It's common to call [clear()](class_editornode3dgizmo.md) at the beginning of this method and then add visual elements depending on the node's properties.

----

|void| **_set_handle**(id\: [int](class_int.md), secondary\: [bool](class_bool.md), camera\: [Camera3D](class_camera3d.md), point\: [Vector2](class_vector2.md)) |virtual| [🔗](class_editornode3dgizmo.md)

Override this method to update the node properties when the user drags a gizmo handle (previously added with [add_handles()](class_editornode3dgizmo.md)). The provided `point` is the mouse position in screen coordinates and the `camera` can be used to convert it to raycasts.

The `secondary` argument is `true` when the edited handle is secondary (see [add_handles()](class_editornode3dgizmo.md) for more information).

----

|void| **_set_subgizmo_transform**(id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |virtual| [🔗](class_editornode3dgizmo.md)

Override this method to update the node properties during subgizmo editing (see [_subgizmos_intersect_ray()](class_editornode3dgizmo.md) and [_subgizmos_intersect_frustum()](class_editornode3dgizmo.md)). The `transform` is given in the [Node3D](class_node3d.md)'s local coordinate system.

----

[PackedInt32Array](class_packedint32array.md) **_subgizmos_intersect_frustum**(camera\: [Camera3D](class_camera3d.md), frustum\: [Array](class_array.md)\[[Plane](class_plane.md)\]) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to allow selecting subgizmos using mouse drag box selection. Given a `camera` and a `frustum`, this method should return which subgizmos are contained within the frustum. The `frustum` argument consists of an array with all the [Plane](class_plane.md)s that make up the selection frustum. The returned value should contain a list of unique subgizmo identifiers, which can have any non-negative value and will be used in other virtual methods like [_get_subgizmo_transform()](class_editornode3dgizmo.md) or [_commit_subgizmos()](class_editornode3dgizmo.md).

----

[int](class_int.md) **_subgizmos_intersect_ray**(camera\: [Camera3D](class_camera3d.md), point\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_editornode3dgizmo.md)

Override this method to allow selecting subgizmos using mouse clicks. Given a `camera` and a `point` in screen coordinates, this method should return which subgizmo should be selected. The returned value should be a unique subgizmo identifier, which can have any non-negative value and will be used in other virtual methods like [_get_subgizmo_transform()](class_editornode3dgizmo.md) or [_commit_subgizmos()](class_editornode3dgizmo.md).

----

|void| **add_collision_segments**(segments\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_editornode3dgizmo.md)

Adds the specified `segments` to the gizmo's collision shape for picking. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **add_collision_triangles**(triangles\: [TriangleMesh](class_trianglemesh.md)) [🔗](class_editornode3dgizmo.md)

Adds collision triangles to the gizmo for picking. A [TriangleMesh](class_trianglemesh.md) can be generated from a regular [Mesh](class_mesh.md) too. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **add_handles**(handles\: [PackedVector3Array](class_packedvector3array.md), material\: [Material](class_material.md), ids\: [PackedInt32Array](class_packedint32array.md), billboard\: [bool](class_bool.md) = false, secondary\: [bool](class_bool.md) = false) [🔗](class_editornode3dgizmo.md)

Adds a list of handles (points) which can be used to edit the properties of the gizmo's [Node3D](class_node3d.md). The `ids` argument can be used to specify a custom identifier for each handle, if an empty array is passed, the ids will be assigned automatically from the `handles` argument order.

The `secondary` argument marks the added handles as secondary, meaning they will normally have lower selection priority than regular handles. When the user is holding the shift key secondary handles will switch to have higher priority than regular handles. This change in priority can be used to place multiple handles at the same point while still giving the user control on their selection.

There are virtual methods which will be called upon editing of these handles. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **add_lines**(lines\: [PackedVector3Array](class_packedvector3array.md), material\: [Material](class_material.md), billboard\: [bool](class_bool.md) = false, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_editornode3dgizmo.md)

Adds lines to the gizmo (as sets of 2 points), with a given material. The lines are used for visualizing the gizmo. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **add_mesh**(mesh\: [Mesh](class_mesh.md), material\: [Material](class_material.md) = null, transform\: [Transform3D](class_transform3d.md) = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0), skeleton\: [SkinReference](class_skinreference.md) = null) [🔗](class_editornode3dgizmo.md)

Adds a mesh to the gizmo with the specified `material`, local `transform` and `skeleton`. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **add_unscaled_billboard**(material\: [Material](class_material.md), default_scale\: [float](class_float.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_editornode3dgizmo.md)

Adds an unscaled billboard for visualization and selection. Call this method during [_redraw()](class_editornode3dgizmo.md).

----

|void| **clear**() [🔗](class_editornode3dgizmo.md)

Removes everything in the gizmo including meshes, collisions and handles.

----

[Node3D](class_node3d.md) **get_node_3d**() |const| [🔗](class_editornode3dgizmo.md)

Returns the [Node3D](class_node3d.md) node associated with this gizmo.

----

[EditorNode3DGizmoPlugin](class_editornode3dgizmoplugin.md) **get_plugin**() |const| [🔗](class_editornode3dgizmo.md)

Returns the [EditorNode3DGizmoPlugin](class_editornode3dgizmoplugin.md) that owns this gizmo. It's useful to retrieve materials using [EditorNode3DGizmoPlugin.get_material()](class_editornode3dgizmoplugin.md).

----

[PackedInt32Array](class_packedint32array.md) **get_subgizmo_selection**() |const| [🔗](class_editornode3dgizmo.md)

Returns a list of the currently selected subgizmos. Can be used to highlight selected elements during [_redraw()](class_editornode3dgizmo.md).

----

[bool](class_bool.md) **is_selected**() |const| [🔗](class_editornode3dgizmo.md)

Returns `true` if this gizmo is currently selected. Can be used to write custom visualization logic during [_redraw()](class_editornode3dgizmo.md).

----

[bool](class_bool.md) **is_subgizmo_selected**(id\: [int](class_int.md)) |const| [🔗](class_editornode3dgizmo.md)

Returns `true` if the given subgizmo is currently selected. Can be used to highlight selected elements during [_redraw()](class_editornode3dgizmo.md).

----

|void| **set_hidden**(hidden\: [bool](class_bool.md)) [🔗](class_editornode3dgizmo.md)

Sets the gizmo's hidden state. If `true`, the gizmo will be hidden. If `false`, it will be shown.

----

|void| **set_node_3d**(node\: [Node](class_node.md)) [🔗](class_editornode3dgizmo.md)

Sets the reference [Node3D](class_node3d.md) node for the gizmo. `node` must inherit from [Node3D](class_node3d.md).
