---
title: "GLTFPhysicsBody"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfphysicsbody.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfphysicsbody.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfphysicsbody.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6bc49dcc2a095346420faa0da5b25c7bea1d29bdae25e0e5cda9397884cb2817
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFPhysicsBody

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF physics body.

## Description

Represents a physics body as an intermediary between the `OMI_physics_body` glTF data and Godot's nodes, and it's abstracted in a way that allows adding support for different glTF physics extensions in the future.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [OMI_physics_body glTF extension](https://github.com/omigroup/gltf-extensions/tree/main/extensions/2.0/OMI_physics_body)

## Properties

| [Vector3](class_vector3.md) | [angular_velocity](class_gltfphysicsbody.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [String](class_string.md) | [body_type](class_gltfphysicsbody.md) | `"rigid"` |
| [Vector3](class_vector3.md) | [center_of_mass](class_gltfphysicsbody.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [inertia_diagonal](class_gltfphysicsbody.md) | `Vector3(0, 0, 0)` |
| [Quaternion](class_quaternion.md) | [inertia_orientation](class_gltfphysicsbody.md) | `Quaternion(0, 0, 0, 1)` |
| [Basis](class_basis.md) | [inertia_tensor](class_gltfphysicsbody.md) | `Basis(0, 0, 0, 0, 0, 0, 0, 0, 0)` |
| [Vector3](class_vector3.md) | [linear_velocity](class_gltfphysicsbody.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [mass](class_gltfphysicsbody.md) | `1.0` |

## Methods

| [GLTFPhysicsBody](class_gltfphysicsbody.md) | [from_dictionary](class_gltfphysicsbody.md)(dictionary\: [Dictionary](class_dictionary.md)) \|static\| |
| --- | --- |
| [GLTFPhysicsBody](class_gltfphysicsbody.md) | [from_node](class_gltfphysicsbody.md)(body_node\: [CollisionObject3D](class_collisionobject3d.md)) \|static\| |
| [Dictionary](class_dictionary.md) | [to_dictionary](class_gltfphysicsbody.md)() \|const\| |
| [CollisionObject3D](class_collisionobject3d.md) | [to_node](class_gltfphysicsbody.md)() \|const\| |

----

## Property Descriptions

[Vector3](class_vector3.md) **angular_velocity** = `Vector3(0, 0, 0)` [🔗](class_gltfphysicsbody.md)

- |void| **set_angular_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_angular_velocity**()

The angular velocity of the physics body, in radians per second. This is only used when the body type is "rigid" or "vehicle".

----

[String](class_string.md) **body_type** = `"rigid"` [🔗](class_gltfphysicsbody.md)

- |void| **set_body_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_body_type**()

The type of the body.

When importing, this controls what type of [CollisionObject3D](class_collisionobject3d.md) node Godot should generate. Valid values are `"static"`, `"animatable"`, `"character"`, `"rigid"`, `"vehicle"`, and `"trigger"`.

When exporting, this will be squashed down to one of `"static"`, `"kinematic"`, or `"dynamic"` motion types, or the `"trigger"` property.

----

[Vector3](class_vector3.md) **center_of_mass** = `Vector3(0, 0, 0)` [🔗](class_gltfphysicsbody.md)

- |void| **set_center_of_mass**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_center_of_mass**()

The center of mass of the body, in meters. This is in local space relative to the body. By default, the center of the mass is the body's origin.

----

[Vector3](class_vector3.md) **inertia_diagonal** = `Vector3(0, 0, 0)` [🔗](class_gltfphysicsbody.md)

- |void| **set_inertia_diagonal**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_inertia_diagonal**()

The inertia strength of the physics body, in kilogram meter squared (kg⋅m²). This represents the inertia around the principle axes, the diagonal of the inertia tensor matrix. This is only used when the body type is "rigid" or "vehicle".

When converted to a Godot [RigidBody3D](class_rigidbody3d.md) node, if this value is zero, then the inertia will be calculated automatically.

----

[Quaternion](class_quaternion.md) **inertia_orientation** = `Quaternion(0, 0, 0, 1)` [🔗](class_gltfphysicsbody.md)

- |void| **set_inertia_orientation**(value\: [Quaternion](class_quaternion.md))
- [Quaternion](class_quaternion.md) **get_inertia_orientation**()

The inertia orientation of the physics body. This defines the rotation of the inertia's principle axes relative to the object's local axes. This is only used when the body type is "rigid" or "vehicle" and [inertia_diagonal](class_gltfphysicsbody.md) is set to a non-zero value.

----

[Basis](class_basis.md) **inertia_tensor** = `Basis(0, 0, 0, 0, 0, 0, 0, 0, 0)` [🔗](class_gltfphysicsbody.md)

- |void| **set_inertia_tensor**(value\: [Basis](class_basis.md))
- [Basis](class_basis.md) **get_inertia_tensor**()

**Deprecated:** This property may be changed or removed in future versions.

The inertia tensor of the physics body, in kilogram meter squared (kg⋅m²). This is only used when the body type is "rigid" or "vehicle".

When converted to a Godot [RigidBody3D](class_rigidbody3d.md) node, if this value is zero, then the inertia will be calculated automatically.

----

[Vector3](class_vector3.md) **linear_velocity** = `Vector3(0, 0, 0)` [🔗](class_gltfphysicsbody.md)

- |void| **set_linear_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_linear_velocity**()

The linear velocity of the physics body, in meters per second. This is only used when the body type is "rigid" or "vehicle".

----

[float](class_float.md) **mass** = `1.0` [🔗](class_gltfphysicsbody.md)

- |void| **set_mass**(value\: [float](class_float.md))
- [float](class_float.md) **get_mass**()

The mass of the physics body, in kilograms. This is only used when the body type is "rigid" or "vehicle".

----

## Method Descriptions

[GLTFPhysicsBody](class_gltfphysicsbody.md) **from_dictionary**(dictionary\: [Dictionary](class_dictionary.md)) |static| [🔗](class_gltfphysicsbody.md)

Creates a new GLTFPhysicsBody instance by parsing the given [Dictionary](class_dictionary.md) in the `OMI_physics_body` glTF extension format.

----

[GLTFPhysicsBody](class_gltfphysicsbody.md) **from_node**(body_node\: [CollisionObject3D](class_collisionobject3d.md)) |static| [🔗](class_gltfphysicsbody.md)

Creates a new GLTFPhysicsBody instance from the given Godot [CollisionObject3D](class_collisionobject3d.md) node.

----

[Dictionary](class_dictionary.md) **to_dictionary**() |const| [🔗](class_gltfphysicsbody.md)

Serializes this GLTFPhysicsBody instance into a [Dictionary](class_dictionary.md). It will be in the format expected by the `OMI_physics_body` glTF extension.

----

[CollisionObject3D](class_collisionobject3d.md) **to_node**() |const| [🔗](class_gltfphysicsbody.md)

Converts this GLTFPhysicsBody instance into a Godot [CollisionObject3D](class_collisionobject3d.md) node.
