---
title: "GLTFDocument"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfdocument.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfdocument.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfdocument.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 856b53e4b0f194c7893f813c2a7b165e8e5950c52b2e31e2caade842977f8cde
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFDocument

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [FBXDocument](class_fbxdocument.md)

Class for importing and exporting glTF files in and out of Godot.

## Description

GLTFDocument supports reading data from a glTF file, buffer, or Godot scene. This data can then be written to the filesystem, buffer, or used to create a Godot scene.

All of the data in a glTF scene is stored in the [GLTFState](class_gltfstate.md) class. GLTFDocument processes state objects, but does not contain any scene data itself. GLTFDocument has member variables to store export configuration settings such as the image format, but is otherwise stateless. Multiple scenes can be processed with the same settings using the same GLTFDocument object and different [GLTFState](class_gltfstate.md) objects.

GLTFDocument can be extended with arbitrary functionality by extending the [GLTFDocumentExtension](class_gltfdocumentextension.md) class and registering it with GLTFDocument via [register_gltf_document_extension()](class_gltfdocument.md). This allows for custom data to be imported and exported.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [glTF 'What the duck?' guide](https://www.khronos.org/files/gltf20-reference-guide.pdf)

- [Khronos glTF specification](https://registry.khronos.org/glTF/)

## Properties

| [String](class_string.md) | [fallback_image_format](class_gltfdocument.md) | `"None"` |
| --- | --- | --- |
| [float](class_float.md) | [fallback_image_quality](class_gltfdocument.md) | `0.25` |
| [String](class_string.md) | [image_format](class_gltfdocument.md) | `"PNG"` |
| [float](class_float.md) | [lossy_quality](class_gltfdocument.md) | `0.75` |
| [RootNodeMode](class_gltfdocument.md) | [root_node_mode](class_gltfdocument.md) | `0` |
| [TextureMapMode](class_gltfdocument.md) | [texture_map_mode](class_gltfdocument.md) | `1` |
| [VisibilityMode](class_gltfdocument.md) | [visibility_mode](class_gltfdocument.md) | `0` |

## Methods

| [Error](class_@globalscope.md) | [append_from_buffer](class_gltfdocument.md)(bytes\: [PackedByteArray](class_packedbytearray.md), base_path\: [String](class_string.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0) |
| --- | --- |
| [Error](class_@globalscope.md) | [append_from_file](class_gltfdocument.md)(path\: [String](class_string.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0, base_path\: [String](class_string.md) = "") |
| [Error](class_@globalscope.md) | [append_from_scene](class_gltfdocument.md)(node\: [Node](class_node.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0) |
| [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) | [export_object_model_property](class_gltfdocument.md)(state\: [GLTFState](class_gltfstate.md), node_path\: [NodePath](class_nodepath.md), godot_node\: [Node](class_node.md), gltf_node_index\: [int](class_int.md)) \|static\| |
| [PackedByteArray](class_packedbytearray.md) | [generate_buffer](class_gltfdocument.md)(state\: [GLTFState](class_gltfstate.md)) |
| [Node](class_node.md) | [generate_scene](class_gltfdocument.md)(state\: [GLTFState](class_gltfstate.md), bake_fps\: [float](class_float.md) = 30, trimming\: [bool](class_bool.md) = false, remove_immutable_tracks\: [bool](class_bool.md) = true) |
| [PackedStringArray](class_packedstringarray.md) | [get_supported_gltf_extensions](class_gltfdocument.md)() \|static\| |
| [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) | [import_object_model_property](class_gltfdocument.md)(state\: [GLTFState](class_gltfstate.md), json_pointer\: [String](class_string.md)) \|static\| |
| \|void\| | [register_gltf_document_extension](class_gltfdocument.md)(extension\: [GLTFDocumentExtension](class_gltfdocumentextension.md), first_priority\: [bool](class_bool.md) = false) \|static\| |
| \|void\| | [unregister_gltf_document_extension](class_gltfdocument.md)(extension\: [GLTFDocumentExtension](class_gltfdocumentextension.md)) \|static\| |
| [Error](class_@globalscope.md) | [write_to_filesystem](class_gltfdocument.md)(state\: [GLTFState](class_gltfstate.md), path\: [String](class_string.md)) |

----

## Enumerations

enum **RootNodeMode**: [🔗](class_gltfdocument.md)

[RootNodeMode](class_gltfdocument.md) **ROOT_NODE_MODE_SINGLE_ROOT** = `0`

Treat the Godot scene's root node as the root node of the glTF file, and mark it as the single root node via the `GODOT_single_root` glTF extension. This will be parsed the same as [ROOT_NODE_MODE_KEEP_ROOT](class_gltfdocument.md) if the implementation does not support `GODOT_single_root`.

[RootNodeMode](class_gltfdocument.md) **ROOT_NODE_MODE_KEEP_ROOT** = `1`

Treat the Godot scene's root node as the root node of the glTF file, but do not mark it as anything special. An extra root node will be generated when importing into Godot. This uses only vanilla glTF features. This is equivalent to the behavior in Godot 4.1 and earlier.

[RootNodeMode](class_gltfdocument.md) **ROOT_NODE_MODE_MULTI_ROOT** = `2`

Treat the Godot scene's root node as the name of the glTF scene, and add all of its children as root nodes of the glTF file. This uses only vanilla glTF features. This avoids an extra root node, but only the name of the Godot scene's root node will be preserved, as it will not be saved as a node.

----

enum **TextureMapMode**: [🔗](class_gltfdocument.md)

[TextureMapMode](class_gltfdocument.md) **TEXTURE_MAP_MODE_DO_NOT_REMAP** = `0`

Import the texture maps in the glTF file as they are, without trying to fit them into specific texture slots suitable for Godot's built-in materials. This may be desirable if using the glTF file with custom shaders, but may not display correctly with Godot's built-in materials. This is equivalent to the behavior in Godot 4.6 and earlier.

[TextureMapMode](class_gltfdocument.md) **TEXTURE_MAP_MODE_REMAP_TO_STANDARD_MATERIAL** = `1`

Import the texture maps in the glTF file remapped to the most suitable texture slots based on Godot's [StandardMaterial3D](class_standardmaterial3d.md) class. This is the default behavior.

----

enum **VisibilityMode**: [🔗](class_gltfdocument.md)

[VisibilityMode](class_gltfdocument.md) **VISIBILITY_MODE_INCLUDE_REQUIRED** = `0`

If the scene contains any non-visible nodes, include them, mark them as non-visible with `KHR_node_visibility`, and require that importers respect their non-visibility. Downside: If the importer does not support `KHR_node_visibility`, the file cannot be imported.

[VisibilityMode](class_gltfdocument.md) **VISIBILITY_MODE_INCLUDE_OPTIONAL** = `1`

If the scene contains any non-visible nodes, include them, mark them as non-visible with `KHR_node_visibility`, and do not impose any requirements on importers. Downside: If the importer does not support `KHR_node_visibility`, invisible objects will be visible.

[VisibilityMode](class_gltfdocument.md) **VISIBILITY_MODE_EXCLUDE** = `2`

If the scene contains any non-visible nodes, do not include them in the export. This is the same as the behavior in Godot 4.4 and earlier. Downside: Invisible nodes will not exist in the exported file.

----

flags **ImportFlags**: [🔗](class_gltfdocument.md)

[ImportFlags](class_gltfdocument.md) **IMPORT_FLAG_GENERATE_TANGENT_ARRAYS** = `8`

If `true`, generate vertex tangents using [Mikktspace](http://www.mikktspace.com/) if the input meshes don't have tangent data. When possible, it's recommended to let the 3D modeling software generate tangents on export instead of relying on this option. Tangents are required for correct display of normal and height maps, along with any material/shader features that require tangents.

If you don't need material features that require tangents, disabling this can reduce output file size and speed up importing if the source 3D file doesn't contain tangents.

[ImportFlags](class_gltfdocument.md) **IMPORT_FLAG_USE_NAMED_SKIN_BINDS** = `16`

If checked, use named [Skin](class_skin.md)s for animation. The [MeshInstance3D](class_meshinstance3d.md) node contains 3 properties of relevance here: a skeleton [NodePath](class_nodepath.md) pointing to the [Skeleton3D](class_skeleton3d.md) node (usually `..`), a mesh, and a skin:

- The [Skeleton3D](class_skeleton3d.md) node contains a list of bones with names, their pose and rest, a name, and a parent bone.

- The mesh is all of the raw vertex data needed to display a mesh. In terms of the mesh, it knows how vertices are weight-painted and uses some internal numbering often imported from 3D modeling software.

- The skin contains the information necessary to bind this mesh onto this Skeleton3D. For each of the internal bone IDs chosen by the 3D modeling software, it contains two things. Firstly, a matrix known as the Bind Pose Matrix, Inverse Bind Matrix, or IBM for short. Secondly, the [Skin](class_skin.md) contains each bone's name (if this flag is enabled), or the bone's index within the [Skeleton3D](class_skeleton3d.md) list (if this flag is disabled).

Together, this information is enough to tell Godot how to use the bone poses in the [Skeleton3D](class_skeleton3d.md) node to render the mesh from each [MeshInstance3D](class_meshinstance3d.md). Note that each [MeshInstance3D](class_meshinstance3d.md) may share binds, as is common in models exported from Blender, or each [MeshInstance3D](class_meshinstance3d.md) may use a separate [Skin](class_skin.md) object, as is common in models exported from other tools such as Maya.

[ImportFlags](class_gltfdocument.md) **IMPORT_FLAG_DISCARD_MESHES_AND_MATERIALS** = `32`

Ignore meshes and materials on import. When importing a scene as an [AnimationLibrary](class_animationlibrary.md), this flag is always enabled.

[ImportFlags](class_gltfdocument.md) **IMPORT_FLAG_FORCE_DISABLE_MESH_COMPRESSION** = `64`

If `true`, mesh compression will not be used. Consider enabling if you notice blocky artifacts in your mesh normals or UVs, or if you have meshes that are larger than a few thousand meters in each direction.

----

## Property Descriptions

[String](class_string.md) **fallback_image_format** = `"None"` [🔗](class_gltfdocument.md)

- |void| **set_fallback_image_format**(value\: [String](class_string.md))
- [String](class_string.md) **get_fallback_image_format**()

The user-friendly name of the fallback image format. This is used when exporting the glTF file, including writing to a file and writing to a byte array.

This property may only be one of "None", "PNG", or "JPEG", and is only used when the [image_format](class_gltfdocument.md) is not one of "None", "PNG", or "JPEG". If having multiple extension image formats is desired, that can be done using a [GLTFDocumentExtension](class_gltfdocumentextension.md) class - this property only covers the use case of providing a base glTF fallback image when using a custom image format.

----

[float](class_float.md) **fallback_image_quality** = `0.25` [🔗](class_gltfdocument.md)

- |void| **set_fallback_image_quality**(value\: [float](class_float.md))
- [float](class_float.md) **get_fallback_image_quality**()

The quality of the fallback image, if any. For PNG files, this downscales the image on both dimensions by this factor. For JPEG files, this is the lossy quality of the image. A low value is recommended, since including multiple high quality images in a glTF file defeats the file size gains of using a more efficient image format.

----

[String](class_string.md) **image_format** = `"PNG"` [🔗](class_gltfdocument.md)

- |void| **set_image_format**(value\: [String](class_string.md))
- [String](class_string.md) **get_image_format**()

The user-friendly name of the export image format. This is used when exporting the glTF file, including writing to a file and writing to a byte array.

By default, Godot allows the following options: "None", "PNG", "JPEG", "Lossless WebP", and "Lossy WebP". Support for more image formats can be added in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes. A single extension class can provide multiple options for the specific format to use, or even an option that uses multiple formats at once.

----

[float](class_float.md) **lossy_quality** = `0.75` [🔗](class_gltfdocument.md)

- |void| **set_lossy_quality**(value\: [float](class_float.md))
- [float](class_float.md) **get_lossy_quality**()

If [image_format](class_gltfdocument.md) is a lossy image format, this determines the lossy quality of the image. On a range of `0.0` to `1.0`, where `0.0` is the lowest quality and `1.0` is the highest quality. A lossy quality of `1.0` is not the same as lossless.

----

[RootNodeMode](class_gltfdocument.md) **root_node_mode** = `0` [🔗](class_gltfdocument.md)

- |void| **set_root_node_mode**(value\: [RootNodeMode](class_gltfdocument.md))
- [RootNodeMode](class_gltfdocument.md) **get_root_node_mode**()

How to process the root node during export. The default and recommended value is [ROOT_NODE_MODE_SINGLE_ROOT](class_gltfdocument.md).

**Note:** Regardless of how the glTF file is exported, when importing, the root node type and name can be overridden in the scene import settings tab.

----

[TextureMapMode](class_gltfdocument.md) **texture_map_mode** = `1` [🔗](class_gltfdocument.md)

- |void| **set_texture_map_mode**(value\: [TextureMapMode](class_gltfdocument.md))
- [TextureMapMode](class_gltfdocument.md) **get_texture_map_mode**()

How to handle texture maps during import. The default and recommended value is [TEXTURE_MAP_MODE_REMAP_TO_STANDARD_MATERIAL](class_gltfdocument.md), which automatically remaps from glTF's flexible texture map system to the more specific texture map slots in Godot's [StandardMaterial3D](class_standardmaterial3d.md) class. Alternatively, [TEXTURE_MAP_MODE_DO_NOT_REMAP](class_gltfdocument.md) can be used to preserve the original texture maps from the glTF file, which may be desirable if using the glTF file with custom shaders, but may not display correctly with Godot's built-in materials.

----

[VisibilityMode](class_gltfdocument.md) **visibility_mode** = `0` [🔗](class_gltfdocument.md)

- |void| **set_visibility_mode**(value\: [VisibilityMode](class_gltfdocument.md))
- [VisibilityMode](class_gltfdocument.md) **get_visibility_mode**()

How to deal with node visibility during export. This setting does nothing if all nodes are visible. The default and recommended value is [VISIBILITY_MODE_INCLUDE_REQUIRED](class_gltfdocument.md), which uses the `KHR_node_visibility` extension.

----

## Method Descriptions

[Error](class_@globalscope.md) **append_from_buffer**(bytes\: [PackedByteArray](class_packedbytearray.md), base_path\: [String](class_string.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0) [🔗](class_gltfdocument.md)

Takes a [PackedByteArray](class_packedbytearray.md) defining a glTF and imports the data to the given [GLTFState](class_gltfstate.md) object through the `state` parameter.

**Note:** The `base_path` tells [append_from_buffer()](class_gltfdocument.md) where to find dependencies and can be empty.

----

[Error](class_@globalscope.md) **append_from_file**(path\: [String](class_string.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0, base_path\: [String](class_string.md) = "") [🔗](class_gltfdocument.md)

Takes a path to a glTF file and imports the data at that file path to the given [GLTFState](class_gltfstate.md) object through the `state` parameter.

**Note:** The `base_path` tells [append_from_file()](class_gltfdocument.md) where to find dependencies and can be empty.

----

[Error](class_@globalscope.md) **append_from_scene**(node\: [Node](class_node.md), state\: [GLTFState](class_gltfstate.md), flags\: [int](class_int.md) = 0) [🔗](class_gltfdocument.md)

Takes a Godot Engine scene node and exports it and its descendants to the given [GLTFState](class_gltfstate.md) object through the `state` parameter.

----

[GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) **export_object_model_property**(state\: [GLTFState](class_gltfstate.md), node_path\: [NodePath](class_nodepath.md), godot_node\: [Node](class_node.md), gltf_node_index\: [int](class_int.md)) |static| [🔗](class_gltfdocument.md)

Determines a mapping between the given Godot `node_path` and the corresponding glTF Object Model JSON pointer(s) in the generated glTF file. The details of this mapping are returned in a [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) object. Additional mappings can be supplied via the [GLTFDocumentExtension._import_object_model_property()](class_gltfdocumentextension.md) callback method.

----

[PackedByteArray](class_packedbytearray.md) **generate_buffer**(state\: [GLTFState](class_gltfstate.md)) [🔗](class_gltfdocument.md)

Takes a [GLTFState](class_gltfstate.md) object through the `state` parameter and returns a glTF [PackedByteArray](class_packedbytearray.md).

----

[Node](class_node.md) **generate_scene**(state\: [GLTFState](class_gltfstate.md), bake_fps\: [float](class_float.md) = 30, trimming\: [bool](class_bool.md) = false, remove_immutable_tracks\: [bool](class_bool.md) = true) [🔗](class_gltfdocument.md)

Takes a [GLTFState](class_gltfstate.md) object through the `state` parameter and returns a Godot Engine scene node.

The `bake_fps` parameter overrides the bake_fps in `state`.

----

[PackedStringArray](class_packedstringarray.md) **get_supported_gltf_extensions**() |static| [🔗](class_gltfdocument.md)

Returns a list of all support glTF extensions, including extensions supported directly by the engine, and extensions supported by user plugins registering [GLTFDocumentExtension](class_gltfdocumentextension.md) classes.

**Note:** If this method is run before a GLTFDocumentExtension is registered, its extensions won't be included in the list. Be sure to only run this method after all extensions are registered. If you run this when the engine starts, consider waiting a frame before calling this method to ensure all extensions are registered.

----

[GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) **import_object_model_property**(state\: [GLTFState](class_gltfstate.md), json_pointer\: [String](class_string.md)) |static| [🔗](class_gltfdocument.md)

Determines a mapping between the given glTF Object Model `json_pointer` and the corresponding Godot node path(s) in the generated Godot scene. The details of this mapping are returned in a [GLTFObjectModelProperty](class_gltfobjectmodelproperty.md) object. Additional mappings can be supplied via the [GLTFDocumentExtension._export_object_model_property()](class_gltfdocumentextension.md) callback method.

----

|void| **register_gltf_document_extension**(extension\: [GLTFDocumentExtension](class_gltfdocumentextension.md), first_priority\: [bool](class_bool.md) = false) |static| [🔗](class_gltfdocument.md)

Registers the given [GLTFDocumentExtension](class_gltfdocumentextension.md) instance with GLTFDocument. If `first_priority` is `true`, this extension will be run first. Otherwise, it will be run last.

**Note:** Like GLTFDocument itself, all GLTFDocumentExtension classes must be stateless in order to function properly. If you need to store data, use the `set_additional_data` and `get_additional_data` methods in [GLTFState](class_gltfstate.md) or [GLTFNode](class_gltfnode.md).

----

|void| **unregister_gltf_document_extension**(extension\: [GLTFDocumentExtension](class_gltfdocumentextension.md)) |static| [🔗](class_gltfdocument.md)

Unregisters the given [GLTFDocumentExtension](class_gltfdocumentextension.md) instance.

----

[Error](class_@globalscope.md) **write_to_filesystem**(state\: [GLTFState](class_gltfstate.md), path\: [String](class_string.md)) [🔗](class_gltfdocument.md)

Takes a [GLTFState](class_gltfstate.md) object through the `state` parameter and writes a glTF file to the filesystem.

**Note:** The extension of the glTF file determines if it is a .glb binary file or a .gltf text file.
