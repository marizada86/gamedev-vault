---
title: "CollisionObject3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionobject3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionobject3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionobject3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 42e19c6df14c57fc6d4ef6e8c2d25400c27311599797d3bcf207484d6d6c88ab
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionObject3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Area3D](class_area3d.md), [PhysicsBody3D](class_physicsbody3d.md)

Abstract base class for 3D physics objects.

## Description

Abstract base class for 3D physics objects. **CollisionObject3D** can hold any number of [Shape3D](class_shape3d.md)s for collision. Each shape must be assigned to a *shape owner*. Shape owners are not nodes and do not appear in the editor, but are accessible through code using the `shape_owner_*` methods.

**Warning:** With a non-uniform scale, this node will likely not behave as expected. It is advised to keep its scale the same on all axes and adjust its collision shape(s) instead.

## Properties

| [int](class_int.md) | [collision_layer](class_collisionobject3d.md) | `1` |
| --- | --- | --- |
| [int](class_int.md) | [collision_mask](class_collisionobject3d.md) | `1` |
| [float](class_float.md) | [collision_priority](class_collisionobject3d.md) | `1.0` |
| [DisableMode](class_collisionobject3d.md) | [disable_mode](class_collisionobject3d.md) | `0` |
| [bool](class_bool.md) | [input_capture_on_drag](class_collisionobject3d.md) | `false` |
| [bool](class_bool.md) | [input_ray_pickable](class_collisionobject3d.md) | `true` |

## Methods

