---
title: "GLTFState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 58224074626564369d24c5c4fd65c56ed281ecfab6aefe45fc956faf506c6a2e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFState

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [FBXState](class_fbxstate.md)

Represents all data of a glTF file.

## Description

Contains all nodes and resources of a glTF file. This is used by [GLTFDocument](class_gltfdocument.md) as data storage, which allows [GLTFDocument](class_gltfdocument.md) and all [GLTFDocumentExtension](class_gltfdocumentextension.md) classes to remain stateless.

GLTFState can be populated by [GLTFDocument](class_gltfdocument.md) reading a file or by converting a Godot scene. Then the data can either be used to create a Godot scene or save to a glTF file. The code that converts to/from a Godot scene can be intercepted at arbitrary points by [GLTFDocumentExtension](class_gltfdocumentextension.md) classes. This allows for custom data to be stored in the glTF file or for custom data to be converted to/from Godot nodes.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [glTF asset header schema](https://github.com/KhronosGroup/glTF/blob/main/specification/2.0/schema/asset.schema.json)

## Properties

| [float](class_float.md) | [bake_fps](class_gltfstate.md) | `30.0` |
| --- | --- | --- |
| [String](class_string.md) | [base_path](class_gltfstate.md) | `""` |
| [Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\] | [buffers](class_gltfstate.md) | `[]` |
| [String](class_string.md) | [copyright](class_gltfstate.md) | `""` |
| [bool](class_bool.md) | [create_animations](class_gltfstate.md) | `true` |
| [String](class_string.md) | [filename](class_gltfstate.md) | `""` |
| [PackedByteArray](class_packedbytearray.md) | [glb_data](class_gltfstate.md) | `PackedByteArray()` |
| [HandleBinaryImageMode](class_gltfstate.md) | [handle_binary_image_mode](class_gltfstate.md) | `1` |
| [bool](class_bool.md) | [import_as_skeleton_bones](class_gltfstate.md) | `false` |
| [Dictionary](class_dictionary.md) | [json](class_gltfstate.md) | `{}` |
| [int](class_int.md) | [major_version](class_gltfstate.md) | `0` |
| [int](class_int.md) | [minor_version](class_gltfstate.md) | `0` |
| [PackedInt32Array](class_packedint32array.md) | [root_nodes](class_gltfstate.md) | `PackedInt32Array()` |
| [String](class_string.md) | [scene_name](class_gltfstate.md) | `""` |
| [bool](class_bool.md) | [use_named_skin_binds](class_gltfstate.md) | `false` |

## Methods

| \|void\| | [add_used_extension](class_gltfstate.md)(extension_name\: [String](class_string.md), required\: [bool](class_bool.md)) |
| --- | --- |
| [int](class_int.md) | [append_data_to_buffers](class_gltfstate.md)(data\: [PackedByteArray](class_packedbytearray.md), deduplication\: [bool](class_bool.md)) |
| [int](class_int.md) | [append_gltf_node](class_gltfstate.md)(gltf_node\: [GLTFNode](class_gltfnode.md), godot_scene_node\: [Node](class_node.md), parent_node_index\: [int](class_int.md)) |
| [Array](class_array.md)\[[GLTFAccessor](class_gltfaccessor.md)\] | [get_accessors](class_gltfstate.md)() \|const\| |
| [Variant](class_variant.md) | [get_additional_data](class_gltfstate.md)(extension_name\: [StringName](class_stringname.md)) \|const\| |
| [AnimationPlayer](class_animationplayer.md) | [get_animation_player](class_gltfstate.md)(anim_player_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_animation_players_count](class_gltfstate.md)(anim_player_index\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[GLTFAnimation](class_gltfanimation.md)\] | [get_animations](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFBufferView](class_gltfbufferview.md)\] | [get_buffer_views](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFCamera](class_gltfcamera.md)\] | [get_cameras](class_gltfstate.md)() \|const\| |
| [int](class_int.md) | [get_handle_binary_image](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[Texture2D](class_texture2d.md)\] | [get_images](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFLight](class_gltflight.md)\] | [get_lights](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[Material](class_material.md)\] | [get_materials](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFMesh](class_gltfmesh.md)\] | [get_meshes](class_gltfstate.md)() \|const\| |
| [int](class_int.md) | [get_node_index](class_gltfstate.md)(scene_node\: [Node](class_node.md)) \|const\| |
| [Array](class_array.md)\[[GLTFNode](class_gltfnode.md)\] | [get_nodes](class_gltfstate.md)() \|const\| |
| [Node](class_node.md) | [get_scene_node](class_gltfstate.md)(gltf_node_index\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[GLTFSkeleton](class_gltfskeleton.md)\] | [get_skeletons](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFSkin](class_gltfskin.md)\] | [get_skins](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFTextureSampler](class_gltftexturesampler.md)\] | [get_texture_samplers](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[GLTFTexture](class_gltftexture.md)\] | [get_textures](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[String](class_string.md)\] | [get_unique_animation_names](class_gltfstate.md)() \|const\| |
| [Array](class_array.md)\[[String](class_string.md)\] | [get_unique_names](class_gltfstate.md)() \|const\| |
| \|void\| | [set_accessors](class_gltfstate.md)(accessors\: [Array](class_array.md)\[[GLTFAccessor](class_gltfaccessor.md)\]) |
| \|void\| | [set_additional_data](class_gltfstate.md)(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) |
| \|void\| | [set_animations](class_gltfstate.md)(animations\: [Array](class_array.md)\[[GLTFAnimation](class_gltfanimation.md)\]) |
| \|void\| | [set_buffer_views](class_gltfstate.md)(buffer_views\: [Array](class_array.md)\[[GLTFBufferView](class_gltfbufferview.md)\]) |
| \|void\| | [set_cameras](class_gltfstate.md)(cameras\: [Array](class_array.md)\[[GLTFCamera](class_gltfcamera.md)\]) |
| \|void\| | [set_handle_binary_image](class_gltfstate.md)(method\: [int](class_int.md)) |
| \|void\| | [set_images](class_gltfstate.md)(images\: [Array](class_array.md)\[[Texture2D](class_texture2d.md)\]) |
| \|void\| | [set_lights](class_gltfstate.md)(lights\: [Array](class_array.md)\[[GLTFLight](class_gltflight.md)\]) |
| \|void\| | [set_materials](class_gltfstate.md)(materials\: [Array](class_array.md)\[[Material](class_material.md)\]) |
| \|void\| | [set_meshes](class_gltfstate.md)(meshes\: [Array](class_array.md)\[[GLTFMesh](class_gltfmesh.md)\]) |
| \|void\| | [set_nodes](class_gltfstate.md)(nodes\: [Array](class_array.md)\[[GLTFNode](class_gltfnode.md)\]) |
| \|void\| | [set_skeletons](class_gltfstate.md)(skeletons\: [Array](class_array.md)\[[GLTFSkeleton](class_gltfskeleton.md)\]) |
| \|void\| | [set_skins](class_gltfstate.md)(skins\: [Array](class_array.md)\[[GLTFSkin](class_gltfskin.md)\]) |
| \|void\| | [set_texture_samplers](class_gltfstate.md)(texture_samplers\: [Array](class_array.md)\[[GLTFTextureSampler](class_gltftexturesampler.md)\]) |
| \|void\| | [set_textures](class_gltfstate.md)(textures\: [Array](class_array.md)\[[GLTFTexture](class_gltftexture.md)\]) |
| \|void\| | [set_unique_animation_names](class_gltfstate.md)(unique_animation_names\: [Array](class_array.md)\[[String](class_string.md)\]) |
| \|void\| | [set_unique_names](class_gltfstate.md)(unique_names\: [Array](class_array.md)\[[String](class_string.md)\]) |

