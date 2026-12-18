---
title: "GLTFDocumentExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfdocumentextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfdocumentextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfdocumentextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8cbbe2a381f8d19d91767990797e298631e0611310d9e4ccefa957c60ccaa280
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFDocumentExtension

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [GLTFDocumentExtensionConvertImporterMesh](class_gltfdocumentextensionconvertimportermesh.md)

[GLTFDocument](class_gltfdocument.md) extension class.

## Description

Extends the functionality of the [GLTFDocument](class_gltfdocument.md) class by allowing you to run arbitrary code at various stages of glTF import or export.

To use, make a new class extending GLTFDocumentExtension, override any methods you need, make an instance of your class, and register it using [GLTFDocument.register_gltf_document_extension()](class_gltfdocument.md).

**Note:** All GLTFDocumentExtension classes are duplicated when beginning the import or export process. Except for configuration values, these classes must be stateless in order to function properly. If you need to store data, use the `set_additional_data` and `get_additional_data` methods in [GLTFState](class_gltfstate.md) or [GLTFNode](class_gltfnode.md).

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Methods

| \|void\| | [_convert_scene_node](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), scene_node\: [Node](class_node.md)) \|virtual\| |
| --- | --- |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_export_get_property_list](class_gltfdocumentextension.md)(root_node\: [Node](class_node.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_node](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), json\: [Dictionary](class_dictionary.md), node\: [Node](class_node.md)) \|virtual\| |
| [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) | [_export_object_model_property](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), node_path\: [NodePath](class_nodepath.md), godot_node\: [Node](class_node.md), gltf_node_index\: [int](class_int.md), target_object\: [Object](class_object.md), target_depth\: [int](class_int.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_post](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_post_convert](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_preflight](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_preserialize](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md)) \|virtual\| |
| [Node3D](class_node3d.md) | [_generate_scene_node](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), scene_parent\: [Node](class_node.md)) \|virtual\| |
| [String](class_string.md) | [_get_image_file_extension](class_gltfdocumentextension.md)() \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_saveable_image_formats](class_gltfdocumentextension.md)() \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_supported_extensions](class_gltfdocumentextension.md)() \|virtual\| |
| [Error](class_@globalscope.md) | [_import_node](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), json\: [Dictionary](class_dictionary.md), node\: [Node](class_node.md)) \|virtual\| |
| [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) | [_import_object_model_property](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), split_json_pointer\: [PackedStringArray](class_packedstringarray.md), partial_paths\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\]) \|virtual\| |
| [Error](class_@globalscope.md) | [_import_post](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_import_post_parse](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_import_pre_generate](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_import_preflight](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), extensions\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_parse_image_data](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), image_data\: [PackedByteArray](class_packedbytearray.md), mime_type\: [String](class_string.md), ret_image\: [Image](class_image.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_parse_node_extensions](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), extensions\: [Dictionary](class_dictionary.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_parse_texture_json](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), texture_json\: [Dictionary](class_dictionary.md), ret_gltf_texture\: [GLTFTexture](class_gltftexture.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_save_image_at_path](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), image\: [Image](class_image.md), file_path\: [String](class_string.md), image_format\: [String](class_string.md), lossy_quality\: [float](class_float.md)) \|virtual\| |
| [PackedByteArray](class_packedbytearray.md) | [_serialize_image_to_bytes](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), image\: [Image](class_image.md), image_dict\: [Dictionary](class_dictionary.md), image_format\: [String](class_string.md), lossy_quality\: [float](class_float.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_serialize_texture_json](class_gltfdocumentextension.md)(state\: [GLTFState](class_gltfstate.md), texture_json\: [Dictionary](class_dictionary.md), gltf_texture\: [GLTFTexture](class_gltftexture.md), image_format\: [String](class_string.md)) \|virtual\| |

----

## Method Descriptions

|void| **_convert_scene_node**(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), scene_node\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_export_preflight()](class_gltfdocumentextension.md) and before [_export_post_convert()](class_gltfdocumentextension.md).

