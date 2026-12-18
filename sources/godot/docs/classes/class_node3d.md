---
title: "Node3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_node3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_node3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_node3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: be0398eda242ad3b2acfe0f2e556ca3e4b2da028c6dedb60809f4a396fe12a55
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Node3D

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AudioListener3D](class_audiolistener3d.md), [AudioStreamPlayer3D](class_audiostreamplayer3d.md), [BoneAttachment3D](class_boneattachment3d.md), [Camera3D](class_camera3d.md), [CollisionObject3D](class_collisionobject3d.md), [CollisionPolygon3D](class_collisionpolygon3d.md), [CollisionShape3D](class_collisionshape3d.md), [GridMap](class_gridmap.md), [ImporterMeshInstance3D](class_importermeshinstance3d.md), [Joint3D](class_joint3d.md), [LightmapProbe](class_lightmapprobe.md), [Marker3D](class_marker3d.md), [NavigationLink3D](class_navigationlink3d.md), [NavigationObstacle3D](class_navigationobstacle3d.md), [NavigationRegion3D](class_navigationregion3d.md), [OpenXRCompositionLayer](class_openxrcompositionlayer.md), [OpenXRHand](class_openxrhand.md), [OpenXRRenderModel](class_openxrrendermodel.md), [OpenXRRenderModelManager](class_openxrrendermodelmanager.md), [Path3D](class_path3d.md), [PathFollow3D](class_pathfollow3d.md), [RayCast3D](class_raycast3d.md), [RemoteTransform3D](class_remotetransform3d.md), [ShapeCast3D](class_shapecast3d.md), [Skeleton3D](class_skeleton3d.md), [SkeletonModifier3D](class_skeletonmodifier3d.md), [SpringArm3D](class_springarm3d.md), [SpringBoneCollision3D](class_springbonecollision3d.md), [VehicleWheel3D](class_vehiclewheel3d.md), [VisualInstance3D](class_visualinstance3d.md), [XRFaceModifier3D](class_xrfacemodifier3d.md), [XRNode3D](class_xrnode3d.md), [XROrigin3D](class_xrorigin3d.md)

Base object in 3D space, inherited by all 3D nodes.

## Description

The **Node3D** node is the base representation of a node in 3D space. All other 3D nodes inherit from this class.

Affine operations (translation, rotation, scale) are calculated in the coordinate system relative to the parent, unless the **Node3D**'s [top_level](class_node3d.md) is `true`. In this coordinate system, affine operations correspond to direct affine operations on the **Node3D**'s [transform](class_node3d.md). The term *parent space* refers to this coordinate system. The coordinate system that is attached to the **Node3D** itself is referred to as object-local coordinate system, or *local space*.

**Note:** Unless otherwise specified, all methods that need angle parameters must receive angles in *radians*. To convert degrees to radians, use [@GlobalScope.deg_to_rad()](class_@globalscope.md).

**Note:** In Godot 3 and older, **Node3D** was named *Spatial*.

## Tutorials

- [Introduction to 3D](../tutorials/3d/introduction_to_3d.md)