----

## Enumerations

enum **HandleBinaryImageMode**: [🔗](class_gltfstate.md)

[HandleBinaryImageMode](class_gltfstate.md) **HANDLE_BINARY_IMAGE_MODE_DISCARD_TEXTURES** = `0`

When importing a glTF file with embedded binary images, discards all images and uses untextured materials in their place. Images stored as separate files in the `res://` folder are not affected by this; those will be used as Godot imported them.

[HandleBinaryImageMode](class_gltfstate.md) **HANDLE_BINARY_IMAGE_MODE_EXTRACT_TEXTURES** = `1`

When importing a glTF file with embedded binary images, extracts them and saves them to their own files. This allows the image to be imported by Godot's image importer, which can then have their import options customized by the user, including optionally compressing the image to VRAM texture formats.

This will save the images' bytes exactly as-is, without recompression. For image formats supplied by glTF extensions, the file will have a filename ending with the file extension supplied by [GLTFDocumentExtension._get_image_file_extension()](class_gltfdocumentextension.md) of the extension class.

**Note:** This option is editor-only. At runtime, this acts the same as [HANDLE_BINARY_IMAGE_MODE_EMBED_AS_UNCOMPRESSED](class_gltfstate.md).

[HandleBinaryImageMode](class_gltfstate.md) **HANDLE_BINARY_IMAGE_MODE_EMBED_AS_BASISU** = `2`

