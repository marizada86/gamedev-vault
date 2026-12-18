---
title: "EditorNode3DGizmoPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editornode3dgizmoplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editornode3dgizmoplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editornode3dgizmoplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b30b77badb7c1c91cab537c4260faa92c300d1112b0cfd9fb739bb6d070dba59
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorNode3DGizmoPlugin

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A class used by the editor to define Node3D gizmo types.

## Description

**EditorNode3DGizmoPlugin** allows you to define a new type of Gizmo. There are two main ways to do so: extending **EditorNode3DGizmoPlugin** for the simpler gizmos, or creating a new [EditorNode3DGizmo](class_editornode3dgizmo.md) type. See the tutorial in the documentation for more info.

To use **EditorNode3DGizmoPlugin**, register it using the [EditorPlugin.add_node_3d_gizmo_plugin()](class_editorplugin.md) method first.

## Tutorials

- [Node3D gizmo plugins](../tutorials/plugins/editor/3d_gizmos.md)

## Methods

| \|void\| | [_begin_handle_action](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| |
| --- | --- |
| [bool](class_bool.md) | [_can_be_hidden](class_editornode3dgizmoplugin.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_can_commit_handle_on_click](class_editornode3dgizmoplugin.md)() \|virtual\| \|const\| |
| \|void\| | [_commit_handle](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md), restore\: [Variant](class_variant.md), cancel\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_commit_subgizmos](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), ids\: [PackedInt32Array](class_packedint32array.md), restores\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], cancel\: [bool](class_bool.md)) \|virtual\| |
| [EditorNode3DGizmo](class_editornode3dgizmo.md) | [_create_gizmo](class_editornode3dgizmoplugin.md)(for_node_3d\: [Node3D](class_node3d.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_gizmo_name](class_editornode3dgizmoplugin.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_handle_name](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_handle_value](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_get_priority](class_editornode3dgizmoplugin.md)() \|virtual\| \|const\| |
| [Transform3D](class_transform3d.md) | [_get_subgizmo_transform](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), subgizmo_id\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has_gizmo](class_editornode3dgizmoplugin.md)(for_node_3d\: [Node3D](class_node3d.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_handle_highlighted](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_selectable_when_hidden](class_editornode3dgizmoplugin.md)() \|virtual\| \|const\| |
| \|void\| | [_redraw](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md)) \|virtual\| |
| \|void\| | [_set_handle](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md), camera\: [Camera3D](class_camera3d.md), screen_pos\: [Vector2](class_vector2.md)) \|virtual\| |
| \|void\| | [_set_subgizmo_transform](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), subgizmo_id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) \|virtual\| |
| [PackedInt32Array](class_packedint32array.md) | [_subgizmos_intersect_frustum](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), camera\: [Camera3D](class_camera3d.md), frustum_planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) \|virtual\| \|const\| |
| [int](class_int.md) | [_subgizmos_intersect_ray](class_editornode3dgizmoplugin.md)(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), camera\: [Camera3D](class_camera3d.md), screen_pos\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| \|void\| | [add_material](class_editornode3dgizmoplugin.md)(name\: [String](class_string.md), material\: [StandardMaterial3D](class_standardmaterial3d.md)) |
| \|void\| | [create_handle_material](class_editornode3dgizmoplugin.md)(name\: [String](class_string.md), billboard\: [bool](class_bool.md) = false, texture\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [create_icon_material](class_editornode3dgizmoplugin.md)(name\: [String](class_string.md), texture\: [Texture2D](class_texture2d.md), on_top\: [bool](class_bool.md) = false, color\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [create_material](class_editornode3dgizmoplugin.md)(name\: [String](class_string.md), color\: [Color](class_color.md), billboard\: [bool](class_bool.md) = false, on_top\: [bool](class_bool.md) = false, use_vertex_color\: [bool](class_bool.md) = false) |
| [StandardMaterial3D](class_standardmaterial3d.md) | [get_material](class_editornode3dgizmoplugin.md)(name\: [String](class_string.md), gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md) = null) |

----

## Method Descriptions

|void| **_begin_handle_action**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_can_be_hidden**() |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to define whether the gizmos handled by this plugin can be hidden or not. Returns `true` if not overridden.

----

[bool](class_bool.md) **_can_commit_handle_on_click**() |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to define whether the gizmos should commit when the final handle position is the same as the initial one. Returns `false` if not overridden.

----

|void| **_commit_handle**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md), restore\: [Variant](class_variant.md), cancel\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