- [All 3D Demos](https://github.com/godotengine/godot-demo-projects/tree/master/3d)

## Properties

| [Basis](class_basis.md) | [basis](class_node3d.md) |  |
| --- | --- | --- |
| [Basis](class_basis.md) | [global_basis](class_node3d.md) |  |
| [Vector3](class_vector3.md) | [global_position](class_node3d.md) |  |
| [Vector3](class_vector3.md) | [global_rotation](class_node3d.md) |  |
| [Vector3](class_vector3.md) | [global_rotation_degrees](class_node3d.md) |  |
| [Transform3D](class_transform3d.md) | [global_transform](class_node3d.md) |  |
| [Vector3](class_vector3.md) | [position](class_node3d.md) | `Vector3(0, 0, 0)` |
| [Quaternion](class_quaternion.md) | [quaternion](class_node3d.md) |  |
| [Vector3](class_vector3.md) | [rotation](class_node3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [rotation_degrees](class_node3d.md) |  |
| [RotationEditMode](class_node3d.md) | [rotation_edit_mode](class_node3d.md) | `0` |
| [EulerOrder](class_@globalscope.md) | [rotation_order](class_node3d.md) | `2` |
| [Vector3](class_vector3.md) | [scale](class_node3d.md) | `Vector3(1, 1, 1)` |
| [bool](class_bool.md) | [top_level](class_node3d.md) | `false` |
| [Transform3D](class_transform3d.md) | [transform](class_node3d.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [NodePath](class_nodepath.md) | [visibility_parent](class_node3d.md) | `NodePath("")` |
| [bool](class_bool.md) | [visible](class_node3d.md) | `true` |

## Methods

| \|void\| | [add_gizmo](class_node3d.md)(gizmo\: [Node3DGizmo](class_node3dgizmo.md)) |
| --- | --- |
| \|void\| | [clear_gizmos](class_node3d.md)() |
| \|void\| | [clear_subgizmo_selection](class_node3d.md)() |
| \|void\| | [force_update_transform](class_node3d.md)() |
| [Array](class_array.md)\[[Node3DGizmo](class_node3dgizmo.md)\] | [get_gizmos](class_node3d.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [get_global_transform_interpolated](class_node3d.md)() |
| [Node3D](class_node3d.md) | [get_parent_node_3d](class_node3d.md)() \|const\| |
| [World3D](class_world3d.md) | [get_world_3d](class_node3d.md)() \|const\| |
| \|void\| | [global_rotate](class_node3d.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |
| \|void\| | [global_scale](class_node3d.md)(scale\: [Vector3](class_vector3.md)) |
| \|void\| | [global_translate](class_node3d.md)(offset\: [Vector3](class_vector3.md)) |
| \|void\| | [hide](class_node3d.md)() |
| [bool](class_bool.md) | [is_local_transform_notification_enabled](class_node3d.md)() \|const\| |
| [bool](class_bool.md) | [is_scale_disabled](class_node3d.md)() \|const\| |
| [bool](class_bool.md) | [is_transform_notification_enabled](class_node3d.md)() \|const\| |
| [bool](class_bool.md) | [is_visible_in_tree](class_node3d.md)() \|const\| |
| \|void\| | [look_at](class_node3d.md)(target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) |
| \|void\| | [look_at_from_position](class_node3d.md)(position\: [Vector3](class_vector3.md), target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) |
| \|void\| | [orthonormalize](class_node3d.md)() |
| \|void\| | [rotate](class_node3d.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |
| \|void\| | [rotate_object_local](class_node3d.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |
| \|void\| | [rotate_x](class_node3d.md)(angle\: [float](class_float.md)) |
| \|void\| | [rotate_y](class_node3d.md)(angle\: [float](class_float.md)) |
| \|void\| | [rotate_z](class_node3d.md)(angle\: [float](class_float.md)) |
| \|void\| | [scale_object_local](class_node3d.md)(scale\: [Vector3](class_vector3.md)) |
| \|void\| | [set_disable_scale](class_node3d.md)(disable\: [bool](class_bool.md)) |
| \|void\| | [set_identity](class_node3d.md)() |
| \|void\| | [set_ignore_transform_notification](class_node3d.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [set_notify_local_transform](class_node3d.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_notify_transform](class_node3d.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_subgizmo_selection](class_node3d.md)(gizmo\: [Node3DGizmo](class_node3dgizmo.md), id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [show](class_node3d.md)() |
| [Vector3](class_vector3.md) | [to_global](class_node3d.md)(local_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [to_local](class_node3d.md)(global_point\: [Vector3](class_vector3.md)) \|const\| |
| \|void\| | [translate](class_node3d.md)(offset\: [Vector3](class_vector3.md)) |
| \|void\| | [translate_object_local](class_node3d.md)(offset\: [Vector3](class_vector3.md)) |
| \|void\| | [update_gizmos](class_node3d.md)() |

----

## Signals

**visibility_changed**() [🔗](class_node3d.md)

Emitted when this node's visibility changes (see [visible](class_node3d.md) and [is_visible_in_tree()](class_node3d.md)).

This signal is emitted *after* the related [NOTIFICATION_VISIBILITY_CHANGED](class_node3d.md) notification.

----

## Enumerations

enum **RotationEditMode**: [🔗](class_node3d.md)

[RotationEditMode](class_node3d.md) **ROTATION_EDIT_MODE_EULER** = `0`

The rotation is edited using a [Vector3](class_vector3.md) in [Euler angles](https://en.wikipedia.org/wiki/Euler_angles). In Godot, Euler angles always use intrinsic order, meaning that rotation happens around the local axes of the object.

[RotationEditMode](class_node3d.md) **ROTATION_EDIT_MODE_QUATERNION** = `1`

The rotation is edited using a [Quaternion](class_quaternion.md). Quaternions avoid [gimbal lock](../tutorials/3d/using_transforms.md) and having to choose an order of rotation, but are less intuitive. Quaternion rotation is mostly the same as rotors in 3D geometric algebra, except that the numbers are labeled differently.

[RotationEditMode](class_node3d.md) **ROTATION_EDIT_MODE_BASIS** = `2`

The rotation is edited using a [Basis](class_basis.md). In this mode, the raw [basis](class_node3d.md)'s axes can be freely modified, but the [scale](class_node3d.md) property is not available.

----

## Constants

**NOTIFICATION_TRANSFORM_CHANGED** = `2000` [🔗](class_node3d.md)

Notification received when this node's [global_transform](class_node3d.md) changes, if [is_transform_notification_enabled()](class_node3d.md) is `true`. See also [set_notify_transform()](class_node3d.md).

**Note:** Most 3D nodes such as [VisualInstance3D](class_visualinstance3d.md) or [CollisionObject3D](class_collisionobject3d.md) automatically enable this to function correctly.

**Note:** In the editor, nodes will propagate this notification to their children if a gizmo is attached (see [add_gizmo()](class_node3d.md)).

**NOTIFICATION_ENTER_WORLD** = `41` [🔗](class_node3d.md)

Notification received when this node is registered to a new [World3D](class_world3d.md) (see [get_world_3d()](class_node3d.md)).

**NOTIFICATION_EXIT_WORLD** = `42` [🔗](class_node3d.md)

Notification received when this node is unregistered from the current [World3D](class_world3d.md) (see [get_world_3d()](class_node3d.md)).

This notification is sent in reversed order.

**NOTIFICATION_VISIBILITY_CHANGED** = `43` [🔗](class_node3d.md)

Notification received when this node's visibility changes (see [visible](class_node3d.md) and [is_visible_in_tree()](class_node3d.md)).

This notification is received *before* the related [visibility_changed](class_node3d.md) signal.

**NOTIFICATION_LOCAL_TRANSFORM_CHANGED** = `44` [🔗](class_node3d.md)

Notification received when this node's [transform](class_node3d.md) changes, if [is_local_transform_notification_enabled()](class_node3d.md) is `true`. This is not received when a parent **Node3D**'s [transform](class_node3d.md) changes. See also [set_notify_local_transform()](class_node3d.md).

**Note:** Some 3D nodes such as [CSGShape3D](class_csgshape3d.md) or [CollisionShape3D](class_collisionshape3d.md) automatically enable this to function correctly.

----

## Property Descriptions

[Basis](class_basis.md) **basis** [🔗](class_node3d.md)

- |void| **set_basis**(value\: [Basis](class_basis.md))
- [Basis](class_basis.md) **get_basis**()

Basis of the [transform](class_node3d.md) property. Represents the rotation, scale, and shear of this node in parent space (relative to the parent node).

----

[Basis](class_basis.md) **global_basis** [🔗](class_node3d.md)

- |void| **set_global_basis**(value\: [Basis](class_basis.md))
- [Basis](class_basis.md) **get_global_basis**()

Basis of the [global_transform](class_node3d.md) property. Represents the rotation, scale, and shear of this node in global space (relative to the world).

**Note:** If the node is not inside the tree, getting this property fails and returns [Basis.IDENTITY](class_basis.md).

----

[Vector3](class_vector3.md) **global_position** [🔗](class_node3d.md)

- |void| **set_global_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_global_position**()

Global position (translation) of this node in global space (relative to the world). This is equivalent to the [global_transform](class_node3d.md)'s [Transform3D.origin](class_transform3d.md).

**Note:** If the node is not inside the tree, getting this property fails and returns [Vector3.ZERO](class_vector3.md).

----

[Vector3](class_vector3.md) **global_rotation** [🔗](class_node3d.md)

- |void| **set_global_rotation**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_global_rotation**()

Global rotation of this node as [Euler angles](https://en.wikipedia.org/wiki/Euler_angles), in radians and in global space (relative to the world). This value is obtained from [global_basis](class_node3d.md)'s rotation.

- The [Vector3.x](class_vector3.md) is the angle around the global X axis (pitch);

- The [Vector3.y](class_vector3.md) is the angle around the global Y axis (yaw);

- The [Vector3.z](class_vector3.md) is the angle around the global Z axis (roll).

**Note:** Unlike [rotation](class_node3d.md), this property always follows the YXZ convention ([@GlobalScope.EULER_ORDER_YXZ](class_@globalscope.md)).

**Note:** If the node is not inside the tree, getting this property fails and returns [Vector3.ZERO](class_vector3.md).

----

[Vector3](class_vector3.md) **global_rotation_degrees** [🔗](class_node3d.md)

- |void| **set_global_rotation_degrees**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_global_rotation_degrees**()

The [global_rotation](class_node3d.md) of this node, in degrees instead of radians.

**Note:** If the node is not inside the tree, getting this property fails and returns [Vector3.ZERO](class_vector3.md).

----

[Transform3D](class_transform3d.md) **global_transform** [🔗](class_node3d.md)

- |void| **set_global_transform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_global_transform**()

The transformation of this node, in global space (relative to the world). Contains and represents this node's [global_position](class_node3d.md), [global_rotation](class_node3d.md), and global scale.

**Note:** If the node is not inside the tree, getting this property fails and returns [Transform3D.IDENTITY](class_transform3d.md).

----

[Vector3](class_vector3.md) **position** = `Vector3(0, 0, 0)` [🔗](class_node3d.md)

- |void| **set_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_position**()

Position (translation) of this node in parent space (relative to the parent node). This is equivalent to the [transform](class_node3d.md)'s [Transform3D.origin](class_transform3d.md).

----

[Quaternion](class_quaternion.md) **quaternion** [🔗](class_node3d.md)

- |void| **set_quaternion**(value\: [Quaternion](class_quaternion.md))
- [Quaternion](class_quaternion.md) **get_quaternion**()

Rotation of this node represented as a [Quaternion](class_quaternion.md) in parent space (relative to the parent node). This value is obtained from [basis](class_node3d.md)'s rotation.

**Note:** Quaternions are much more suitable for 3D math but are less intuitive. Setting this property can be useful for interpolation (see [Quaternion.slerp()](class_quaternion.md)).

----

[Vector3](class_vector3.md) **rotation** = `Vector3(0, 0, 0)` [🔗](class_node3d.md)

- |void| **set_rotation**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation**()

Rotation of this node as [Euler angles](https://en.wikipedia.org/wiki/Euler_angles), in radians and in parent space (relative to the parent node). This value is obtained from [basis](class_node3d.md)'s rotation.

- The [Vector3.x](class_vector3.md) is the angle around the local X axis (pitch);

- The [Vector3.y](class_vector3.md) is the angle around the local Y axis (yaw);

- The [Vector3.z](class_vector3.md) is the angle around the local Z axis (roll).

The order of each consecutive rotation can be changed with [rotation_order](class_node3d.md) (see [EulerOrder](class_@globalscope.md) constants). In Godot, Euler angles always use intrinsic order. By default, the intrinsic YXZ convention is used ([@GlobalScope.EULER_ORDER_YXZ](class_@globalscope.md)).

**Note:** This property is edited in degrees in the inspector. If you want to use degrees in a script, use [rotation_degrees](class_node3d.md).

----

[Vector3](class_vector3.md) **rotation_degrees** [🔗](class_node3d.md)

- |void| **set_rotation_degrees**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_rotation_degrees**()

The [rotation](class_node3d.md) of this node, in degrees instead of radians.

**Note:** This is **not** the property available in the Inspector dock.

----

[RotationEditMode](class_node3d.md) **rotation_edit_mode** = `0` [🔗](class_node3d.md)

- |void| **set_rotation_edit_mode**(value\: [RotationEditMode](class_node3d.md))
- [RotationEditMode](class_node3d.md) **get_rotation_edit_mode**()

How this node's rotation and scale are displayed in the Inspector dock.

----

[EulerOrder](class_@globalscope.md) **rotation_order** = `2` [🔗](class_node3d.md)

- |void| **set_rotation_order**(value\: [EulerOrder](class_@globalscope.md))
- [EulerOrder](class_@globalscope.md) **get_rotation_order**()

The axis rotation order of the [rotation](class_node3d.md) property. In Godot, Euler angles always use intrinsic order, meaning that the final orientation is calculated by rotating around the local axes in this order.

----

[Vector3](class_vector3.md) **scale** = `Vector3(1, 1, 1)` [🔗](class_node3d.md)

- |void| **set_scale**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_scale**()

Scale of this node in local space (relative to this node). This value is obtained from [basis](class_node3d.md)'s scale.

**Note:** The behavior of some 3D node types is not affected by this property. These include [Light3D](class_light3d.md), [Camera3D](class_camera3d.md), [AudioStreamPlayer3D](class_audiostreamplayer3d.md), and more.

**Warning:** The scale's components must either be all positive or all negative, and **not** exactly `0.0`. Otherwise, it won't be possible to obtain the scale from the [basis](class_node3d.md). This may cause the intended scale to be lost when reloaded from disk, and potentially other unstable behavior.

----

[bool](class_bool.md) **top_level** = `false` [🔗](class_node3d.md)

- |void| **set_as_top_level**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_set_as_top_level**()

If `true`, the node does not inherit its transformations from its parent. As such, node transformations will only be in global space, which also means that [global_transform](class_node3d.md) and [transform](class_node3d.md) will be identical.

----

[Transform3D](class_transform3d.md) **transform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_node3d.md)

- |void| **set_transform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_transform**()

The local transformation of this node, in parent space (relative to the parent node). Contains and represents this node's [position](class_node3d.md), [rotation](class_node3d.md), and [scale](class_node3d.md).

----

[NodePath](class_nodepath.md) **visibility_parent** = `NodePath("")` [🔗](class_node3d.md)

- |void| **set_visibility_parent**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_visibility_parent**()

Path to the visibility range parent for this node and its descendants. The visibility parent must be a [GeometryInstance3D](class_geometryinstance3d.md).

Any visual instance will only be visible if the visibility parent (and all of its visibility ancestors) is hidden by being closer to the camera than its own [GeometryInstance3D.visibility_range_begin](class_geometryinstance3d.md). Nodes hidden via the [visible](class_node3d.md) property are essentially removed from the visibility dependency tree, so dependent instances will not take the hidden node or its descendants into account.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_node3d.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, this node can be visible. The node is only rendered when all of its ancestors are visible, as well. That means [is_visible_in_tree()](class_node3d.md) must return `true`.

----

## Method Descriptions

|void| **add_gizmo**(gizmo\: [Node3DGizmo](class_node3dgizmo.md)) [🔗](class_node3d.md)

Attaches the given `gizmo` to this node. Only works in the editor.

**Note:** `gizmo` should be an [EditorNode3DGizmo](class_editornode3dgizmo.md). The argument type is [Node3DGizmo](class_node3dgizmo.md) to avoid depending on editor classes in **Node3D**.

----

|void| **clear_gizmos**() [🔗](class_node3d.md)

Clears all [EditorNode3DGizmo](class_editornode3dgizmo.md) objects attached to this node. Only works in the editor.

----

|void| **clear_subgizmo_selection**() [🔗](class_node3d.md)

Deselects all subgizmos for this node. Useful to call when the selected subgizmo may no longer exist after a property change. Only works in the editor.

----

|void| **force_update_transform**() [🔗](class_node3d.md)

Forces the node's [global_transform](class_node3d.md) to update, by sending [NOTIFICATION_TRANSFORM_CHANGED](class_node3d.md). Fails if the node is not inside the tree.

**Note:** For performance reasons, transform changes are usually accumulated and applied *once* at the end of the frame. The update propagates through **Node3D** children, as well. Therefore, use this method only when you need an up-to-date transform (such as during physics operations).

----

[Array](class_array.md)\[[Node3DGizmo](class_node3dgizmo.md)\] **get_gizmos**() |const| [🔗](class_node3d.md)

Returns all the [EditorNode3DGizmo](class_editornode3dgizmo.md) objects attached to this node. Only works in the editor.

----

[Transform3D](class_transform3d.md) **get_global_transform_interpolated**() [🔗](class_node3d.md)

When using physics interpolation, there will be circumstances in which you want to know the interpolated (displayed) transform of a node rather than the standard transform (which may only be accurate to the most recent physics tick).

This is particularly important for frame-based operations that take place in [Node._process()](class_node.md), rather than [Node._physics_process()](class_node.md). Examples include [Camera3D](class_camera3d.md)s focusing on a node, or finding where to fire lasers from on a frame rather than physics tick.

**Note:** This function creates an interpolation pump on the **Node3D** the first time it is called, which can respond to physics interpolation resets. If you get problems with "streaking" when initially following a **Node3D**, be sure to call [get_global_transform_interpolated()](class_node3d.md) at least once *before* resetting the **Node3D** physics interpolation.

----

[Node3D](class_node3d.md) **get_parent_node_3d**() |const| [🔗](class_node3d.md)

Returns the parent **Node3D** that directly affects this node's [global_transform](class_node3d.md). Returns `null` if no parent exists, the parent is not a **Node3D**, or [top_level](class_node3d.md) is `true`.

**Note:** This method is not always equivalent to [Node.get_parent()](class_node.md), which does not take [top_level](class_node3d.md) into account.

----

[World3D](class_world3d.md) **get_world_3d**() |const| [🔗](class_node3d.md)

Returns the [World3D](class_world3d.md) this node is registered to.

Usually, this is the same as the world used by this node's viewport (see [Node.get_viewport()](class_node.md) and [Viewport.find_world_3d()](class_viewport.md)).

----

|void| **global_rotate**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [global_basis](class_node3d.md) around the global `axis` by the given `angle`, in radians. This operation is calculated in global space (relative to the world) and preserves the [global_position](class_node3d.md).

----

|void| **global_scale**(scale\: [Vector3](class_vector3.md)) [🔗](class_node3d.md)

Scales this node's [global_basis](class_node3d.md) by the given `scale` factor. This operation is calculated in global space (relative to the world) and preserves the [global_position](class_node3d.md).

**Note:** This method is not to be confused with the [scale](class_node3d.md) property.

----

|void| **global_translate**(offset\: [Vector3](class_vector3.md)) [🔗](class_node3d.md)

Adds the given translation `offset` to the node's [global_position](class_node3d.md) in global space (relative to the world).

----

|void| **hide**() [🔗](class_node3d.md)

Prevents this node from being rendered. Equivalent to setting [visible](class_node3d.md) to `false`. This is the opposite of [show()](class_node3d.md).

----

[bool](class_bool.md) **is_local_transform_notification_enabled**() |const| [🔗](class_node3d.md)

Returns `true` if the node receives [NOTIFICATION_LOCAL_TRANSFORM_CHANGED](class_node3d.md) whenever [transform](class_node3d.md) changes. This is enabled with [set_notify_local_transform()](class_node3d.md).

----

[bool](class_bool.md) **is_scale_disabled**() |const| [🔗](class_node3d.md)

Returns `true` if this node's [global_transform](class_node3d.md) is automatically orthonormalized. This results in this node not appearing distorted, as if its global scale were set to [Vector3.ONE](class_vector3.md) (or its negative counterpart). See also [set_disable_scale()](class_node3d.md) and [orthonormalize()](class_node3d.md).

**Note:** [transform](class_node3d.md) is not affected by this setting.

----

[bool](class_bool.md) **is_transform_notification_enabled**() |const| [🔗](class_node3d.md)

Returns `true` if the node receives [NOTIFICATION_TRANSFORM_CHANGED](class_node3d.md) whenever [global_transform](class_node3d.md) changes. This is enabled with [set_notify_transform()](class_node3d.md).

----

[bool](class_bool.md) **is_visible_in_tree**() |const| [🔗](class_node3d.md)

Returns `true` if this node is inside the scene tree and the [visible](class_node3d.md) property is `true` for this node and all of its **Node3D** ancestors *in sequence*. An ancestor of any other type (such as [Node](class_node.md) or [Node2D](class_node2d.md)) breaks the sequence. See also [Node.get_parent()](class_node.md).

**Note:** This method cannot take [VisualInstance3D.layers](class_visualinstance3d.md) into account, so even if this method returns `true`, the node may not be rendered.

----

|void| **look_at**(target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) [🔗](class_node3d.md)

Rotates the node so that the local forward axis (-Z, [Vector3.FORWARD](class_vector3.md)) points toward the `target` position. This operation is calculated in global space (relative to the world).

The local up axis (+Y) points as close to the `up` vector as possible while staying perpendicular to the local forward axis. The resulting transform is orthogonal, and the scale is preserved. Non-uniform scaling may not work correctly.

The `target` position cannot be the same as the node's position, the `up` vector cannot be [Vector3.ZERO](class_vector3.md). Furthermore, the direction from the node's position to the `target` position cannot be parallel to the `up` vector, to avoid an unintended rotation around the local Z axis.

If `use_model_front` is `true`, the +Z axis (asset front) is treated as forward (implies +X is left) and points toward the `target` position. By default, the -Z axis (camera forward) is treated as forward (implies +X is right).

**Note:** This method fails if the node is not in the scene tree. If necessary, use [look_at_from_position()](class_node3d.md) instead.

----

|void| **look_at_from_position**(position\: [Vector3](class_vector3.md), target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) [🔗](class_node3d.md)

Moves the node to the specified `position`, then rotates the node to point toward the `target` position, similar to [look_at()](class_node3d.md). This operation is calculated in global space (relative to the world).

----

|void| **orthonormalize**() [🔗](class_node3d.md)

Orthonormalizes this node's [basis](class_node3d.md). This method sets this node's [scale](class_node3d.md) to [Vector3.ONE](class_vector3.md) (or its negative counterpart), but preserves the [position](class_node3d.md) and [rotation](class_node3d.md). See also [Transform3D.orthonormalized()](class_transform3d.md).

----

|void| **rotate**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [basis](class_node3d.md) around the `axis` by the given `angle`, in radians. This operation is calculated in parent space (relative to the parent) and preserves the [position](class_node3d.md).

----

|void| **rotate_object_local**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [basis](class_node3d.md) around the `axis` by the given `angle`, in radians. This operation is calculated in local space (relative to this node) and preserves the [position](class_node3d.md).

----

|void| **rotate_x**(angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [basis](class_node3d.md) around the X axis by the given `angle`, in radians. This operation is calculated in parent space (relative to the parent) and preserves the [position](class_node3d.md).

----

|void| **rotate_y**(angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [basis](class_node3d.md) around the Y axis by the given `angle`, in radians. This operation is calculated in parent space (relative to the parent) and preserves the [position](class_node3d.md).

----

|void| **rotate_z**(angle\: [float](class_float.md)) [🔗](class_node3d.md)

Rotates this node's [basis](class_node3d.md) around the Z axis by the given `angle`, in radians. This operation is calculated in parent space (relative to the parent) and preserves the [position](class_node3d.md).

----

|void| **scale_object_local**(scale\: [Vector3](class_vector3.md)) [🔗](class_node3d.md)

Scales this node's [basis](class_node3d.md) by the given `scale` factor. This operation is calculated in local space (relative to this node) and preserves the [position](class_node3d.md).

----

|void| **set_disable_scale**(disable\: [bool](class_bool.md)) [🔗](class_node3d.md)

If `true`, this node's [global_transform](class_node3d.md) is automatically orthonormalized. This results in this node not appearing distorted, as if its global scale were set to [Vector3.ONE](class_vector3.md) (or its negative counterpart). See also [is_scale_disabled()](class_node3d.md) and [orthonormalize()](class_node3d.md).

**Note:** [transform](class_node3d.md) is not affected by this setting.

----

|void| **set_identity**() [🔗](class_node3d.md)

Sets this node's [transform](class_node3d.md) to [Transform3D.IDENTITY](class_transform3d.md), which resets all transformations in parent space ([position](class_node3d.md), [rotation](class_node3d.md), and [scale](class_node3d.md)).

----

|void| **set_ignore_transform_notification**(enabled\: [bool](class_bool.md)) [🔗](class_node3d.md)

If `true`, the node will not receive [NOTIFICATION_TRANSFORM_CHANGED](class_node3d.md) or [NOTIFICATION_LOCAL_TRANSFORM_CHANGED](class_node3d.md).

It may useful to call this method when handling these notifications to prevent infinite recursion.

----

|void| **set_notify_local_transform**(enable\: [bool](class_bool.md)) [🔗](class_node3d.md)

If `true`, the node will receive [NOTIFICATION_LOCAL_TRANSFORM_CHANGED](class_node3d.md) whenever [transform](class_node3d.md) changes.

**Note:** Some 3D nodes such as [CSGShape3D](class_csgshape3d.md) or [CollisionShape3D](class_collisionshape3d.md) automatically enable this to function correctly.

----

|void| **set_notify_transform**(enable\: [bool](class_bool.md)) [🔗](class_node3d.md)

If `true`, the node will receive [NOTIFICATION_TRANSFORM_CHANGED](class_node3d.md) whenever [global_transform](class_node3d.md) changes.

**Note:** Most 3D nodes such as [VisualInstance3D](class_visualinstance3d.md) or [CollisionObject3D](class_collisionobject3d.md) automatically enable this to function correctly.

**Note:** In the editor, nodes will propagate this notification to their children if a gizmo is attached (see [add_gizmo()](class_node3d.md)).

----

|void| **set_subgizmo_selection**(gizmo\: [Node3DGizmo](class_node3dgizmo.md), id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_node3d.md)

Selects the `gizmo`'s subgizmo with the given `id` and sets its transform. Only works in the editor.

**Note:** The gizmo object would typically be an instance of [EditorNode3DGizmo](class_editornode3dgizmo.md), but the argument type is kept generic to avoid creating a dependency on editor classes in **Node3D**.

----

|void| **show**() [🔗](class_node3d.md)

Allows this node to be rendered. Equivalent to setting [visible](class_node3d.md) to `true`. This is the opposite of [hide()](class_node3d.md).

----

[Vector3](class_vector3.md) **to_global**(local_point\: [Vector3](class_vector3.md)) |const| [🔗](class_node3d.md)

Returns the `local_point` converted from this node's local space to global space. This is the opposite of [to_local()](class_node3d.md).

----

[Vector3](class_vector3.md) **to_local**(global_point\: [Vector3](class_vector3.md)) |const| [🔗](class_node3d.md)

Returns the `global_point` converted from global space to this node's local space. This is the opposite of [to_global()](class_node3d.md).

----

|void| **translate**(offset\: [Vector3](class_vector3.md)) [🔗](class_node3d.md)

Adds the given translation `offset` to the node's position, in local space (relative to this node).

**Note:** Prefer using [translate_object_local()](class_node3d.md), instead, as this method may be changed in a future release.

**Note:** Despite the naming convention, this operation is **not** calculated in parent space for compatibility reasons. To translate in parent space, add `offset` to the [position](class_node3d.md) (`node_3d.position += offset`).

----

|void| **translate_object_local**(offset\: [Vector3](class_vector3.md)) [🔗](class_node3d.md)

Adds the given translation `offset` to the node's position, in local space (relative to this node).

----

|void| **update_gizmos**() [🔗](class_node3d.md)

Updates all the [EditorNode3DGizmo](class_editornode3dgizmo.md) objects attached to this node. Only works in the editor.