When importing a glTF file with embedded binary images, embeds textures VRAM compressed with Basis Universal into the generated scene. Images stored as separate files in the `res://` folder are not affected by this; those will be used as Godot imported them.

[HandleBinaryImageMode](class_gltfstate.md) **HANDLE_BINARY_IMAGE_MODE_EMBED_AS_UNCOMPRESSED** = `3`

When importing a glTF file with embedded binary images, embeds textures compressed losslessly into the generated scene. Images stored as separate files in the `res://` folder are not affected by this; those will be used as Godot imported them.

----

## Constants

**HANDLE_BINARY_DISCARD_TEXTURES** = `0` [🔗](class_gltfstate.md)

**Deprecated:** Use [HANDLE_BINARY_IMAGE_MODE_DISCARD_TEXTURES](class_gltfstate.md) instead.

Discards all embedded textures and uses untextured materials.

**HANDLE_BINARY_EXTRACT_TEXTURES** = `1` [🔗](class_gltfstate.md)

**Deprecated:** Use [HANDLE_BINARY_IMAGE_MODE_EXTRACT_TEXTURES](class_gltfstate.md) instead.

Extracts embedded textures to be reimported and compressed. Editor only. Acts as uncompressed at runtime.

**HANDLE_BINARY_EMBED_AS_BASISU** = `2` [🔗](class_gltfstate.md)

**Deprecated:** Use [HANDLE_BINARY_IMAGE_MODE_EMBED_AS_BASISU](class_gltfstate.md) instead.

Embeds textures VRAM compressed with Basis Universal into the generated scene.

**HANDLE_BINARY_EMBED_AS_UNCOMPRESSED** = `3` [🔗](class_gltfstate.md)

**Deprecated:** Use [HANDLE_BINARY_IMAGE_MODE_EMBED_AS_UNCOMPRESSED](class_gltfstate.md) instead.

Embeds textures compressed losslessly into the generated scene, matching old behavior.

----

## Property Descriptions

[float](class_float.md) **bake_fps** = `30.0` [🔗](class_gltfstate.md)

- |void| **set_bake_fps**(value\: [float](class_float.md))
- [float](class_float.md) **get_bake_fps**()

The baking fps of the animation for either import or export.

----

[String](class_string.md) **base_path** = `""` [🔗](class_gltfstate.md)

- |void| **set_base_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_base_path**()

The folder path associated with this glTF data. This is used to find other files the glTF file references, like images or binary buffers. This will be set during import when appending from a file, and will be set during export when writing to a file.

----

[Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\] **buffers** = `[]` [🔗](class_gltfstate.md)

- |void| **set_buffers**(value\: [Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\])
- [Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\] **get_buffers**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **copyright** = `""` [🔗](class_gltfstate.md)

- |void| **set_copyright**(value\: [String](class_string.md))
- [String](class_string.md) **get_copyright**()

