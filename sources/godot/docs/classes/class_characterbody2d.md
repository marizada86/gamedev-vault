---
title: "CharacterBody2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_characterbody2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_characterbody2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_characterbody2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5f16512808af8976b9583f8e39d53ccc1ee1a96e604a6b2ee770b435e95a038f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CharacterBody2D

**Inherits:** [PhysicsBody2D](class_physicsbody2d.md) **<** [CollisionObject2D](class_collisionobject2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 2D physics body specialized for characters moved by script.

## Description

**CharacterBody2D** is a specialized class for physics bodies that are meant to be user-controlled. They are not affected by physics at all, but they affect other physics bodies in their path. They are mainly used to provide high-level API to move objects with wall and slope detection ([move_and_slide()](class_characterbody2d.md) method) in addition to the general collision detection provided by [PhysicsBody2D.move_and_collide()](class_physicsbody2d.md). This makes it useful for highly configurable physics bodies that must move in specific ways and collide with the world, as is often the case with user-controlled characters.

For game objects that don't require complex movement or collision detection, such as moving platforms, [AnimatableBody2D](class_animatablebody2d.md) is simpler to configure.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

- [Kinematic character (2D)](../tutorials/physics/kinematic_character_2d.md)

- [Using CharacterBody2D](../tutorials/physics/using_character_body_2d.md)

- [2D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-2d-demo/)

- [2D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-2d-demo/)

## Properties

| [bool](class_bool.md) | [floor_block_on_wall](class_characterbody2d.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [floor_constant_speed](class_characterbody2d.md) | `false` |
| [float](class_float.md) | [floor_max_angle](class_characterbody2d.md) | `0.7853982` |
| [float](class_float.md) | [floor_snap_length](class_characterbody2d.md) | `1.0` |
| [bool](class_bool.md) | [floor_stop_on_slope](class_characterbody2d.md) | `true` |
| [int](class_int.md) | [max_slides](class_characterbody2d.md) | `4` |
| [MotionMode](class_characterbody2d.md) | [motion_mode](class_characterbody2d.md) | `0` |
| [int](class_int.md) | [platform_floor_layers](class_characterbody2d.md) | `4294967295` |
| [PlatformOnLeave](class_characterbody2d.md) | [platform_on_leave](class_characterbody2d.md) | `0` |
| [int](class_int.md) | [platform_wall_layers](class_characterbody2d.md) | `0` |
| [float](class_float.md) | [safe_margin](class_characterbody2d.md) | `0.08` |
| [bool](class_bool.md) | [slide_on_ceiling](class_characterbody2d.md) | `true` |
| [Vector2](class_vector2.md) | [up_direction](class_characterbody2d.md) | `Vector2(0, -1)` |
| [Vector2](class_vector2.md) | [velocity](class_characterbody2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [wall_min_slide_angle](class_characterbody2d.md) | `0.2617994` |

## Methods

| \|void\| | [apply_floor_snap](class_characterbody2d.md)() |
| --- | --- |
| [float](class_float.md) | [get_floor_angle](class_characterbody2d.md)(up_direction\: [Vector2](class_vector2.md) = Vector2(0, -1)) \|const\| |
| [Vector2](class_vector2.md) | [get_floor_normal](class_characterbody2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_last_motion](class_characterbody2d.md)() \|const\| |
| [KinematicCollision2D](class_kinematiccollision2d.md) | [get_last_slide_collision](class_characterbody2d.md)() |
| [Vector2](class_vector2.md) | [get_platform_velocity](class_characterbody2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_position_delta](class_characterbody2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_real_velocity](class_characterbody2d.md)() \|const\| |
| [KinematicCollision2D](class_kinematiccollision2d.md) | [get_slide_collision](class_characterbody2d.md)(slide_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_slide_collision_count](class_characterbody2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_wall_normal](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_ceiling](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_ceiling_only](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_floor](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_floor_only](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_wall](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [is_on_wall_only](class_characterbody2d.md)() \|const\| |
| [bool](class_bool.md) | [move_and_slide](class_characterbody2d.md)() |

----

## Enumerations

enum **MotionMode**: [🔗](class_characterbody2d.md)

[MotionMode](class_characterbody2d.md) **MOTION_MODE_GROUNDED** = `0`

Apply when notions of walls, ceiling and floor are relevant. In this mode the body motion will react to slopes (acceleration/slowdown). This mode is suitable for sided games like platformers.

[MotionMode](class_characterbody2d.md) **MOTION_MODE_FLOATING** = `1`

Apply when there is no notion of floor or ceiling. All collisions will be reported as `on_wall`. In this mode, when you slide, the speed will always be constant. This mode is suitable for top-down games.

----

enum **PlatformOnLeave**: [🔗](class_characterbody2d.md)

[PlatformOnLeave](class_characterbody2d.md) **PLATFORM_ON_LEAVE_ADD_VELOCITY** = `0`

Add the last platform velocity to the [velocity](class_characterbody2d.md) when you leave a moving platform.

[PlatformOnLeave](class_characterbody2d.md) **PLATFORM_ON_LEAVE_ADD_UPWARD_VELOCITY** = `1`

Add the last platform velocity to the [velocity](class_characterbody2d.md) when you leave a moving platform, but any downward motion is ignored. It's useful to keep full jump height even when the platform is moving down.

[PlatformOnLeave](class_characterbody2d.md) **PLATFORM_ON_LEAVE_DO_NOTHING** = `2`

Do nothing when leaving a platform.

----

## Property Descriptions

[bool](class_bool.md) **floor_block_on_wall** = `true` [🔗](class_characterbody2d.md)

- |void| **set_floor_block_on_wall_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_floor_block_on_wall_enabled**()

If `true`, the body will be able to move on the floor only. This option avoids to be able to walk on walls, it will however allow to slide down along them.

----

[bool](class_bool.md) **floor_constant_speed** = `false` [🔗](class_characterbody2d.md)

- |void| **set_floor_constant_speed_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_floor_constant_speed_enabled**()

If `false` (by default), the body will move faster on downward slopes and slower on upward slopes.

If `true`, the body will always move at the same speed on the ground no matter the slope. Note that you need to use [floor_snap_length](class_characterbody2d.md) to stick along a downward slope at constant speed.

----

[float](class_float.md) **floor_max_angle** = `0.7853982` [🔗](class_characterbody2d.md)

- |void| **set_floor_max_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_floor_max_angle**()

Maximum angle (in radians) where a slope is still considered a floor (or a ceiling), rather than a wall, when calling [move_and_slide()](class_characterbody2d.md). The default value equals 45 degrees.

----

[float](class_float.md) **floor_snap_length** = `1.0` [🔗](class_characterbody2d.md)

- |void| **set_floor_snap_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_floor_snap_length**()

Sets a snapping distance. When set to a value different from `0.0`, the body is kept attached to slopes when calling [move_and_slide()](class_characterbody2d.md). The snapping vector is determined by the given distance along the opposite direction of the [up_direction](class_characterbody2d.md).

As long as the snapping vector is in contact with the ground and the body moves against [up_direction](class_characterbody2d.md), the body will remain attached to the surface. Snapping is not applied if the body moves along [up_direction](class_characterbody2d.md), meaning it contains vertical rising velocity, so it will be able to detach from the ground when jumping or when the body is pushed up by something. If you want to apply a snap without taking into account the velocity, use [apply_floor_snap()](class_characterbody2d.md).

----

[bool](class_bool.md) **floor_stop_on_slope** = `true` [🔗](class_characterbody2d.md)

- |void| **set_floor_stop_on_slope_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_floor_stop_on_slope_enabled**()

If `true`, the body will not slide on slopes when calling [move_and_slide()](class_characterbody2d.md) when the body is standing still.

If `false`, the body will slide on floor's slopes when [velocity](class_characterbody2d.md) applies a downward force.

----

[int](class_int.md) **max_slides** = `4` [🔗](class_characterbody2d.md)

- |void| **set_max_slides**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_slides**()

Maximum number of times the body can change direction before it stops when calling [move_and_slide()](class_characterbody2d.md). Must be greater than zero.

----

[MotionMode](class_characterbody2d.md) **motion_mode** = `0` [🔗](class_characterbody2d.md)

- |void| **set_motion_mode**(value\: [MotionMode](class_characterbody2d.md))
- [MotionMode](class_characterbody2d.md) **get_motion_mode**()

Sets the motion mode which defines the behavior of [move_and_slide()](class_characterbody2d.md).

----

[int](class_int.md) **platform_floor_layers** = `4294967295` [🔗](class_characterbody2d.md)

- |void| **set_platform_floor_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_platform_floor_layers**()

Collision layers that will be included for detecting floor bodies that will act as moving platforms to be followed by the **CharacterBody2D**. By default, all floor bodies are detected and propagate their velocity.

----

[PlatformOnLeave](class_characterbody2d.md) **platform_on_leave** = `0` [🔗](class_characterbody2d.md)

- |void| **set_platform_on_leave**(value\: [PlatformOnLeave](class_characterbody2d.md))
- [PlatformOnLeave](class_characterbody2d.md) **get_platform_on_leave**()

Sets the behavior to apply when you leave a moving platform. By default, to be physically accurate, when you leave the last platform velocity is applied.

----

[int](class_int.md) **platform_wall_layers** = `0` [🔗](class_characterbody2d.md)

- |void| **set_platform_wall_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_platform_wall_layers**()

Collision layers that will be included for detecting wall bodies that will act as moving platforms to be followed by the **CharacterBody2D**. By default, all wall bodies are ignored.

----

[float](class_float.md) **safe_margin** = `0.08` [🔗](class_characterbody2d.md)

- |void| **set_safe_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_safe_margin**()

Extra margin used for collision recovery when calling [move_and_slide()](class_characterbody2d.md).

If the body is at least this close to another body, it will consider them to be colliding and will be pushed away before performing the actual motion.

A higher value means it's more flexible for detecting collision, which helps with consistently detecting walls and floors.

A lower value forces the collision algorithm to use more exact detection, so it can be used in cases that specifically require precision, e.g at very low scale to avoid visible jittering, or for stability with a stack of character bodies.

----

[bool](class_bool.md) **slide_on_ceiling** = `true` [🔗](class_characterbody2d.md)

- |void| **set_slide_on_ceiling_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_slide_on_ceiling_enabled**()

If `true`, during a jump against the ceiling, the body will slide, if `false` it will be stopped and will fall vertically.

----

[Vector2](class_vector2.md) **up_direction** = `Vector2(0, -1)` [🔗](class_characterbody2d.md)

- |void| **set_up_direction**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_up_direction**()

Vector pointing upwards, used to determine what is a wall and what is a floor (or a ceiling) when calling [move_and_slide()](class_characterbody2d.md). Defaults to [Vector2.UP](class_vector2.md). As the vector will be normalized it can't be equal to [Vector2.ZERO](class_vector2.md), if you want all collisions to be reported as walls, consider using [MOTION_MODE_FLOATING](class_characterbody2d.md) as [motion_mode](class_characterbody2d.md).

----

[Vector2](class_vector2.md) **velocity** = `Vector2(0, 0)` [🔗](class_characterbody2d.md)

- |void| **set_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_velocity**()

Current velocity vector in pixels per second, used and modified during calls to [move_and_slide()](class_characterbody2d.md).

**Note:** A common mistake is setting this property to the desired velocity multiplied by `delta`, which produces a motion vector in pixels.

----

[float](class_float.md) **wall_min_slide_angle** = `0.2617994` [🔗](class_characterbody2d.md)

- |void| **set_wall_min_slide_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_wall_min_slide_angle**()

Minimum angle (in radians) where the body is allowed to slide when it encounters a wall. The default value equals 15 degrees. This property only affects movement when [motion_mode](class_characterbody2d.md) is [MOTION_MODE_FLOATING](class_characterbody2d.md).

----

## Method Descriptions

|void| **apply_floor_snap**() [🔗](class_characterbody2d.md)

Allows to manually apply a snap to the floor regardless of the body's velocity. This function does nothing when [is_on_floor()](class_characterbody2d.md) returns `true`.

----

[float](class_float.md) **get_floor_angle**(up_direction\: [Vector2](class_vector2.md) = Vector2(0, -1)) |const| [🔗](class_characterbody2d.md)

Returns the floor's collision angle at the last collision point according to `up_direction`, which is [Vector2.UP](class_vector2.md) by default. This value is always positive and only valid after calling [move_and_slide()](class_characterbody2d.md) and when [is_on_floor()](class_characterbody2d.md) returns `true`.

----

[Vector2](class_vector2.md) **get_floor_normal**() |const| [🔗](class_characterbody2d.md)

Returns the collision normal of the floor at the last collision point. Only valid after calling [move_and_slide()](class_characterbody2d.md) and when [is_on_floor()](class_characterbody2d.md) returns `true`.

**Warning:** The collision normal is not always the same as the surface normal.

----

[Vector2](class_vector2.md) **get_last_motion**() |const| [🔗](class_characterbody2d.md)

Returns the last motion applied to the **CharacterBody2D** during the last call to [move_and_slide()](class_characterbody2d.md). The movement can be split into multiple motions when sliding occurs, and this method return the last one, which is useful to retrieve the current direction of the movement.

----

[KinematicCollision2D](class_kinematiccollision2d.md) **get_last_slide_collision**() [🔗](class_characterbody2d.md)

Returns a [KinematicCollision2D](class_kinematiccollision2d.md) if a collision occurred. The returned value contains information about the latest collision that occurred during the last call to [move_and_slide()](class_characterbody2d.md). Returns `null` if no collision occurred. See also [get_slide_collision()](class_characterbody2d.md).

----

[Vector2](class_vector2.md) **get_platform_velocity**() |const| [🔗](class_characterbody2d.md)

Returns the linear velocity of the platform at the last collision point. Only valid after calling [move_and_slide()](class_characterbody2d.md).

----

[Vector2](class_vector2.md) **get_position_delta**() |const| [🔗](class_characterbody2d.md)

Returns the travel (position delta) that occurred during the last call to [move_and_slide()](class_characterbody2d.md).

----

[Vector2](class_vector2.md) **get_real_velocity**() |const| [🔗](class_characterbody2d.md)

Returns the current real velocity since the last call to [move_and_slide()](class_characterbody2d.md). For example, when you climb a slope, you will move diagonally even though the velocity is horizontal. This method returns the diagonal movement, as opposed to [velocity](class_characterbody2d.md) which returns the requested velocity.

----

[KinematicCollision2D](class_kinematiccollision2d.md) **get_slide_collision**(slide_idx\: [int](class_int.md)) [🔗](class_characterbody2d.md)

Returns a [KinematicCollision2D](class_kinematiccollision2d.md), which contains information about a collision that occurred during the last call to [move_and_slide()](class_characterbody2d.md). Since the body can collide several times in a single call to [move_and_slide()](class_characterbody2d.md), you must specify the index of the collision in the range 0 to ([get_slide_collision_count()](class_characterbody2d.md) - 1). See also [get_last_slide_collision()](class_characterbody2d.md).

**Example:** Iterate through the collisions with a `for` loop:

```gdscript
for i in get_slide_collision_count():
    var collision = get_slide_collision(i)
    print("Collided with: ", collision.get_collider().name)
```

```csharp
for (int i = 0; i < GetSlideCollisionCount(); i++)
{
    KinematicCollision2D collision = GetSlideCollision(i);
    GD.Print("Collided with: ", (collision.GetCollider() as Node).Name);
}
```

----

[int](class_int.md) **get_slide_collision_count**() |const| [🔗](class_characterbody2d.md)

Returns the number of times the body collided and changed direction during the last call to [move_and_slide()](class_characterbody2d.md).

----

[Vector2](class_vector2.md) **get_wall_normal**() |const| [🔗](class_characterbody2d.md)

Returns the collision normal of the wall at the last collision point. Only valid after calling [move_and_slide()](class_characterbody2d.md) and when [is_on_wall()](class_characterbody2d.md) returns `true`.

**Warning:** The collision normal is not always the same as the surface normal.

----

[bool](class_bool.md) **is_on_ceiling**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided with the ceiling on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "ceiling" or not.

----

[bool](class_bool.md) **is_on_ceiling_only**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided only with the ceiling on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "ceiling" or not.

----

[bool](class_bool.md) **is_on_floor**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided with the floor on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "floor" or not.

----

[bool](class_bool.md) **is_on_floor_only**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided only with the floor on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "floor" or not.

----

[bool](class_bool.md) **is_on_wall**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided with a wall on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "wall" or not.

----

[bool](class_bool.md) **is_on_wall_only**() |const| [🔗](class_characterbody2d.md)

Returns `true` if the body collided only with a wall on the last call of [move_and_slide()](class_characterbody2d.md). Otherwise, returns `false`. The [up_direction](class_characterbody2d.md) and [floor_max_angle](class_characterbody2d.md) are used to determine whether a surface is "wall" or not.

----

[bool](class_bool.md) **move_and_slide**() [🔗](class_characterbody2d.md)

Moves the body based on [velocity](class_characterbody2d.md). If the body collides with another, it will slide along the other body (by default only on floor) rather than stop immediately. If the other body is a **CharacterBody2D** or [RigidBody2D](class_rigidbody2d.md), it will also be affected by the motion of the other body. You can use this to make moving and rotating platforms, or to make nodes push other nodes.

This method should be used in [Node._physics_process()](class_node.md) (or in a method called by [Node._physics_process()](class_node.md)), as it uses the physics step's `delta` value automatically in calculations. Otherwise, the simulation will run at an incorrect speed.

Modifies [velocity](class_characterbody2d.md) if a slide collision occurred. To get the latest collision call [get_last_slide_collision()](class_characterbody2d.md), for detailed information about collisions that occurred, use [get_slide_collision()](class_characterbody2d.md).

When the body touches a moving platform, the platform's velocity is automatically added to the body motion. If a collision occurs due to the platform's motion, it will always be first in the slide collisions.

The general behavior and available properties change according to the [motion_mode](class_characterbody2d.md).

Returns `true` if the body collided, otherwise, returns `false`.
