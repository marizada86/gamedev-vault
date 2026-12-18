---
title: "GLTFNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfnode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfnode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfnode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b915a60ccca51ee1bded23ed16eecb5828a53384ab48eb28db7e7c91d337dbf0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFNode

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

glTF node class.

## Description

Represents a glTF node. glTF nodes may have names, transforms, children (other glTF nodes), and more specialized properties (represented by their own classes).

glTF nodes generally exist inside of [GLTFState](class_gltfstate.md) which represents all data of a glTF file. Most of GLTFNode's properties are indices of other data in the glTF file. You can extend a glTF node with additional properties by using [get_additional_data()](class_gltfnode.md) and [set_additional_data()](class_gltfnode.md).

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [glTF scene and node spec](https://github.com/KhronosGroup/glTF-Tutorials/blob/master/gltfTutorial/gltfTutorial_004_ScenesNodes.md)

## Properties

| [int](class_int.md) | [camera](class_gltfnode.md) | `-1` |
| --- | --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [children](class_gltfnode.md) | `PackedInt32Array()` |
| [int](class_int.md) | [height](class_gltfnode.md) | `-1` |
| [int](class_int.md) | [light](class_gltfnode.md) | `-1` |
| [int](class_int.md) | [mesh](class_gltfnode.md) | `-1` |
| [String](class_string.md) | [original_name](class_gltfnode.md) | `""` |
| [int](class_int.md) | [parent](class_gltfnode.md) | `-1` |
| [Vector3](class_vector3.md) | [position](class_gltfnode.md) | `Vector3(0, 0, 0)` |
| [Quaternion](class_quaternion.md) | [rotation](class_gltfnode.md) | `Quaternion(0, 0, 0, 1)` |
| [Vector3](class_vector3.md) | [scale](class_gltfnode.md) | `Vector3(1, 1, 1)` |
| [int](class_int.md) | [skeleton](class_gltfnode.md) | `-1` |
| [int](class_int.md) | [skin](class_gltfnode.md) | `-1` |
| [bool](class_bool.md) | [visible](class_gltfnode.md) | `true` |
| [Transform3D](class_transform3d.md) | [xform](class_gltfnode.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |

## Methods

| \|void\| | [append_child_index](class_gltfnode.md)(child_index\: [int](class_int.md)) |
| --- | --- |
| [Variant](class_variant.md) | [get_additional_data](class_gltfnode.md)(extension_name\: [StringName](class_stringname.md)) |
| [NodePath](class_nodepath.md) | [get_scene_node_path](class_gltfnode.md)(gltf_state\: [GLTFState](class_gltfstate.md), handle_skeletons\: [bool](class_bool.md) = true) |
| \|void\| | [set_additional_data](class_gltfnode.md)(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) |

----

## Property Descriptions

[int](class_int.md) **camera** = `-1` [🔗](class_gltfnode.md)

- |void| **set_camera**(value\: [int](class_int.md))
- [int](class_int.md) **get_camera**()

If this glTF node is a camera, the index of the [GLTFCamera](class_gltfcamera.md) in the [GLTFState](class_gltfstate.md) that describes the camera's properties. If `-1`, this node is not a camera.

----

[PackedInt32Array](class_packedint32array.md) **children** = `PackedInt32Array()` [🔗](class_gltfnode.md)

- |void| **set_children**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_children**()

The indices of the child nodes in the [GLTFState](class_gltfstate.md). If this glTF node has no children, this will be an empty array.

----

[int](class_int.md) **height** = `-1` [🔗](class_gltfnode.md)

- |void| **set_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_height**()

How deep into the node hierarchy this node is. A root node will have a height of 0, its children will have a height of 1, and so on. If -1, the height has not been calculated.

----

[int](class_int.md) **light** = `-1` [🔗](class_gltfnode.md)

- |void| **set_light**(value\: [int](class_int.md))
- [int](class_int.md) **get_light**()

If this glTF node is a light, the index of the [GLTFLight](class_gltflight.md) in the [GLTFState](class_gltfstate.md) that describes the light's properties. If -1, this node is not a light.

----

[int](class_int.md) **mesh** = `-1` [🔗](class_gltfnode.md)

- |void| **set_mesh**(value\: [int](class_int.md))
- [int](class_int.md) **get_mesh**()

If this glTF node is a mesh, the index of the [GLTFMesh](class_gltfmesh.md) in the [GLTFState](class_gltfstate.md) that describes the mesh's properties. If -1, this node is not a mesh.

----

[String](class_string.md) **original_name** = `""` [🔗](class_gltfnode.md)

- |void| **set_original_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_name**()

The original name of the node.

----

[int](class_int.md) **parent** = `-1` [🔗](class_gltfnode.md)

- |void| **set_parent**(value\: [int](class_int.md))
- [int](class_int.md) **get_parent**()

The index of the parent node in the [GLTFState](class_gltfstate.md). If -1, this node is a root node.

----

[Vector3](class_vector3.md) **position** = `Vector3(0, 0, 0)` [🔗](class_gltfnode.md)

- |void| **set_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_position**()

The position of the glTF node relative to its parent.

----

[Quaternion](class_quaternion.md) **rotation** = `Quaternion(0, 0, 0, 1)` [🔗](class_gltfnode.md)

- |void| **set_rotation**(value\: [Quaternion](class_quaternion.md))
- [Quaternion](class_quaternion.md) **get_rotation**()

The rotation of the glTF node relative to its parent.

----

[Vector3](class_vector3.md) **scale** = `Vector3(1, 1, 1)` [🔗](class_gltfnode.md)

- |void| **set_scale**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_scale**()

The scale of the glTF node relative to its parent.

----

[int](class_int.md) **skeleton** = `-1` [🔗](class_gltfnode.md)

- |void| **set_skeleton**(value\: [int](class_int.md))
- [int](class_int.md) **get_skeleton**()

If this glTF node has a skeleton, the index of the [GLTFSkeleton](class_gltfskeleton.md) in the [GLTFState](class_gltfstate.md) that describes the skeleton's properties. If -1, this node does not have a skeleton.

----

[int](class_int.md) **skin** = `-1` [🔗](class_gltfnode.md)

- |void| **set_skin**(value\: [int](class_int.md))
- [int](class_int.md) **get_skin**()

If this glTF node has a skin, the index of the [GLTFSkin](class_gltfskin.md) in the [GLTFState](class_gltfstate.md) that describes the skin's properties. If -1, this node does not have a skin.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_gltfnode.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_visible**()

If `true`, the GLTF node is visible. If `false`, the GLTF node is not visible. This is converted to the [Node3D.visible](class_node3d.md) property in the Godot scene, and is exported to `KHR_node_visibility` when `false`.

----

[Transform3D](class_transform3d.md) **xform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_gltfnode.md)

- |void| **set_xform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_xform**()

The transform of the glTF node relative to its parent. This property is usually unused since the position, rotation, and scale properties are preferred.

----

## Method Descriptions

|void| **append_child_index**(child_index\: [int](class_int.md)) [🔗](class_gltfnode.md)

Appends the given child node index to the [children](class_gltfnode.md) array.

----

[Variant](class_variant.md) **get_additional_data**(extension_name\: [StringName](class_stringname.md)) [🔗](class_gltfnode.md)

Gets additional arbitrary data in this **GLTFNode** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the return value can be anything you set. If nothing was set, the return value is `null`.

----

[NodePath](class_nodepath.md) **get_scene_node_path**(gltf_state\: [GLTFState](class_gltfstate.md), handle_skeletons\: [bool](class_bool.md) = true) [🔗](class_gltfnode.md)

Returns the [NodePath](class_nodepath.md) that this GLTF node will have in the Godot scene tree after being imported. This is useful when importing glTF object model pointers with [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md), for handling extensions such as `KHR_animation_pointer` or `KHR_interactivity`.

If `handle_skeletons` is `true`, paths to skeleton bone glTF nodes will be resolved properly. For example, a path that would be `^"A/B/C/Bone1/Bone2/Bone3"` if `false` will become `^"A/B/C/Skeleton3D:Bone3"`.

----

|void| **set_additional_data**(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) [🔗](class_gltfnode.md)

Sets additional arbitrary data in this **GLTFNode** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The first argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the second argument can be anything you want.