The copyright string in the asset header of the glTF file. This is set during import if present and export if non-empty. See the glTF asset header documentation for more information.

----

[bool](class_bool.md) **create_animations** = `true` [🔗](class_gltfstate.md)

- |void| **set_create_animations**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_create_animations**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **filename** = `""` [🔗](class_gltfstate.md)

- |void| **set_filename**(value\: [String](class_string.md))
- [String](class_string.md) **get_filename**()

The file name associated with this glTF data. If it ends with `.gltf`, this is text-based glTF, otherwise this is binary GLB. This will be set during import when appending from a file, and will be set during export when writing to a file. If writing to a buffer, this will be an empty string.

----

[PackedByteArray](class_packedbytearray.md) **glb_data** = `PackedByteArray()` [🔗](class_gltfstate.md)

- |void| **set_glb_data**(value\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_glb_data**()

The binary buffer attached to a .glb file.

----

[HandleBinaryImageMode](class_gltfstate.md) **handle_binary_image_mode** = `1` [🔗](class_gltfstate.md)

- |void| **set_handle_binary_image_mode**(value\: [HandleBinaryImageMode](class_gltfstate.md))
- [HandleBinaryImageMode](class_gltfstate.md) **get_handle_binary_image_mode**()

When importing a glTF file with unimported raw binary images embedded inside of binary blob buffers, in data URIs, or separate files not imported by Godot, this controls how the images are handled. Images can be discarded, saved as separate files, or embedded in the scene lossily or losslessly. See [HandleBinaryImageMode](class_gltfstate.md) for options.

This property does nothing for image files in the `res://` folder imported by Godot, as those are handled by Godot's image importer directly, and then the Godot scene generated from the glTF file will use the images as Godot imported them.

----

[bool](class_bool.md) **import_as_skeleton_bones** = `false` [🔗](class_gltfstate.md)

- |void| **set_import_as_skeleton_bones**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_import_as_skeleton_bones**()

If `true`, forces all GLTFNodes in the document to be bones of a single [Skeleton3D](class_skeleton3d.md) Godot node.

----

[Dictionary](class_dictionary.md) **json** = `{}` [🔗](class_gltfstate.md)

- |void| **set_json**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_json**()

The original raw JSON document corresponding to this GLTFState.

----

[int](class_int.md) **major_version** = `0` [🔗](class_gltfstate.md)

- |void| **set_major_version**(value\: [int](class_int.md))
- [int](class_int.md) **get_major_version**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **minor_version** = `0` [🔗](class_gltfstate.md)

- |void| **set_minor_version**(value\: [int](class_int.md))
- [int](class_int.md) **get_minor_version**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **root_nodes** = `PackedInt32Array()` [🔗](class_gltfstate.md)

- |void| **set_root_nodes**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_root_nodes**()

The root nodes of the glTF file. Typically, a glTF file will only have one scene, and therefore one root node. However, a glTF file may have multiple scenes and therefore multiple root nodes, which will be generated as siblings of each other and as children of the root node of the generated Godot scene.

----

[String](class_string.md) **scene_name** = `""` [🔗](class_gltfstate.md)

- |void| **set_scene_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_scene_name**()

The name of the scene. When importing, if not specified, this will be the file name. When exporting, if specified, the scene name will be saved to the glTF file.

----

[bool](class_bool.md) **use_named_skin_binds** = `false` [🔗](class_gltfstate.md)

- |void| **set_use_named_skin_binds**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_named_skin_binds**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

|void| **add_used_extension**(extension_name\: [String](class_string.md), required\: [bool](class_bool.md)) [🔗](class_gltfstate.md)

Appends an extension to the list of extensions used by this glTF file during serialization. If `required` is `true`, the extension will also be added to the list of required extensions. Do not run this in [GLTFDocumentExtension._export_post()](class_gltfdocumentextension.md), as that stage is too late to add extensions. The final list is sorted alphabetically.

----

[int](class_int.md) **append_data_to_buffers**(data\: [PackedByteArray](class_packedbytearray.md), deduplication\: [bool](class_bool.md)) [🔗](class_gltfstate.md)

Appends the given byte array `data` to the buffers and creates a [GLTFBufferView](class_gltfbufferview.md) for it. The index of the destination [GLTFBufferView](class_gltfbufferview.md) is returned. If `deduplication` is `true`, the buffers are first searched for duplicate data, otherwise new bytes are always appended.

----

[int](class_int.md) **append_gltf_node**(gltf_node\: [GLTFNode](class_gltfnode.md), godot_scene_node\: [Node](class_node.md), parent_node_index\: [int](class_int.md)) [🔗](class_gltfstate.md)

Appends the given [GLTFNode](class_gltfnode.md) to the state, and returns its new index. This can be used to export one Godot node as multiple glTF nodes, or inject new glTF nodes at import time. On import, this must be called before [GLTFDocumentExtension._generate_scene_node()](class_gltfdocumentextension.md) finishes for the parent node. On export, this must be called before [GLTFDocumentExtension._export_node()](class_gltfdocumentextension.md) runs for the parent node.

The `godot_scene_node` parameter is the Godot scene node that corresponds to this glTF node. This is highly recommended to be set to a valid node, but may be `null` if there is no corresponding Godot scene node. One Godot scene node may be used for multiple glTF nodes, so if exporting multiple glTF nodes for one Godot scene node, use the same Godot scene node for each.

The `parent_node_index` parameter is the index of the parent [GLTFNode](class_gltfnode.md) in the state. If `-1`, the node will be a root node, otherwise the new node will be added to the parent's list of children. The index will also be written to the [GLTFNode.parent](class_gltfnode.md) property of the new node.

----

[Array](class_array.md)\[[GLTFAccessor](class_gltfaccessor.md)\] **get_accessors**() |const| [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **get_additional_data**(extension_name\: [StringName](class_stringname.md)) |const| [🔗](class_gltfstate.md)

Gets additional arbitrary data in this **GLTFState** instance. This can be used to keep per-file state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the return value can be anything you set. If nothing was set, the return value is `null`.

----

[AnimationPlayer](class_animationplayer.md) **get_animation_player**(anim_player_index\: [int](class_int.md)) |const| [🔗](class_gltfstate.md)

Returns the [AnimationPlayer](class_animationplayer.md) node with the given index. These nodes are only used during the export process when converting Godot [AnimationPlayer](class_animationplayer.md) nodes to glTF animations.

----

[int](class_int.md) **get_animation_players_count**(anim_player_index\: [int](class_int.md)) |const| [🔗](class_gltfstate.md)

Returns the number of [AnimationPlayer](class_animationplayer.md) nodes in this **GLTFState**. These nodes are only used during the export process when converting Godot [AnimationPlayer](class_animationplayer.md) nodes to glTF animations.

----

[Array](class_array.md)\[[GLTFAnimation](class_gltfanimation.md)\] **get_animations**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFAnimation](class_gltfanimation.md)s in the glTF file. When importing, these will be generated as animations in an [AnimationPlayer](class_animationplayer.md) node. When exporting, these will be generated from Godot [AnimationPlayer](class_animationplayer.md) nodes.

----

[Array](class_array.md)\[[GLTFBufferView](class_gltfbufferview.md)\] **get_buffer_views**() |const| [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[GLTFCamera](class_gltfcamera.md)\] **get_cameras**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFCamera](class_gltfcamera.md)s in the glTF file. These are the cameras that the [GLTFNode.camera](class_gltfnode.md) index refers to.

