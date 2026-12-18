---
title: "CollisionObject2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionobject2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionobject2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionobject2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a5fa3e65c0d486da9eb0d0fa01b068542e46932aaf2fe05a9aa87be19f31adad
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionObject2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Area2D](class_area2d.md), [PhysicsBody2D](class_physicsbody2d.md)

Abstract base class for 2D physics objects.

## Description

Abstract base class for 2D physics objects. **CollisionObject2D** can hold any number of [Shape2D](class_shape2d.md)s for collision. Each shape must be assigned to a *shape owner*. Shape owners are not nodes and do not appear in the editor, but are accessible through code using the `shape_owner_*` methods.

**Note:** Only collisions between objects within the same canvas ([Viewport](class_viewport.md) canvas or [CanvasLayer](class_canvaslayer.md)) are supported. The behavior of collisions between objects in different canvases is undefined.

## Properties

| [int](class_int.md) | [collision_layer](class_collisionobject2d.md) | `1` |
| --- | --- | --- |
| [int](class_int.md) | [collision_mask](class_collisionobject2d.md) | `1` |
| [float](class_float.md) | [collision_priority](class_collisionobject2d.md) | `1.0` |
| [DisableMode](class_collisionobject2d.md) | [disable_mode](class_collisionobject2d.md) | `0` |
| [bool](class_bool.md) | [input_pickable](class_collisionobject2d.md) | `true` |

## Methods