Runs when converting the data from a Godot scene node. This method can be used to process the Godot scene node data into a format that can be used by [_export_node()](class_gltfdocumentextension.md).

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_export_get_property_list**(root_node\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Runs prior to the export process. This method is run before [_export_preflight()](class_gltfdocumentextension.md) when exporting a scene from the editor, or it may not be run at all in other situations.

Unlike the rest of the export methods, this does not run when calling a [GLTFDocument](class_gltfdocument.md)'s export methods in sequence with everything else, but rather runs before that entire process occurs, allowing configuration to occur beforehand, potentially minutes or hours in advance of [_export_preflight()](class_gltfdocumentextension.md). This allows extensions to decide which properties to show in the editor export settings dialog based on the contents of the scene, hiding any settings that are not relevant for that scene. The `root_node` parameter may be `null`, in which case all properties should be shown.

----

[Error](class_@globalscope.md) **_export_node**(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), json\: [Dictionary](class_dictionary.md), node\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_get_saveable_image_formats()](class_gltfdocumentextension.md) and before [_export_post()](class_gltfdocumentextension.md). If this **GLTFDocumentExtension** is used for exporting images, this runs after [_serialize_texture_json()](class_gltfdocumentextension.md).

This method can be used to modify the final JSON of each node. Data should be primarily stored in `gltf_node` prior to serializing the JSON, but the original Godot [Node](class_node.md) is also provided if available. `node` may be `null` if not available, such as when exporting glTF data not generated from a Godot scene.

----

[GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) **_export_object_model_property**(state\: [GLTFState](class_gltfstate.md), node_path\: [NodePath](class_nodepath.md), godot_node\: [Node](class_node.md), gltf_node_index\: [int](class_int.md), target_object\: [Object](class_object.md), target_depth\: [int](class_int.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. Allows GLTFDocumentExtension classes to provide mappings for properties of nodes in the Godot scene tree, to JSON pointers to glTF properties, as defined by the glTF object model.

Returns a [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) instance that defines how the property should be mapped. If your extension can't handle the property, return `null` or an instance without any JSON pointers (see [GLTFObjectModelProperty.has_json_pointers()](class_gltfobjectmodelproperty.md)). You should use [GLTFObjectModelProperty.set_types()](class_gltfobjectmodelproperty.md) to set the types, and set the JSON pointer(s) using the [GLTFObjectModelProperty.json_pointers](class_gltfobjectmodelproperty.md) property.

The parameters provide context for the property, including the NodePath, the Godot node, the GLTF node index, and the target object. The `target_object` will be equal to `godot_node` if no sub-object can be found, otherwise it will point to a sub-object. For example, if the path is `^"A/B/C/MeshInstance3D:mesh:surface_0/material:emission_intensity"`, it will get the node, then the mesh, and then the material, so `target_object` will be the [Material](class_material.md) resource, and `target_depth` will be 2 because 2 levels were traversed to get to the target.

----

[Error](class_@globalscope.md) **_export_post**(state\: [GLTFState](class_gltfstate.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run last, after all other parts of the export process.

This method can be used to modify the final JSON of the generated glTF file.

----

[Error](class_@globalscope.md) **_export_post_convert**(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_convert_scene_node()](class_gltfdocumentextension.md) and before [_export_preserialize()](class_gltfdocumentextension.md).

This method can be used to modify the converted node data structures before serialization with any additional data from the scene tree.

----

[Error](class_@globalscope.md) **_export_preflight**(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run first, before all other parts of the export process.

The return value is used to determine if this **GLTFDocumentExtension** instance should be used for exporting a given glTF file. If [@GlobalScope.OK](class_@globalscope.md), the export will use this **GLTFDocumentExtension** instance. If not overridden, [@GlobalScope.OK](class_@globalscope.md) is returned.

----

[Error](class_@globalscope.md) **_export_preserialize**(state\: [GLTFState](class_gltfstate.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_export_post_convert()](class_gltfdocumentextension.md) and before [_get_saveable_image_formats()](class_gltfdocumentextension.md).

This method can be used to alter the state before performing serialization. It runs every time when generating a buffer with [GLTFDocument.generate_buffer()](class_gltfdocument.md) or writing to the file system with [GLTFDocument.write_to_filesystem()](class_gltfdocument.md).

----

[Node3D](class_node3d.md) **_generate_scene_node**(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), scene_parent\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_import_pre_generate()](class_gltfdocumentextension.md) and before [_import_node()](class_gltfdocumentextension.md).

Runs when generating a Godot scene node from a GLTFNode. The returned node will be added to the scene tree. Multiple nodes can be generated in this step if they are added as a child of the returned node.

**Note:** The `scene_parent` parameter may be `null` if this is the single root node.

----

[String](class_string.md) **_get_image_file_extension**() |virtual| [🔗](class_gltfdocumentextension.md)

Returns the file extension to use for saving image data into, for example, `".png"`. If defined, when this extension is used to handle images, and the images are saved to a separate file, the image bytes will be copied to a file with this extension. If this is set, there should be a [ResourceImporter](class_resourceimporter.md) class able to import the file. If not defined or empty, Godot will save the image into a PNG file.

----

[PackedStringArray](class_packedstringarray.md) **_get_saveable_image_formats**() |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_convert_scene_node()](class_gltfdocumentextension.md) and before [_export_node()](class_gltfdocumentextension.md).

Returns an array of the image formats that can be saved/exported by this extension. This extension will only be selected as the image exporter if the [GLTFDocument](class_gltfdocument.md)'s [GLTFDocument.image_format](class_gltfdocument.md) is in this array. If this **GLTFDocumentExtension** is selected as the image exporter, one of the [_save_image_at_path()](class_gltfdocumentextension.md) or [_serialize_image_to_bytes()](class_gltfdocumentextension.md) methods will run next, otherwise [_export_node()](class_gltfdocumentextension.md) will run next. If the format name contains `"Lossy"`, the lossy quality slider will be displayed.

----

[PackedStringArray](class_packedstringarray.md) **_get_supported_extensions**() |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_import_preflight()](class_gltfdocumentextension.md) and before [_parse_node_extensions()](class_gltfdocumentextension.md).

Returns an array of the glTF extensions supported by this GLTFDocumentExtension class. This is used to validate if a glTF file with required extensions can be loaded.

----

[Error](class_@globalscope.md) **_import_node**(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), json\: [Dictionary](class_dictionary.md), node\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_generate_scene_node()](class_gltfdocumentextension.md) and before [_import_post()](class_gltfdocumentextension.md).

This method can be used to make modifications to each of the generated Godot scene nodes.

----

[GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) **_import_object_model_property**(state\: [GLTFState](class_gltfstate.md), split_json_pointer\: [PackedStringArray](class_packedstringarray.md), partial_paths\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\]) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. Allows GLTFDocumentExtension classes to provide mappings for JSON pointers to glTF properties, as defined by the glTF object model, to properties of nodes in the Godot scene tree.

Returns a [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) instance that defines how the property should be mapped. If your extension can't handle the property, return `null` or an instance without any NodePaths (see [GLTFObjectModelProperty.has_node_paths()](class_gltfobjectmodelproperty.md)). You should use [GLTFObjectModelProperty.set_types()](class_gltfobjectmodelproperty.md) to set the types, and [GLTFObjectModelProperty.append_path_to_property()](class_gltfobjectmodelproperty.md) function is useful for most simple cases.

In many cases, `partial_paths` will contain the start of a path, allowing the extension to complete the path. For example, for `/nodes/3/extensions/MY_ext/prop`, Godot will pass you a NodePath that leads to node 3, so the GLTFDocumentExtension class only needs to resolve the last `MY_ext/prop` part of the path. In this example, the extension should check `split.size() > 4 and split[0] == "nodes" and split[2] == "extensions" and split[3] == "MY_ext"` at the start of the function to check if this JSON pointer applies to it, then it can use `partial_paths` and handle `split[4]`.

----

[Error](class_@globalscope.md) **_import_post**(state\: [GLTFState](class_gltfstate.md), root\: [Node](class_node.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run last, after all other parts of the import process.

This method can be used to modify the final Godot scene generated by the import process.

----

[Error](class_@globalscope.md) **_import_post_parse**(state\: [GLTFState](class_gltfstate.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_parse_node_extensions()](class_gltfdocumentextension.md) and before [_import_pre_generate()](class_gltfdocumentextension.md).

This method can be used to modify any of the data imported so far after parsing each node, but before generating the scene or any of its nodes.

----

[Error](class_@globalscope.md) **_import_pre_generate**(state\: [GLTFState](class_gltfstate.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_import_post_parse()](class_gltfdocumentextension.md) and before [_generate_scene_node()](class_gltfdocumentextension.md).

This method can be used to modify or read from any of the processed data structures, before generating the nodes and then running the final per-node import step.

----

[Error](class_@globalscope.md) **_import_preflight**(state\: [GLTFState](class_gltfstate.md), extensions\: [PackedStringArray](class_packedstringarray.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run first, before all other parts of the import process.

The return value is used to determine if this **GLTFDocumentExtension** instance should be used for importing a given glTF file. If [@GlobalScope.OK](class_@globalscope.md), the import will use this **GLTFDocumentExtension** instance. If not overridden, [@GlobalScope.OK](class_@globalscope.md) is returned.

----

[Error](class_@globalscope.md) **_parse_image_data**(state\: [GLTFState](class_gltfstate.md), image_data\: [PackedByteArray](class_packedbytearray.md), mime_type\: [String](class_string.md), ret_image\: [Image](class_image.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_parse_node_extensions()](class_gltfdocumentextension.md) and before [_parse_texture_json()](class_gltfdocumentextension.md).

Runs when parsing image data from a glTF file. The data could be sourced from a separate file, a URI, or a buffer, and then is passed as a byte array.

----

[Error](class_@globalscope.md) **_parse_node_extensions**(state\: [GLTFState](class_gltfstate.md), gltf_node\: [GLTFNode](class_gltfnode.md), extensions\: [Dictionary](class_dictionary.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_get_supported_extensions()](class_gltfdocumentextension.md) and before [_import_post_parse()](class_gltfdocumentextension.md).

Runs when parsing the node extensions of a GLTFNode. This method can be used to process the extension JSON data into a format that can be used by [_generate_scene_node()](class_gltfdocumentextension.md). The return value should be a member of the [Error](class_@globalscope.md) enum.

----

[Error](class_@globalscope.md) **_parse_texture_json**(state\: [GLTFState](class_gltfstate.md), texture_json\: [Dictionary](class_dictionary.md), ret_gltf_texture\: [GLTFTexture](class_gltftexture.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the import process. This method is run after [_parse_image_data()](class_gltfdocumentextension.md) and before [_generate_scene_node()](class_gltfdocumentextension.md).

Runs when parsing the texture JSON from the glTF textures array. This can be used to set the source image index to use as the texture.

----

[Error](class_@globalscope.md) **_save_image_at_path**(state\: [GLTFState](class_gltfstate.md), image\: [Image](class_image.md), file_path\: [String](class_string.md), image_format\: [String](class_string.md), lossy_quality\: [float](class_float.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_get_saveable_image_formats()](class_gltfdocumentextension.md) and before [_serialize_texture_json()](class_gltfdocumentextension.md).

This method is run when saving images separately from the glTF file. When images are embedded, [_serialize_image_to_bytes()](class_gltfdocumentextension.md) runs instead. Note that these methods only run when this **GLTFDocumentExtension** is selected as the image exporter.

----

[PackedByteArray](class_packedbytearray.md) **_serialize_image_to_bytes**(state\: [GLTFState](class_gltfstate.md), image\: [Image](class_image.md), image_dict\: [Dictionary](class_dictionary.md), image_format\: [String](class_string.md), lossy_quality\: [float](class_float.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_get_saveable_image_formats()](class_gltfdocumentextension.md) and before [_serialize_texture_json()](class_gltfdocumentextension.md).

This method is run when embedding images in the glTF file. When images are saved separately, [_save_image_at_path()](class_gltfdocumentextension.md) runs instead. Note that these methods only run when this **GLTFDocumentExtension** is selected as the image exporter.

This method must set the image MIME type in the `image_dict` with the `"mimeType"` key. For example, for a PNG image, it would be set to `"image/png"`. The return value must be a [PackedByteArray](class_packedbytearray.md) containing the image data.

----

[Error](class_@globalscope.md) **_serialize_texture_json**(state\: [GLTFState](class_gltfstate.md), texture_json\: [Dictionary](class_dictionary.md), gltf_texture\: [GLTFTexture](class_gltftexture.md), image_format\: [String](class_string.md)) |virtual| [🔗](class_gltfdocumentextension.md)

Part of the export process. This method is run after [_save_image_at_path()](class_gltfdocumentextension.md) or [_serialize_image_to_bytes()](class_gltfdocumentextension.md), and before [_export_node()](class_gltfdocumentextension.md). Note that this method only runs when this **GLTFDocumentExtension** is selected as the image exporter.

This method can be used to set up the extensions for the texture JSON by editing `texture_json`. The extension must also be added as used extension with [GLTFState.add_used_extension()](class_gltfstate.md), be sure to set `required` to `true` if you are not providing a fallback.