----

[int](class_int.md) **get_handle_binary_image**() |const| [🔗](class_gltfstate.md)

**Deprecated:** Use [handle_binary_image_mode](class_gltfstate.md) instead.

Deprecated untyped alias for [handle_binary_image_mode](class_gltfstate.md). When importing a glTF file with unimported raw binary images embedded inside of binary blob buffers, in data URIs, or separate files not imported by Godot, this controls how the images are handled.

----

[Array](class_array.md)\[[Texture2D](class_texture2d.md)\] **get_images**() |const| [🔗](class_gltfstate.md)

Gets the images of the glTF file as an array of [Texture2D](class_texture2d.md)s. These are the images that the [GLTFTexture.src_image](class_gltftexture.md) index refers to.

----

[Array](class_array.md)\[[GLTFLight](class_gltflight.md)\] **get_lights**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFLight](class_gltflight.md)s in the glTF file. These are the lights that the [GLTFNode.light](class_gltfnode.md) index refers to.

----

[Array](class_array.md)\[[Material](class_material.md)\] **get_materials**() |const| [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[GLTFMesh](class_gltfmesh.md)\] **get_meshes**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFMesh](class_gltfmesh.md)es in the glTF file. These are the meshes that the [GLTFNode.mesh](class_gltfnode.md) index refers to.