| \|void\| | [_input_event](class_collisionobject2d.md)(viewport\: [Viewport](class_viewport.md), event\: [InputEvent](class_inputevent.md), shape_idx\: [int](class_int.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_mouse_enter](class_collisionobject2d.md)() \|virtual\| |
| \|void\| | [_mouse_exit](class_collisionobject2d.md)() \|virtual\| |
| \|void\| | [_mouse_shape_enter](class_collisionobject2d.md)(shape_idx\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_mouse_shape_exit](class_collisionobject2d.md)(shape_idx\: [int](class_int.md)) \|virtual\| |
| [int](class_int.md) | [create_shape_owner](class_collisionobject2d.md)(owner\: [Object](class_object.md)) |
| [bool](class_bool.md) | [get_collision_layer_value](class_collisionobject2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_collisionobject2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_rid](class_collisionobject2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_shape_owner_one_way_collision_direction](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_shape_owner_one_way_collision_margin](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_shape_owners](class_collisionobject2d.md)() |
| [bool](class_bool.md) | [is_shape_owner_disabled](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_shape_owner_one_way_collision_enabled](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_shape_owner](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) |
| \|void\| | [set_collision_layer_value](class_collisionobject2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_collision_mask_value](class_collisionobject2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| [int](class_int.md) | [shape_find_owner](class_collisionobject2d.md)(shape_index\: [int](class_int.md)) \|const\| |
| \|void\| | [shape_owner_add_shape](class_collisionobject2d.md)(owner_id\: [int](class_int.md), shape\: [Shape2D](class_shape2d.md)) |
| \|void\| | [shape_owner_clear_shapes](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) |
| [Object](class_object.md) | [shape_owner_get_owner](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [Shape2D](class_shape2d.md) | [shape_owner_get_shape](class_collisionobject2d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shape_owner_get_shape_count](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shape_owner_get_shape_index](class_collisionobject2d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [shape_owner_get_transform](class_collisionobject2d.md)(owner_id\: [int](class_int.md)) \|const\| |
| \|void\| | [shape_owner_remove_shape](class_collisionobject2d.md)(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |
| \|void\| | [shape_owner_set_disabled](class_collisionobject2d.md)(owner_id\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [shape_owner_set_one_way_collision](class_collisionobject2d.md)(owner_id\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [shape_owner_set_one_way_collision_direction](class_collisionobject2d.md)(owner_id\: [int](class_int.md), direction\: [Vector2](class_vector2.md)) |
| \|void\| | [shape_owner_set_one_way_collision_margin](class_collisionobject2d.md)(owner_id\: [int](class_int.md), margin\: [float](class_float.md)) |
| \|void\| | [shape_owner_set_transform](class_collisionobject2d.md)(owner_id\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) |

----

## Signals

**input_event**(viewport\: [Node](class_node.md), event\: [InputEvent](class_inputevent.md), shape_idx\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Emitted when an unhandled input event occurs. Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set. See [_input_event()](class_collisionobject2d.md) for details.

----

**mouse_entered**() [🔗](class_collisionobject2d.md)

Emitted when the mouse pointer enters any of this object's shapes. Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject2D** won't cause this signal to be emitted.

**Note:** Due to the lack of continuous collision detection, this signal may not be emitted in the expected order if the mouse moves fast enough and the **CollisionObject2D**'s area is small. This signal may also not be emitted if another **CollisionObject2D** is overlapping the **CollisionObject2D** in question.

----

**mouse_exited**() [🔗](class_collisionobject2d.md)

Emitted when the mouse pointer exits all this object's shapes. Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject2D** won't cause this signal to be emitted.

**Note:** Due to the lack of continuous collision detection, this signal may not be emitted in the expected order if the mouse moves fast enough and the **CollisionObject2D**'s area is small. This signal may also not be emitted if another **CollisionObject2D** is overlapping the **CollisionObject2D** in question.

----

**mouse_shape_entered**(shape_idx\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Emitted when the mouse pointer enters any of this object's shapes or moves from one shape to another. `shape_idx` is the child index of the newly entered [Shape2D](class_shape2d.md). Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set.

----

**mouse_shape_exited**(shape_idx\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Emitted when the mouse pointer exits any of this object's shapes. `shape_idx` is the child index of the exited [Shape2D](class_shape2d.md). Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set.

----

## Enumerations

enum **DisableMode**: [🔗](class_collisionobject2d.md)

[DisableMode](class_collisionobject2d.md) **DISABLE_MODE_REMOVE** = `0`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), remove from the physics simulation to stop all physics interactions with this **CollisionObject2D**.

Automatically re-added to the physics simulation when the [Node](class_node.md) is processed again.

[DisableMode](class_collisionobject2d.md) **DISABLE_MODE_MAKE_STATIC** = `1`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), make the body static. Doesn't affect [Area2D](class_area2d.md). [PhysicsBody2D](class_physicsbody2d.md) can't be affected by forces or other bodies while static.

Automatically set [PhysicsBody2D](class_physicsbody2d.md) back to its original mode when the [Node](class_node.md) is processed again.

[DisableMode](class_collisionobject2d.md) **DISABLE_MODE_KEEP_ACTIVE** = `2`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), do not affect the physics simulation.

----

## Property Descriptions

[int](class_int.md) **collision_layer** = `1` [🔗](class_collisionobject2d.md)

- |void| **set_collision_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_layer**()

The physics layers this CollisionObject2D is in. Collision objects can exist in one or more of 32 different layers. See also [collision_mask](class_collisionobject2d.md). For an easier way to change this value from a script, see [set_collision_layer_value()](class_collisionobject2d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_collisionobject2d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers this CollisionObject2D scans. Collision objects can scan one or more of 32 different layers. See also [collision_layer](class_collisionobject2d.md). For an easier way to change this value from a script, see [set_collision_mask_value()](class_collisionobject2d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[float](class_float.md) **collision_priority** = `1.0` [🔗](class_collisionobject2d.md)

- |void| **set_collision_priority**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_priority**()

The priority used to solve colliding when occurring penetration. The higher the priority is, the lower the penetration into the object will be. This can for example be used to prevent the player from breaking through the boundaries of a level.

----

[DisableMode](class_collisionobject2d.md) **disable_mode** = `0` [🔗](class_collisionobject2d.md)

- |void| **set_disable_mode**(value\: [DisableMode](class_collisionobject2d.md))
- [DisableMode](class_collisionobject2d.md) **get_disable_mode**()

Defines the behavior in physics when [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md).

----

[bool](class_bool.md) **input_pickable** = `true` [🔗](class_collisionobject2d.md)

- |void| **set_pickable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pickable**()

If `true`, this object is pickable. A pickable object can detect the mouse pointer entering/leaving, and if the mouse is inside it, report input events. Requires at least one [collision_layer](class_collisionobject2d.md) bit to be set.

----

## Method Descriptions

|void| **_input_event**(viewport\: [Viewport](class_viewport.md), event\: [InputEvent](class_inputevent.md), shape_idx\: [int](class_int.md)) |virtual| [🔗](class_collisionobject2d.md)

Detects unhandled mouse and touch [InputEvent](class_inputevent.md)s through `event` when they happen while hovering over the object. Gesture events are not detected. `viewport` is the [Viewport](class_viewport.md) that the event originated in (for viewports other than the main one to be detected, [Viewport.physics_object_picking](class_viewport.md) needs to be set to `true`). `shape_idx` is the index of the detected shape from [PhysicsServer2D](class_physicsserver2d.md).

See also [Node._unhandled_input()](class_node.md), [shape_find_owner()](class_collisionobject2d.md), and [shape_owner_get_owner()](class_collisionobject2d.md).

**Note:** [InputEventScreenDrag](class_inputeventscreendrag.md) events are triggered if the drag events started while hovering the object, or when the object is in the path of the drag event.

**Note:** [_input_event()](class_collisionobject2d.md) requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set.

----

|void| **_mouse_enter**() |virtual| [🔗](class_collisionobject2d.md)

Called when the mouse pointer enters any of this object's shapes. Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject2D** won't cause this function to be called.

----

|void| **_mouse_exit**() |virtual| [🔗](class_collisionobject2d.md)

Called when the mouse pointer exits all this object's shapes. Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be set. Note that moving between different shapes within a single **CollisionObject2D** won't cause this function to be called.

----

|void| **_mouse_shape_enter**(shape_idx\: [int](class_int.md)) |virtual| [🔗](class_collisionobject2d.md)

Called when the mouse pointer enters any of this object's shapes or moves from one shape to another. `shape_idx` is the child index of the newly entered [Shape2D](class_shape2d.md). Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be called.

----

|void| **_mouse_shape_exit**(shape_idx\: [int](class_int.md)) |virtual| [🔗](class_collisionobject2d.md)

Called when the mouse pointer exits any of this object's shapes. `shape_idx` is the child index of the exited [Shape2D](class_shape2d.md). Requires [input_pickable](class_collisionobject2d.md) to be `true` and at least one [collision_layer](class_collisionobject2d.md) bit to be called.

----

[int](class_int.md) **create_shape_owner**(owner\: [Object](class_object.md)) [🔗](class_collisionobject2d.md)

Creates a new shape owner for the given object. Returns `owner_id` of the new owner for future reference.

----

[bool](class_bool.md) **get_collision_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns whether or not the specified layer of the [collision_layer](class_collisionobject2d.md) is enabled, given a `layer_number` between 1 and 32. This simplifies editing this **CollisionObject2D**'s collision layer compared to assigning the [collision_layer](class_collisionobject2d.md) property directly.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns whether or not the specified layer of the [collision_mask](class_collisionobject2d.md) is enabled, given a `layer_number` between 1 and 32. This simplifies editing this **CollisionObject2D**'s collision mask compared to assigning the [collision_mask](class_collisionobject2d.md) property directly.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_collisionobject2d.md)

Returns the object's [RID](class_rid.md).

----

[Vector2](class_vector2.md) **get_shape_owner_one_way_collision_direction**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the `one_way_collision_direction` of the shape owner identified by the given `owner_id`.

----

[float](class_float.md) **get_shape_owner_one_way_collision_margin**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the `one_way_collision_margin` of the shape owner identified by given `owner_id`.

----

[PackedInt32Array](class_packedint32array.md) **get_shape_owners**() [🔗](class_collisionobject2d.md)

Returns an [Array](class_array.md) of `owner_id` identifiers. You can use these ids in other methods that take `owner_id` as an argument.

----

[bool](class_bool.md) **is_shape_owner_disabled**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

If `true`, the shape owner and its shapes are disabled.

----

[bool](class_bool.md) **is_shape_owner_one_way_collision_enabled**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns `true` if collisions for the shape owner originating from this **CollisionObject2D** will not be reported to collided with **CollisionObject2D**s.

----

|void| **remove_shape_owner**(owner_id\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Removes the given shape owner.

----

|void| **set_collision_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_collisionobject2d.md)

Based on `value`, enables or disables the specified layer in the [collision_layer](class_collisionobject2d.md), given a `layer_number` between 1 and 32.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_collisionobject2d.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_collisionobject2d.md), given a `layer_number` between 1 and 32.

----

[int](class_int.md) **shape_find_owner**(shape_index\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the `owner_id` of the given shape.

----

|void| **shape_owner_add_shape**(owner_id\: [int](class_int.md), shape\: [Shape2D](class_shape2d.md)) [🔗](class_collisionobject2d.md)

Adds a [Shape2D](class_shape2d.md) to the shape owner.

----

|void| **shape_owner_clear_shapes**(owner_id\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Removes all shapes from the shape owner.

----

[Object](class_object.md) **shape_owner_get_owner**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the parent object of the given shape owner.

----

[Shape2D](class_shape2d.md) **shape_owner_get_shape**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the [Shape2D](class_shape2d.md) with the given ID from the given shape owner.

----

[int](class_int.md) **shape_owner_get_shape_count**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the number of shapes the given shape owner contains.

----

[int](class_int.md) **shape_owner_get_shape_index**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the child index of the [Shape2D](class_shape2d.md) with the given ID from the given shape owner.

----

[Transform2D](class_transform2d.md) **shape_owner_get_transform**(owner_id\: [int](class_int.md)) |const| [🔗](class_collisionobject2d.md)

Returns the shape owner's [Transform2D](class_transform2d.md).

----

|void| **shape_owner_remove_shape**(owner_id\: [int](class_int.md), shape_id\: [int](class_int.md)) [🔗](class_collisionobject2d.md)

Removes a shape from the given shape owner.

----

|void| **shape_owner_set_disabled**(owner_id\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_collisionobject2d.md)

If `true`, disables the given shape owner.

----

|void| **shape_owner_set_one_way_collision**(owner_id\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_collisionobject2d.md)

If `enable` is `true`, collisions for the shape owner originating from this **CollisionObject2D** will not be reported to collided with **CollisionObject2D**s.

----

|void| **shape_owner_set_one_way_collision_direction**(owner_id\: [int](class_int.md), direction\: [Vector2](class_vector2.md)) [🔗](class_collisionobject2d.md)

Sets the `one_way_collision_direction` of the shape owner identified by the given `owner_id` to `direction`.

----

|void| **shape_owner_set_one_way_collision_margin**(owner_id\: [int](class_int.md), margin\: [float](class_float.md)) [🔗](class_collisionobject2d.md)

Sets the `one_way_collision_margin` of the shape owner identified by given `owner_id` to `margin` pixels.

----

|void| **shape_owner_set_transform**(owner_id\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) [🔗](class_collisionobject2d.md)

Sets the [Transform2D](class_transform2d.md) of the given shape owner.
