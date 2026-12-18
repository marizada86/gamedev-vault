---
title: "VehicleWheel3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vehiclewheel3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vehiclewheel3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vehiclewheel3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bee9749708b1ff7fb580575eec11aa941a4cd91fa41e86d85a0ab04b246dc3d4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VehicleWheel3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D physics body for a [VehicleBody3D](class_vehiclebody3d.md) that simulates the behavior of a wheel.

## Description

A node used as a child of a [VehicleBody3D](class_vehiclebody3d.md) parent to simulate the behavior of one of its wheels. This node also acts as a collider to detect if the wheel is touching a surface.

**Note:** This class has known issues and isn't designed to provide realistic 3D vehicle physics. If you want advanced vehicle physics, you may need to write your own physics integration using another [PhysicsBody3D](class_physicsbody3d.md) class.

## Tutorials

- [3D Truck Town Demo](https://store.godotengine.org/asset/godot-foundation/truck-town-demo/)

## Properties

| [float](class_float.md) | [brake](class_vehiclewheel3d.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [damping_compression](class_vehiclewheel3d.md) | `0.83` |
| [float](class_float.md) | [damping_relaxation](class_vehiclewheel3d.md) | `0.88` |
| [float](class_float.md) | [engine_force](class_vehiclewheel3d.md) | `0.0` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [float](class_float.md) | [steering](class_vehiclewheel3d.md) | `0.0` |
| [float](class_float.md) | [suspension_max_force](class_vehiclewheel3d.md) | `6000.0` |
| [float](class_float.md) | [suspension_stiffness](class_vehiclewheel3d.md) | `5.88` |
| [float](class_float.md) | [suspension_travel](class_vehiclewheel3d.md) | `0.2` |
| [bool](class_bool.md) | [use_as_steering](class_vehiclewheel3d.md) | `false` |
| [bool](class_bool.md) | [use_as_traction](class_vehiclewheel3d.md) | `false` |
| [float](class_float.md) | [wheel_friction_slip](class_vehiclewheel3d.md) | `10.5` |
| [float](class_float.md) | [wheel_radius](class_vehiclewheel3d.md) | `0.5` |
| [float](class_float.md) | [wheel_rest_length](class_vehiclewheel3d.md) | `0.15` |
| [float](class_float.md) | [wheel_roll_influence](class_vehiclewheel3d.md) | `0.1` |

## Methods

| [Node3D](class_node3d.md) | [get_contact_body](class_vehiclewheel3d.md)() \|const\| |
| --- | --- |
| [Vector3](class_vector3.md) | [get_contact_normal](class_vehiclewheel3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_contact_point](class_vehiclewheel3d.md)() \|const\| |
| [float](class_float.md) | [get_rpm](class_vehiclewheel3d.md)() \|const\| |
| [float](class_float.md) | [get_skidinfo](class_vehiclewheel3d.md)() \|const\| |
| [bool](class_bool.md) | [is_in_contact](class_vehiclewheel3d.md)() \|const\| |

----

## Property Descriptions

[float](class_float.md) **brake** = `0.0` [🔗](class_vehiclewheel3d.md)

- |void| **set_brake**(value\: [float](class_float.md))
- [float](class_float.md) **get_brake**()

Slows down the wheel by applying a braking force. The wheel is only slowed down if it is in contact with a surface. The force you need to apply to adequately slow down your vehicle depends on the [RigidBody3D.mass](class_rigidbody3d.md) of the vehicle. For a vehicle with a mass set to 1000, try a value in the 25 - 30 range for hard braking.

----

[float](class_float.md) **damping_compression** = `0.83` [🔗](class_vehiclewheel3d.md)

- |void| **set_damping_compression**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping_compression**()

The damping applied to the suspension spring when being compressed, meaning when the wheel is moving up relative to the vehicle. It is measured in Newton-seconds per millimeter (N⋅s/mm), or megagrams per second (Mg/s). This value should be between 0.0 (no damping) and 1.0, but may be more. A value of 0.0 means the car will keep bouncing as the spring keeps its energy. A good value for this is around 0.3 for a normal car, 0.5 for a race car.

----

[float](class_float.md) **damping_relaxation** = `0.88` [🔗](class_vehiclewheel3d.md)

- |void| **set_damping_relaxation**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping_relaxation**()

The damping applied to the suspension spring when rebounding or extending, meaning when the wheel is moving down relative to the vehicle. It is measured in Newton-seconds per millimeter (N⋅s/mm), or megagrams per second (Mg/s). This value should be between 0.0 (no damping) and 1.0, but may be more. This value should always be slightly higher than the [damping_compression](class_vehiclewheel3d.md) property. For a [damping_compression](class_vehiclewheel3d.md) value of 0.3, try a relaxation value of 0.5.

----

[float](class_float.md) **engine_force** = `0.0` [🔗](class_vehiclewheel3d.md)

- |void| **set_engine_force**(value\: [float](class_float.md))
- [float](class_float.md) **get_engine_force**()

Accelerates the wheel by applying an engine force. The wheel is only sped up if it is in contact with a surface. The [RigidBody3D.mass](class_rigidbody3d.md) of the vehicle has an effect on the acceleration of the vehicle. For a vehicle with a mass set to 1000, try a value in the 25 - 50 range for acceleration.

**Note:** The simulation does not take the effect of gears into account, you will need to add logic for this if you wish to simulate gears.

A negative value will result in the wheel reversing.

----

[float](class_float.md) **steering** = `0.0` [🔗](class_vehiclewheel3d.md)

- |void| **set_steering**(value\: [float](class_float.md))
- [float](class_float.md) **get_steering**()

The steering angle for the wheel, in radians. Setting this to a non-zero value will result in the vehicle turning when it's moving.

----

[float](class_float.md) **suspension_max_force** = `6000.0` [🔗](class_vehiclewheel3d.md)

- |void| **set_suspension_max_force**(value\: [float](class_float.md))
- [float](class_float.md) **get_suspension_max_force**()

The maximum force the spring can resist. This value should be higher than a quarter of the [RigidBody3D.mass](class_rigidbody3d.md) of the [VehicleBody3D](class_vehiclebody3d.md) or the spring will not carry the weight of the vehicle. Good results are often obtained by a value that is about 3× to 4× this number.

----

[float](class_float.md) **suspension_stiffness** = `5.88` [🔗](class_vehiclewheel3d.md)

- |void| **set_suspension_stiffness**(value\: [float](class_float.md))
- [float](class_float.md) **get_suspension_stiffness**()

The stiffness of the suspension, measured in Newtons per millimeter (N/mm), or megagrams per second squared (Mg/s²). Use a value lower than 50 for an off-road car, a value between 50 and 100 for a race car and try something around 200 for something like a Formula 1 car.

----

[float](class_float.md) **suspension_travel** = `0.2` [🔗](class_vehiclewheel3d.md)

- |void| **set_suspension_travel**(value\: [float](class_float.md))
- [float](class_float.md) **get_suspension_travel**()

This is the distance the suspension can travel. As Godot units are equivalent to meters, keep this setting relatively low. Try a value between 0.1 and 0.3 depending on the type of car.

----

[bool](class_bool.md) **use_as_steering** = `false` [🔗](class_vehiclewheel3d.md)

- |void| **set_use_as_steering**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_used_as_steering**()

If `true`, this wheel will be turned when the car steers. This value is used in conjunction with [VehicleBody3D.steering](class_vehiclebody3d.md) and ignored if you are using the per-wheel [steering](class_vehiclewheel3d.md) value instead.

----

[bool](class_bool.md) **use_as_traction** = `false` [🔗](class_vehiclewheel3d.md)

- |void| **set_use_as_traction**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_used_as_traction**()

If `true`, this wheel transfers engine force to the ground to propel the vehicle forward. This value is used in conjunction with [VehicleBody3D.engine_force](class_vehiclebody3d.md) and ignored if you are using the per-wheel [engine_force](class_vehiclewheel3d.md) value instead.

----

[float](class_float.md) **wheel_friction_slip** = `10.5` [🔗](class_vehiclewheel3d.md)

- |void| **set_friction_slip**(value\: [float](class_float.md))
- [float](class_float.md) **get_friction_slip**()

This determines how much grip this wheel has. It is combined with the friction setting of the surface the wheel is in contact with. 0.0 means no grip, 1.0 is normal grip. For a drift car setup, try setting the grip of the rear wheels slightly lower than the front wheels, or use a lower value to simulate tire wear.

It's best to set this to 1.0 when starting out.

----

[float](class_float.md) **wheel_radius** = `0.5` [🔗](class_vehiclewheel3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the wheel in meters.

----

[float](class_float.md) **wheel_rest_length** = `0.15` [🔗](class_vehiclewheel3d.md)

- |void| **set_suspension_rest_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_suspension_rest_length**()

This is the distance in meters the wheel is lowered from its origin point. Don't set this to 0.0 and move the wheel into position, instead move the origin point of your wheel (the gizmo in Godot) to the position the wheel will take when bottoming out, then use the rest length to move the wheel down to the position it should be in when the car is in rest.

----

[float](class_float.md) **wheel_roll_influence** = `0.1` [🔗](class_vehiclewheel3d.md)

- |void| **set_roll_influence**(value\: [float](class_float.md))
- [float](class_float.md) **get_roll_influence**()

This value affects the roll of your vehicle. If set to 1.0 for all wheels, your vehicle will resist body roll, while a value of 0.0 will be prone to rolling over.

----

## Method Descriptions

[Node3D](class_node3d.md) **get_contact_body**() |const| [🔗](class_vehiclewheel3d.md)

Returns the contacting body node if valid in the tree, as [Node3D](class_node3d.md). At the moment, [GridMap](class_gridmap.md) is not supported so the node will be always of type [PhysicsBody3D](class_physicsbody3d.md).

Returns `null` if the wheel is not in contact with a surface, or the contact body is not a [PhysicsBody3D](class_physicsbody3d.md).

----

[Vector3](class_vector3.md) **get_contact_normal**() |const| [🔗](class_vehiclewheel3d.md)

Returns the normal of the suspension's collision in world space if the wheel is in contact. If the wheel isn't in contact with anything, returns a vector pointing directly along the suspension axis toward the vehicle in world space.

----

[Vector3](class_vector3.md) **get_contact_point**() |const| [🔗](class_vehiclewheel3d.md)

Returns the point of the suspension's collision in world space if the wheel is in contact. If the wheel isn't in contact with anything, returns the maximum point of the wheel's ray cast in world space, which is defined by `wheel_rest_length + wheel_radius`.

----

[float](class_float.md) **get_rpm**() |const| [🔗](class_vehiclewheel3d.md)

Returns the rotational speed of the wheel in revolutions per minute.

----

[float](class_float.md) **get_skidinfo**() |const| [🔗](class_vehiclewheel3d.md)

Returns a value between 0.0 and 1.0 that indicates whether this wheel is skidding. 0.0 is skidding (the wheel has lost grip, e.g. icy terrain), 1.0 means not skidding (the wheel has full grip, e.g. dry asphalt road).

----

[bool](class_bool.md) **is_in_contact**() |const| [🔗](class_vehiclewheel3d.md)

Returns `true` if this wheel is in contact with a surface.