----

[int](class_int.md) **get_node_index**(scene_node\: [Node](class_node.md)) |const| [🔗](class_gltfstate.md)

Returns the index of the [GLTFNode](class_gltfnode.md) corresponding to this Godot scene node. This is the inverse of [get_scene_node()](class_gltfstate.md). Useful during the export process.

**Note:** Not every Godot scene node will have a corresponding [GLTFNode](class_gltfnode.md), and not every [GLTFNode](class_gltfnode.md) will have a scene node generated. If there is no [GLTFNode](class_gltfnode.md) index for this scene node, `-1` is returned.

----

[Array](class_array.md)\[[GLTFNode](class_gltfnode.md)\] **get_nodes**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFNode](class_gltfnode.md)s in the glTF file. These are the nodes that [GLTFNode.children](class_gltfnode.md) and [root_nodes](class_gltfstate.md) refer to. This includes nodes that may not be generated in the Godot scene, or nodes that may generate multiple Godot scene nodes.

----

[Node](class_node.md) **get_scene_node**(gltf_node_index\: [int](class_int.md)) |const| [🔗](class_gltfstate.md)

Returns the Godot scene node that corresponds to the same index as the [GLTFNode](class_gltfnode.md) it was generated from. This is the inverse of [get_node_index()](class_gltfstate.md). Useful during the import process.

**Note:** Not every [GLTFNode](class_gltfnode.md) will have a scene node generated, and not every generated scene node will have a corresponding [GLTFNode](class_gltfnode.md). If there is no scene node for this [GLTFNode](class_gltfnode.md) index, `null` is returned.

----

[Array](class_array.md)\[[GLTFSkeleton](class_gltfskeleton.md)\] **get_skeletons**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFSkeleton](class_gltfskeleton.md)s in the glTF file. These are the skeletons that the [GLTFNode.skeleton](class_gltfnode.md) index refers to.

----

[Array](class_array.md)\[[GLTFSkin](class_gltfskin.md)\] **get_skins**() |const| [🔗](class_gltfstate.md)

Returns an array of all [GLTFSkin](class_gltfskin.md)s in the glTF file. These are the skins that the [GLTFNode.skin](class_gltfnode.md) index refers to.

----

[Array](class_array.md)\[[GLTFTextureSampler](class_gltftexturesampler.md)\] **get_texture_samplers**() |const| [🔗](class_gltfstate.md)

Retrieves the array of texture samplers that are used by the textures contained in the glTF.

----

[Array](class_array.md)\[[GLTFTexture](class_gltftexture.md)\] **get_textures**() |const| [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[String](class_string.md)\] **get_unique_animation_names**() |const| [🔗](class_gltfstate.md)

Returns an array of unique animation names. This is only used during the import process.

----

[Array](class_array.md)\[[String](class_string.md)\] **get_unique_names**() |const| [🔗](class_gltfstate.md)

Returns an array of unique node names. This is used in both the import process and export process.

----

