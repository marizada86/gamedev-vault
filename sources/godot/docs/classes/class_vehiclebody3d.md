---
title: "VehicleBody3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vehiclebody3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vehiclebody3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vehiclebody3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ecdfd06c3408bff9334a5c4180cd8cd5f3af4d53362790fa98cb11d643b636ee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VehicleBody3D

**Inherits:** [RigidBody3D](class_rigidbody3d.md) **<** [PhysicsBody3D](class_physicsbody3d.md) **<** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D physics body that simulates the behavior of a car.

## Description

This physics body implements all the physics logic needed to simulate a car. It is based on the raycast vehicle system commonly found in physics engines. Aside from a [CollisionShape3D](class_collisionshape3d.md) for the main body of the vehicle, you must also add a [VehicleWheel3D](class_vehiclewheel3d.md) node for each wheel. You should also add a [MeshInstance3D](class_meshinstance3d.md) to this node for the 3D model of the vehicle, but this model should generally not include meshes for the wheels. You can control the vehicle by using the [brake](class_vehiclebody3d.md), [engine_force](class_vehiclebody3d.md), and [steering](class_vehiclebody3d.md) properties. The position or orientation of this node shouldn't be changed directly.

**Note:** The local forward for this node is [Vector3.MODEL_FRONT](class_vector3.md).

**Note:** The origin point of your VehicleBody3D will determine the center of gravity of your vehicle. To make the vehicle more grounded, the origin point is usually kept low, moving the [CollisionShape3D](class_collisionshape3d.md) and [MeshInstance3D](class_meshinstance3d.md) upwards.

**Note:** This class has known issues and isn't designed to provide realistic 3D vehicle physics. If you want advanced vehicle physics, you may have to write your own physics integration using [CharacterBody3D](class_characterbody3d.md) or [RigidBody3D](class_rigidbody3d.md).

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

- [3D Truck Town Demo](https://store.godotengine.org/asset/godot-foundation/truck-town-demo/)

## Properties

| [float](class_float.md) | [brake](class_vehiclebody3d.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [engine_force](class_vehiclebody3d.md) | `0.0` |
| [float](class_float.md) | mass | `40.0` (overrides [RigidBody3D](class_rigidbody3d.md)) |
| [float](class_float.md) | [steering](class_vehiclebody3d.md) | `0.0` |

----

## Property Descriptions

[float](class_float.md) **brake** = `0.0` [🔗](class_vehiclebody3d.md)

- |void| **set_brake**(value\: [float](class_float.md))
- [float](class_float.md) **get_brake**()

Slows down the vehicle by applying a braking force. The vehicle is only slowed down if the wheels are in contact with a surface. The force you need to apply to adequately slow down your vehicle depends on the [RigidBody3D.mass](class_rigidbody3d.md) of the vehicle. For a vehicle with a mass set to 1000, try a value in the 25 - 30 range for hard braking.

----

[float](class_float.md) **engine_force** = `0.0` [🔗](class_vehiclebody3d.md)

- |void| **set_engine_force**(value\: [float](class_float.md))
- [float](class_float.md) **get_engine_force**()

Accelerates the vehicle by applying an engine force. The vehicle is only sped up if the wheels that have [VehicleWheel3D.use_as_traction](class_vehiclewheel3d.md) set to `true` and are in contact with a surface. The [RigidBody3D.mass](class_rigidbody3d.md) of the vehicle has an effect on the acceleration of the vehicle. For a vehicle with a mass set to 1000, try a value in the 25 - 50 range for acceleration.

**Note:** The simulation does not take the effect of gears into account, you will need to add logic for this if you wish to simulate gears.

A negative value will result in the vehicle reversing.

----

[float](class_float.md) **steering** = `0.0` [🔗](class_vehiclebody3d.md)

- |void| **set_steering**(value\: [float](class_float.md))
- [float](class_float.md) **get_steering**()

The steering angle for the vehicle. Setting this to a non-zero value will result in the vehicle turning when it's moving. Wheels that have [VehicleWheel3D.use_as_steering](class_vehiclewheel3d.md) set to `true` will automatically be rotated.

**Note:** This property is edited in the inspector in degrees. In code the property is set in radians.
