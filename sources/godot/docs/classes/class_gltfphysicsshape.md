---
title: "GLTFPhysicsShape"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfphysicsshape.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfphysicsshape.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfphysicsshape.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03a47bf9a6412d343b6e43995919e187cb875bd666dab7fd03b380fa9a71d65a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFPhysicsShape

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF physics shape.

## Description

Represents a physics shape as defined by the `OMI_physics_shape` or `OMI_collider` glTF extensions. This class is an intermediary between the glTF data and Godot's nodes, and it's abstracted in a way that allows adding support for different glTF physics extensions in the future.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [OMI_physics_shape glTF extension](https://github.com/omigroup/gltf-extensions/tree/main/extensions/2.0/OMI_physics_shape)

- [OMI_collider glTF extension](https://github.com/omigroup/gltf-extensions/tree/main/extensions/2.0/Archived/OMI_collider)

## Properties

| [float](class_float.md) | [height](class_gltfphysicsshape.md) | `2.0` |
| --- | --- | --- |
| [ImporterMesh](class_importermesh.md) | [importer_mesh](class_gltfphysicsshape.md) |  |
| [bool](class_bool.md) | [is_trigger](class_gltfphysicsshape.md) | `false` |
| [int](class_int.md) | [mesh_index](class_gltfphysicsshape.md) | `-1` |
| [float](class_float.md) | [radius](class_gltfphysicsshape.md) | `0.5` |
| [String](class_string.md) | [shape_type](class_gltfphysicsshape.md) | `""` |
| [Vector3](class_vector3.md) | [size](class_gltfphysicsshape.md) | `Vector3(1, 1, 1)` |

## Methods

| [GLTFPhysicsShape](class_gltfphysicsshape.md) | [from_dictionary](class_gltfphysicsshape.md)(dictionary\: [Dictionary](class_dictionary.md)) \|static\| |
| --- | --- |
| [GLTFPhysicsShape](class_gltfphysicsshape.md) | [from_node](class_gltfphysicsshape.md)(shape_node\: [CollisionShape3D](class_collisionshape3d.md)) \|static\| |
| [GLTFPhysicsShape](class_gltfphysicsshape.md) | [from_resource](class_gltfphysicsshape.md)(shape_resource\: [Shape3D](class_shape3d.md)) \|static\| |
| [Dictionary](class_dictionary.md) | [to_dictionary](class_gltfphysicsshape.md)() \|const\| |
| [CollisionShape3D](class_collisionshape3d.md) | [to_node](class_gltfphysicsshape.md)(cache_shapes\: [bool](class_bool.md) = false) |
| [Shape3D](class_shape3d.md) | [to_resource](class_gltfphysicsshape.md)(cache_shapes\: [bool](class_bool.md) = false) |

----

## Property Descriptions

[float](class_float.md) **height** = `2.0` [🔗](class_gltfphysicsshape.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The height of the shape, in meters. This is only used when the shape type is `"capsule"` or `"cylinder"`. This value should not be negative, and for `"capsule"` it should be at least twice the radius.

----

[ImporterMesh](class_importermesh.md) **importer_mesh** [🔗](class_gltfphysicsshape.md)

- |void| **set_importer_mesh**(value\: [ImporterMesh](class_importermesh.md))
- [ImporterMesh](class_importermesh.md) **get_importer_mesh**()

The [ImporterMesh](class_importermesh.md) resource of the shape. This is only used when the shape type is `"convex"` (convex hull) or `"trimesh"` (concave trimesh).

----

[bool](class_bool.md) **is_trigger** = `false` [🔗](class_gltfphysicsshape.md)

- |void| **set_is_trigger**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_is_trigger**()

If `true`, indicates that this shape is a trigger. For Godot, this means that the shape should be a child of an [Area3D](class_area3d.md) node.

This is the only variable not used in the [to_node()](class_gltfphysicsshape.md) method, it's intended to be used alongside when deciding where to add the generated node as a child.

----

[int](class_int.md) **mesh_index** = `-1` [🔗](class_gltfphysicsshape.md)

- |void| **set_mesh_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_mesh_index**()

The index of the shape's mesh in the glTF file. This is only used when the shape type is `"convex"` (convex hull) or `"trimesh"` (concave trimesh).

----

[float](class_float.md) **radius** = `0.5` [🔗](class_gltfphysicsshape.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the shape, in meters. This is only used when the shape type is `"capsule"`, `"cylinder"`, or `"sphere"`. This value should not be negative.

----

[String](class_string.md) **shape_type** = `""` [🔗](class_gltfphysicsshape.md)

- |void| **set_shape_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_shape_type**()

The type of shape this shape represents. Valid values are `"box"`, `"capsule"`, `"cylinder"`, `"sphere"`, `"convex"`, and `"trimesh"`.

----

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_gltfphysicsshape.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The size of the shape, in meters. This is only used when the shape type is `"box"`, and it represents the `"diameter"` of the box. This value should not be negative.

----

## Method Descriptions

[GLTFPhysicsShape](class_gltfphysicsshape.md) **from_dictionary**(dictionary\: [Dictionary](class_dictionary.md)) |static| [🔗](class_gltfphysicsshape.md)

Creates a new GLTFPhysicsShape instance by parsing the given [Dictionary](class_dictionary.md).

----

[GLTFPhysicsShape](class_gltfphysicsshape.md) **from_node**(shape_node\: [CollisionShape3D](class_collisionshape3d.md)) |static| [🔗](class_gltfphysicsshape.md)

Creates a new GLTFPhysicsShape instance from the given Godot [CollisionShape3D](class_collisionshape3d.md) node.

----

[GLTFPhysicsShape](class_gltfphysicsshape.md) **from_resource**(shape_resource\: [Shape3D](class_shape3d.md)) |static| [🔗](class_gltfphysicsshape.md)

Creates a new GLTFPhysicsShape instance from the given Godot [Shape3D](class_shape3d.md) resource.

----

[Dictionary](class_dictionary.md) **to_dictionary**() |const| [🔗](class_gltfphysicsshape.md)

Serializes this GLTFPhysicsShape instance into a [Dictionary](class_dictionary.md) in the format defined by `OMI_physics_shape`.

----

[CollisionShape3D](class_collisionshape3d.md) **to_node**(cache_shapes\: [bool](class_bool.md) = false) [🔗](class_gltfphysicsshape.md)

Converts this GLTFPhysicsShape instance into a Godot [CollisionShape3D](class_collisionshape3d.md) node.

----

[Shape3D](class_shape3d.md) **to_resource**(cache_shapes\: [bool](class_bool.md) = false) [🔗](class_gltfphysicsshape.md)

Converts this GLTFPhysicsShape instance into a Godot [Shape3D](class_shape3d.md) resource.