|void| **set_accessors**(accessors\: [Array](class_array.md)\[[GLTFAccessor](class_gltfaccessor.md)\]) [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_additional_data**(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) [🔗](class_gltfstate.md)

Sets additional arbitrary data in this **GLTFState** instance. This can be used to keep per-file state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The first argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the second argument can be anything you want.

----

|void| **set_animations**(animations\: [Array](class_array.md)\[[GLTFAnimation](class_gltfanimation.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFAnimation](class_gltfanimation.md)s in the state. When importing, these will be generated as animations in an [AnimationPlayer](class_animationplayer.md) node. When exporting, these will be generated from Godot [AnimationPlayer](class_animationplayer.md) nodes.

----

|void| **set_buffer_views**(buffer_views\: [Array](class_array.md)\[[GLTFBufferView](class_gltfbufferview.md)\]) [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_cameras**(cameras\: [Array](class_array.md)\[[GLTFCamera](class_gltfcamera.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFCamera](class_gltfcamera.md)s in the state. These are the cameras that the [GLTFNode.camera](class_gltfnode.md) index refers to.

----

|void| **set_handle_binary_image**(method\: [int](class_int.md)) [🔗](class_gltfstate.md)

**Deprecated:** Use [handle_binary_image_mode](class_gltfstate.md) instead.

Deprecated untyped alias for [handle_binary_image_mode](class_gltfstate.md). When importing a glTF file with unimported raw binary images embedded inside of binary blob buffers, in data URIs, or separate files not imported by Godot, this controls how the images are handled.

----

|void| **set_images**(images\: [Array](class_array.md)\[[Texture2D](class_texture2d.md)\]) [🔗](class_gltfstate.md)

Sets the images in the state stored as an array of [Texture2D](class_texture2d.md)s. This can be used during export. These are the images that the [GLTFTexture.src_image](class_gltftexture.md) index refers to.

----

|void| **set_lights**(lights\: [Array](class_array.md)\[[GLTFLight](class_gltflight.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFLight](class_gltflight.md)s in the state. These are the lights that the [GLTFNode.light](class_gltfnode.md) index refers to.

----

|void| **set_materials**(materials\: [Array](class_array.md)\[[Material](class_material.md)\]) [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_meshes**(meshes\: [Array](class_array.md)\[[GLTFMesh](class_gltfmesh.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFMesh](class_gltfmesh.md)es in the state. These are the meshes that the [GLTFNode.mesh](class_gltfnode.md) index refers to.

----

|void| **set_nodes**(nodes\: [Array](class_array.md)\[[GLTFNode](class_gltfnode.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFNode](class_gltfnode.md)s in the state. These are the nodes that [GLTFNode.children](class_gltfnode.md) and [root_nodes](class_gltfstate.md) refer to. Some of the nodes set here may not be generated in the Godot scene, or may generate multiple Godot scene nodes.

----

|void| **set_skeletons**(skeletons\: [Array](class_array.md)\[[GLTFSkeleton](class_gltfskeleton.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFSkeleton](class_gltfskeleton.md)s in the state. These are the skeletons that the [GLTFNode.skeleton](class_gltfnode.md) index refers to.

----

|void| **set_skins**(skins\: [Array](class_array.md)\[[GLTFSkin](class_gltfskin.md)\]) [🔗](class_gltfstate.md)

Sets the [GLTFSkin](class_gltfskin.md)s in the state. These are the skins that the [GLTFNode.skin](class_gltfnode.md) index refers to.

----

|void| **set_texture_samplers**(texture_samplers\: [Array](class_array.md)\[[GLTFTextureSampler](class_gltftexturesampler.md)\]) [🔗](class_gltfstate.md)

Sets the array of texture samplers that are used by the textures contained in the glTF.

----

|void| **set_textures**(textures\: [Array](class_array.md)\[[GLTFTexture](class_gltftexture.md)\]) [🔗](class_gltfstate.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_unique_animation_names**(unique_animation_names\: [Array](class_array.md)\[[String](class_string.md)\]) [🔗](class_gltfstate.md)

Sets the unique animation names in the state. This is only used during the import process.

----

|void| **set_unique_names**(unique_names\: [Array](class_array.md)\[[String](class_string.md)\]) [🔗](class_gltfstate.md)

Sets the unique node names in the state. This is used in both the import process and export process.
