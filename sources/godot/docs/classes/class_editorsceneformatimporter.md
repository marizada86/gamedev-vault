---
title: "EditorSceneFormatImporter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorsceneformatimporter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorsceneformatimporter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorsceneformatimporter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6c69c5d9832184c27f0c3afa338187da3f23757b03f70d0dde8c8ad25a006eeb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSceneFormatImporter

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [EditorSceneFormatImporterBlend](class_editorsceneformatimporterblend.md), [EditorSceneFormatImporterFBX2GLTF](class_editorsceneformatimporterfbx2gltf.md), [EditorSceneFormatImporterGLTF](class_editorsceneformatimportergltf.md), [EditorSceneFormatImporterUFBX](class_editorsceneformatimporterufbx.md)

Imports scenes from third-parties' 3D files.

## Description

**EditorSceneFormatImporter** allows to define an importer script for a third-party 3D format.

To use **EditorSceneFormatImporter**, register it using the [EditorPlugin.add_scene_format_importer_plugin()](class_editorplugin.md) method first.

## Methods

| [PackedStringArray](class_packedstringarray.md) | [_get_extensions](class_editorsceneformatimporter.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| \|void\| | [_get_import_options](class_editorsceneformatimporter.md)(path\: [String](class_string.md)) \|virtual\| |
| [Variant](class_variant.md) | [_get_option_visibility](class_editorsceneformatimporter.md)(path\: [String](class_string.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [Object](class_object.md) | [_import_scene](class_editorsceneformatimporter.md)(path\: [String](class_string.md), flags\: [int](class_int.md), options\: [Dictionary](class_dictionary.md)) \|virtual\| \|required\| |
| \|void\| | [add_import_option](class_editorsceneformatimporter.md)(name\: [String](class_string.md), value\: [Variant](class_variant.md)) |
| \|void\| | [add_import_option_advanced](class_editorsceneformatimporter.md)(type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), default_value\: [Variant](class_variant.md), hint\: [PropertyHint](class_@globalscope.md) = 0, hint_string\: [String](class_string.md) = "", usage_flags\: [int](class_int.md) = 6) |

----

## Enumerations

flags **ImportFlags**: [🔗](class_editorsceneformatimporter.md)

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_SCENE** = `1`

Unused flag (this has no effect when enabled).

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_ANIMATION** = `2`

Import animations from the 3D scene. When importing a scene as an [AnimationLibrary](class_animationlibrary.md), this flag is always enabled.

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_FAIL_ON_MISSING_DEPENDENCIES** = `4`

Unused flag (this has no effect when enabled).

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_GENERATE_TANGENT_ARRAYS** = `8`

If `true`, generate vertex tangents using [Mikktspace](http://www.mikktspace.com/) if the input meshes don't have tangent data. When possible, it's recommended to let the 3D modeling software generate tangents on export instead of relying on this option. Tangents are required for correct display of normal and height maps, along with any material/shader features that require tangents.

If you don't need material features that require tangents, disabling this can reduce output file size and speed up importing if the source 3D file doesn't contain tangents.

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_USE_NAMED_SKIN_BINDS** = `16`

If checked, use named [Skin](class_skin.md)s for animation. The [MeshInstance3D](class_meshinstance3d.md) node contains 3 properties of relevance here: a skeleton [NodePath](class_nodepath.md) pointing to the [Skeleton3D](class_skeleton3d.md) node (usually `..`), a mesh, and a skin:

- The [Skeleton3D](class_skeleton3d.md) node contains a list of bones with names, their pose and rest, a name, and a parent bone.

- The mesh is all of the raw vertex data needed to display a mesh. In terms of the mesh, it knows how vertices are weight-painted and uses some internal numbering often imported from 3D modeling software.

- The skin contains the information necessary to bind this mesh onto this Skeleton3D. For each of the internal bone IDs chosen by the 3D modeling software, it contains two things. Firstly, a matrix known as the Bind Pose Matrix, Inverse Bind Matrix, or IBM for short. Secondly, the [Skin](class_skin.md) contains each bone's name (if this flag is enabled), or the bone's index within the [Skeleton3D](class_skeleton3d.md) list (if this flag is disabled).

Together, this information is enough to tell Godot how to use the bone poses in the [Skeleton3D](class_skeleton3d.md) node to render the mesh from each [MeshInstance3D](class_meshinstance3d.md). Note that each [MeshInstance3D](class_meshinstance3d.md) may share binds, as is common in models exported from Blender, or each [MeshInstance3D](class_meshinstance3d.md) may use a separate [Skin](class_skin.md) object, as is common in models exported from other tools such as Maya.

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_DISCARD_MESHES_AND_MATERIALS** = `32`

Ignore meshes and materials on import. When importing a scene as an [AnimationLibrary](class_animationlibrary.md), this flag is always enabled.

[ImportFlags](class_editorsceneformatimporter.md) **IMPORT_FORCE_DISABLE_MESH_COMPRESSION** = `64`

If `true`, mesh compression will not be used. Consider enabling if you notice blocky artifacts in your mesh normals or UVs, or if you have meshes that are larger than a few thousand meters in each direction.

----

## Method Descriptions

[PackedStringArray](class_packedstringarray.md) **_get_extensions**() |virtual| |required| |const| [🔗](class_editorsceneformatimporter.md)

Return supported file extensions for this scene importer.

----

|void| **_get_import_options**(path\: [String](class_string.md)) |virtual| [🔗](class_editorsceneformatimporter.md)

Override to add general import options. These will appear in the main import dock on the editor. Add options via [add_import_option()](class_editorsceneformatimporter.md) and [add_import_option_advanced()](class_editorsceneformatimporter.md).

**Note:** All **EditorSceneFormatImporter** and [EditorScenePostImportPlugin](class_editorscenepostimportplugin.md) instances will add options for all files. It is good practice to check the file extension when `path` is non-empty.

When the user is editing project settings, `path` will be empty. It is recommended to add all options when `path` is empty to allow the user to customize Import Defaults.

----

[Variant](class_variant.md) **_get_option_visibility**(path\: [String](class_string.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorsceneformatimporter.md)

Should return `true` to show the given option, `false` to hide the given option, or `null` to ignore.

----

[Object](class_object.md) **_import_scene**(path\: [String](class_string.md), flags\: [int](class_int.md), options\: [Dictionary](class_dictionary.md)) |virtual| |required| [🔗](class_editorsceneformatimporter.md)

Perform the bulk of the scene import logic here, for example using [GLTFDocument](class_gltfdocument.md) or [FBXDocument](class_fbxdocument.md).

----

|void| **add_import_option**(name\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_editorsceneformatimporter.md)

Add a specific import option (name and default value only). This function can only be called from [_get_import_options()](class_editorsceneformatimporter.md).

----

|void| **add_import_option_advanced**(type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), default_value\: [Variant](class_variant.md), hint\: [PropertyHint](class_@globalscope.md) = 0, hint_string\: [String](class_string.md) = "", usage_flags\: [int](class_int.md) = 6) [🔗](class_editorsceneformatimporter.md)

Add a specific import option. This function can only be called from [_get_import_options()](class_editorsceneformatimporter.md).