| \|void\| | [_input_event](class_collisionobject3d.md)(camera\: [Camera3D](class_camera3d.md), event\: [InputEvent](class_inputevent.md), event_position\: [Vector3](class_vector3.md), normal\: [Vector3](class_vector3.md), shape_idx\: [int](class_int.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_mouse_enter](class_collisionobject3d.md)() \|virtual\| |
| \|void\| | [_mouse_exit](class_collisionobject3d.md)() \|virtual\| |
| [int](class_int.md) | [create_shape_owner](class_collisionobject3d.md)(owner\: [Object](class_object.md)) |
| [bool](class_bool.md) | [get_collision_layer_value](class_collisionobject3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_collisionobject3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_rid](class_collisionobject3d.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_shape_owners](class_collisionobject3d.md)() |
| [bool](class_bool.md) | [is_shape_owner_disabled](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_shape_owner](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) |
| \|void\| | [set_collision_layer_value](class_collisionobject3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_collision_mask_value](class_collisionobject3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| [int](class_int.md) | [shape_find_owner](class_collisionobject3d.md)(shape_index\: [int](class_int.md)) \|const\| |
| \|void\| | [shape_owner_add_shape](class_collisionobject3d.md)(owner_id\: [int](class_int.md), shape\: [Shape3D](class_shape3d.md)) |
| \|void\| | [shape_owner_clear_shapes](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) |
| [Object](class_object.md) | [shape_owner_get_owner](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [Shape3D](class_shape3d.md) | [shape_owner_get_shape](class_collisionobject3d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shape_owner_get_shape_count](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shape_owner_get_shape_index](class_collisionobject3d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [shape_owner_get_transform](class_collisionobject3d.md)(owner_id\: [int](class_int.md)) \|const\| |
| \|void\| | [shape_owner_remove_shape](class_collisionobject3d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |
| \|void\| | [shape_owner_set_disabled](class_collisionobject3d.md)(owner_id\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [shape_owner_set_transform](class_collisionobject3d.md)(owner_id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |

----

## Signals

**input_event**(camera\: [Node](class_node.md), event\: [InputEvent](class_inputevent.md), event_position\: [Vector3](class_vector3.md), normal\: [Vector3](class_vector3.md), shape_idx\: [int](class_int.md)) [🔗](class_collisionobject3d.md)

Emitted when an unhandled input event occurs. Requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set. See [_input_event()](class_collisionobject3d.md) for details.

----

**mouse_entered**() [🔗](class_collisionobject3d.md)

Emitted when the mouse pointer enters any of this object's shapes. Requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set.

**Note:** Due to the lack of continuous collision detection, this signal may not be emitted in the expected order if the mouse moves fast enough and the **CollisionObject3D**'s area is small. This signal may also not be emitted if another **CollisionObject3D** is overlapping the **CollisionObject3D** in question.

----

**mouse_exited**() [🔗](class_collisionobject3d.md)

Emitted when the mouse pointer exits all this object's shapes. Requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set.

**Note:** Due to the lack of continuous collision detection, this signal may not be emitted in the expected order if the mouse moves fast enough and the **CollisionObject3D**'s area is small. This signal may also not be emitted if another **CollisionObject3D** is overlapping the **CollisionObject3D** in question.

----

## Enumerations

enum **DisableMode**: [🔗](class_collisionobject3d.md)

[DisableMode](class_collisionobject3d.md) **DISABLE_MODE_REMOVE** = `0`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), remove from the physics simulation to stop all physics interactions with this **CollisionObject3D**.

Automatically re-added to the physics simulation when the [Node](class_node.md) is processed again.

[DisableMode](class_collisionobject3d.md) **DISABLE_MODE_MAKE_STATIC** = `1`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), make the body static. Doesn't affect [Area3D](class_area3d.md). [PhysicsBody3D](class_physicsbody3d.md) can't be affected by forces or other bodies while static.

Automatically set [PhysicsBody3D](class_physicsbody3d.md) back to its original mode when the [Node](class_node.md) is processed again.

[DisableMode](class_collisionobject3d.md) **DISABLE_MODE_KEEP_ACTIVE** = `2`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), do not affect the physics simulation.

----

## Property Descriptions

[int](class_int.md) **collision_layer** = `1` [🔗](class_collisionobject3d.md)

- |void| **set_collision_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_layer**()

The physics layers this CollisionObject3D **is in**. Collision objects can exist in one or more of 32 different layers. See also [collision_mask](class_collisionobject3d.md). For an easier way to change this value from a script, see [set_collision_layer_value()](class_collisionobject3d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_collisionobject3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers this CollisionObject3D **scans**. Collision objects can scan one or more of 32 different layers. See also [collision_layer](class_collisionobject3d.md). For an easier way to change this value from a script, see [set_collision_mask_value()](class_collisionobject3d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[float](class_float.md) **collision_priority** = `1.0` [🔗](class_collisionobject3d.md)

- |void| **set_collision_priority**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_priority**()

The priority used to solve colliding when occurring penetration. The higher the priority is, the lower the penetration into the object will be. This can for example be used to prevent the player from breaking through the boundaries of a level.

----

[DisableMode](class_collisionobject3d.md) **disable_mode** = `0` [🔗](class_collisionobject3d.md)

- |void| **set_disable_mode**(value\: [DisableMode](class_collisionobject3d.md))
- [DisableMode](class_collisionobject3d.md) **get_disable_mode**()

Defines the behavior in physics when [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md).

----

[bool](class_bool.md) **input_capture_on_drag** = `false` [🔗](class_collisionobject3d.md)

- |void| **set_capture_input_on_drag**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_capture_input_on_drag**()

If `true`, the **CollisionObject3D** will continue to receive input events as the mouse is dragged across its shapes.

----

[bool](class_bool.md) **input_ray_pickable** = `true` [🔗](class_collisionobject3d.md)

- |void| **set_ray_pickable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ray_pickable**()

If `true`, this object is pickable. A pickable object can detect the mouse pointer entering/leaving, and if the mouse is inside it, report input events. Requires at least one [collision_layer](class_collisionobject3d.md) bit to be set.

----

## Method Descriptions

|void| **_input_event**(camera\: [Camera3D](class_camera3d.md), event\: [InputEvent](class_inputevent.md), event_position\: [Vector3](class_vector3.md), normal\: [Vector3](class_vector3.md), shape_idx\: [int](class_int.md)) |virtual| [🔗](class_collisionobject3d.md)

Detects unhandled mouse and touch [InputEvent](class_inputevent.md)s through `event` when they happen while hovering over the object. Gesture events are not detected. `camera` is the [Camera3D](class_camera3d.md) that the event originated in (for cameras inside viewports other than the main one to be detected, the parent [Viewport.physics_object_picking](class_viewport.md) needs to be set to `true`). `event_position` is the position hit by a raycast from the camera to the mouse, in global space. `normal` is the normal vector of the surface at that point in world space. `shape_idx` is the index of the detected shape from [PhysicsServer3D](class_physicsserver3d.md).

See also [Node._unhandled_input()](class_node.md), [shape_find_owner()](class_collisionobject3d.md), and [shape_owner_get_owner()](class_collisionobject3d.md).

**Note:** [InputEventScreenDrag](class_inputeventscreendrag.md) events are triggered if the drag events started while hovering the object, or when the object is in the path of the drag event.

**Note:** [_input_event()](class_collisionobject3d.md) requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set.

----

|void| **_mouse_enter**() |virtual| [🔗](class_collisionobject3d.md)

Called when the mouse pointer enters any of this object's shapes. Requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject3D** won't cause this function to be called.

----

|void| **_mouse_exit**() |virtual| [🔗](class_collisionobject3d.md)

Called when the mouse pointer exits all this object's shapes. Requires [input_ray_pickable](class_collisionobject3d.md) to be `true` and at least one [collision_layer](class_collisionobject3d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject3D** won't cause this function to be called.

----

[int](class_int.md) **create_shape_owner**(owner\: [Object](class_object.md)) [🔗](class_collisionobject3d.md)

Creates a new shape owner for the given object. Returns `owner_id` of the new owner for future reference.

----

[bool](class_bool.md) **get_collision_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns whether or not the specified layer of the [collision_layer](class_collisionobject3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns whether or not the specified layer of the [collision_mask](class_collisionobject3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_collisionobject3d.md)

Returns the object's [RID](class_rid.md).

----

[PackedInt32Array](class_packedint32array.md) **get_shape_owners**() [🔗](class_collisionobject3d.md)

Returns an [Array](class_array.md) of `owner_id` identifiers. You can use these ids in other methods that take `owner_id` as an argument.

----

[bool](class_bool.md) **is_shape_owner_disabled**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

If `true`, the shape owner and its shapes are disabled.

----

|void| **remove_shape_owner**(owner_id\: [int](class_int.md)) [🔗](class_collisionobject3d.md)

Removes the given shape owner.

----

|void| **set_collision_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_collisionobject3d.md)

Based on `value`, enables or disables the specified layer in the [collision_layer](class_collisionobject3d.md), given a `layer_number` between 1 and 32. This simplifies editing this **CollisionObject3D**'s collision layer compared to assigning the [collision_layer](class_collisionobject3d.md) property directly.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_collisionobject3d.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_collisionobject3d.md), given a `layer_number` between 1 and 32. This simplifies editing this **CollisionObject3D**'s collision mask compared to assigning the [collision_mask](class_collisionobject3d.md) property directly.

----

[int](class_int.md) **shape_find_owner**(shape_index\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the `owner_id` of the given shape.

----

|void| **shape_owner_add_shape**(owner_id\: [int](class_int.md), shape\: [Shape3D](class_shape3d.md)) [🔗](class_collisionobject3d.md)

Adds a [Shape3D](class_shape3d.md) to the shape owner.

----

|void| **shape_owner_clear_shapes**(owner_id\: [int](class_int.md)) [🔗](class_collisionobject3d.md)

Removes all shapes from the shape owner.

----

[Object](class_object.md) **shape_owner_get_owner**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the parent object of the given shape owner.

----

[Shape3D](class_shape3d.md) **shape_owner_get_shape**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the [Shape3D](class_shape3d.md) with the given ID from the given shape owner.

----

[int](class_int.md) **shape_owner_get_shape_count**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the number of shapes the given shape owner contains.

----

[int](class_int.md) **shape_owner_get_shape_index**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the child index of the [Shape3D](class_shape3d.md) with the given ID from the given shape owner.

----

[Transform3D](class_transform3d.md) **shape_owner_get_transform**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject3d.md)

Returns the shape owner's [Transform3D](class_transform3d.md).

----

|void| **shape_owner_remove_shape**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) [🔗](class_collisionobject3d.md)

Removes a shape from the given shape owner.

----

|void| **shape_owner_set_disabled**(owner_id\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_collisionobject3d.md)

If `true`, disables the given shape owner.

----

|void| **shape_owner_set_transform**(owner_id\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_collisionobject3d.md)

Sets the [Transform3D](class_transform3d.md) of the given shape owner.