Override this method to commit a handle being edited (handles must have been previously added by [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) during [_redraw()](class_editornode3dgizmoplugin.md)). This usually means creating an [UndoRedo](class_undoredo.md) action for the change, using the current handle value as "do" and the `restore` argument as "undo".

If the `cancel` argument is `true`, the `restore` value should be directly set, without any [UndoRedo](class_undoredo.md) action.

The `secondary` argument is `true` when the committed handle is secondary (see [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) for more information).

Called for this plugin's active gizmos.

----

|void| **_commit_subgizmos**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), ids\: [PackedInt32Array](class_packedint32array.md), restores\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], cancel\: [bool](class_bool.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

Override this method to commit a group of subgizmos being edited (see [_subgizmos_intersect_ray()](class_editornode3dgizmoplugin.md) and [_subgizmos_intersect_frustum()](class_editornode3dgizmoplugin.md)). This usually means creating an [UndoRedo](class_undoredo.md) action for the change, using the current transforms as "do" and the `restores` transforms as "undo".

If the `cancel` argument is `true`, the `restores` transforms should be directly set, without any [UndoRedo](class_undoredo.md) action. As with all subgizmo methods, transforms are given in local space respect to the gizmo's Node3D. Called for this plugin's active gizmos.

----

[EditorNode3DGizmo](class_editornode3dgizmo.md) **_create_gizmo**(for_node_3d\: [Node3D](class_node3d.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to return a custom [EditorNode3DGizmo](class_editornode3dgizmo.md) for the 3D nodes of your choice, return `null` for the rest of nodes. See also [_has_gizmo()](class_editornode3dgizmoplugin.md).

----

[String](class_string.md) **_get_gizmo_name**() |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to provide the name that will appear in the gizmo visibility menu.

----

[String](class_string.md) **_get_handle_name**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to provide gizmo's handle names. The `secondary` argument is `true` when the requested handle is secondary (see [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) for more information). Called for this plugin's active gizmos.

----

[Variant](class_variant.md) **_get_handle_value**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to return the current value of a handle. This value will be requested at the start of an edit and used as the `restore` argument in [_commit_handle()](class_editornode3dgizmoplugin.md).

The `secondary` argument is `true` when the requested handle is secondary (see [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) for more information).

Called for this plugin's active gizmos.

----

[int](class_int.md) **_get_priority**() |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to set the gizmo's priority. Gizmos with higher priority will have precedence when processing inputs like handles or subgizmos selection.

All built-in editor gizmos return a priority of `-1`. If not overridden, this method will return `0`, which means custom gizmos will automatically get higher priority than built-in gizmos.

----

[Transform3D](class_transform3d.md) **_get_subgizmo_transform**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), subgizmo_id\: [int](class_int.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to return the current transform of a subgizmo. As with all subgizmo methods, the transform should be in local space respect to the gizmo's Node3D. This transform will be requested at the start of an edit and used in the `restore` argument in [_commit_subgizmos()](class_editornode3dgizmoplugin.md). Called for this plugin's active gizmos.

----

[bool](class_bool.md) **_has_gizmo**(for_node_3d\: [Node3D](class_node3d.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to define which Node3D nodes have a gizmo from this plugin. Whenever a [Node3D](class_node3d.md) node is added to a scene this method is called, if it returns `true` the node gets a generic [EditorNode3DGizmo](class_editornode3dgizmo.md) assigned and is added to this plugin's list of active gizmos.

----

[bool](class_bool.md) **_is_handle_highlighted**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to return `true` whenever to given handle should be highlighted in the editor. The `secondary` argument is `true` when the requested handle is secondary (see [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) for more information). Called for this plugin's active gizmos.

----

[bool](class_bool.md) **_is_selectable_when_hidden**() |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to define whether Node3D with this gizmo should be selectable even when the gizmo is hidden.

----

|void| **_redraw**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

Override this method to add all the gizmo elements whenever a gizmo update is requested. It's common to call [EditorNode3DGizmo.clear()](class_editornode3dgizmo.md) at the beginning of this method and then add visual elements depending on the node's properties.

----

|void| **_set_handle**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), handle_id\: [int](class_int.md), secondary\: [bool](class_bool.md), camera\: [Camera3D](class_camera3d.md), screen_pos\: [Vector2](class_vector2.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

Override this method to update the node's properties when the user drags a gizmo handle (previously added with [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md)). The provided `screen_pos` is the mouse position in screen coordinates and the `camera` can be used to convert it to raycasts.

The `secondary` argument is `true` when the edited handle is secondary (see [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md) for more information).

Called for this plugin's active gizmos.

----

|void| **_set_subgizmo_transform**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), subgizmo_id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |virtual| [🔗](class_editornode3dgizmoplugin.md)

Override this method to update the node properties during subgizmo editing (see [_subgizmos_intersect_ray()](class_editornode3dgizmoplugin.md) and [_subgizmos_intersect_frustum()](class_editornode3dgizmoplugin.md)). The `transform` is given in the Node3D's local coordinate system. Called for this plugin's active gizmos.

----

[PackedInt32Array](class_packedint32array.md) **_subgizmos_intersect_frustum**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), camera\: [Camera3D](class_camera3d.md), frustum_planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to allow selecting subgizmos using mouse drag box selection. Given a `camera` and `frustum_planes`, this method should return which subgizmos are contained within the frustums. The `frustum_planes` argument consists of an array with all the [Plane](class_plane.md)s that make up the selection frustum. The returned value should contain a list of unique subgizmo identifiers, these identifiers can have any non-negative value and will be used in other virtual methods like [_get_subgizmo_transform()](class_editornode3dgizmoplugin.md) or [_commit_subgizmos()](class_editornode3dgizmoplugin.md). Called for this plugin's active gizmos.

----

[int](class_int.md) **_subgizmos_intersect_ray**(gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md), camera\: [Camera3D](class_camera3d.md), screen_pos\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_editornode3dgizmoplugin.md)

Override this method to allow selecting subgizmos using mouse clicks. Given a `camera` and a `screen_pos` in screen coordinates, this method should return which subgizmo should be selected. The returned value should be a unique subgizmo identifier, which can have any non-negative value and will be used in other virtual methods like [_get_subgizmo_transform()](class_editornode3dgizmoplugin.md) or [_commit_subgizmos()](class_editornode3dgizmoplugin.md). Called for this plugin's active gizmos.

----

|void| **add_material**(name\: [String](class_string.md), material\: [StandardMaterial3D](class_standardmaterial3d.md)) [🔗](class_editornode3dgizmoplugin.md)

Adds a new material to the internal material list for the plugin. It can then be accessed with [get_material()](class_editornode3dgizmoplugin.md). Should not be overridden.

----

|void| **create_handle_material**(name\: [String](class_string.md), billboard\: [bool](class_bool.md) = false, texture\: [Texture2D](class_texture2d.md) = null) [🔗](class_editornode3dgizmoplugin.md)

Creates a handle material with its variants (selected and/or editable) and adds them to the internal material list. They can then be accessed with [get_material()](class_editornode3dgizmoplugin.md) and used in [EditorNode3DGizmo.add_handles()](class_editornode3dgizmo.md). Should not be overridden.

You can optionally provide a texture to use instead of the default icon.

----

|void| **create_icon_material**(name\: [String](class_string.md), texture\: [Texture2D](class_texture2d.md), on_top\: [bool](class_bool.md) = false, color\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_editornode3dgizmoplugin.md)

Creates an icon material with its variants (selected and/or editable) and adds them to the internal material list. They can then be accessed with [get_material()](class_editornode3dgizmoplugin.md) and used in [EditorNode3DGizmo.add_unscaled_billboard()](class_editornode3dgizmo.md). Should not be overridden.

----

|void| **create_material**(name\: [String](class_string.md), color\: [Color](class_color.md), billboard\: [bool](class_bool.md) = false, on_top\: [bool](class_bool.md) = false, use_vertex_color\: [bool](class_bool.md) = false) [🔗](class_editornode3dgizmoplugin.md)

Creates an unshaded material with its variants (selected and/or editable) and adds them to the internal material list. They can then be accessed with [get_material()](class_editornode3dgizmoplugin.md) and used in [EditorNode3DGizmo.add_mesh()](class_editornode3dgizmo.md) and [EditorNode3DGizmo.add_lines()](class_editornode3dgizmo.md). Should not be overridden.

----

[StandardMaterial3D](class_standardmaterial3d.md) **get_material**(name\: [String](class_string.md), gizmo\: [EditorNode3DGizmo](class_editornode3dgizmo.md) = null) [🔗](class_editornode3dgizmoplugin.md)

Gets material from the internal list of materials. If an [EditorNode3DGizmo](class_editornode3dgizmo.md) is provided, it will try to get the corresponding variant (selected and/or editable).
