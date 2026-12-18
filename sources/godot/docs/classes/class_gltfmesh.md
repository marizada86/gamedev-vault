---
title: "GLTFMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8a326e15ff63eb8e89f2423c152919b3e03e76ec384e1950567e430689d950e3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFMesh

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

GLTFMesh represents a glTF mesh.

## Description

GLTFMesh handles 3D mesh data imported from glTF files. It includes properties for blend channels, blend weights, instance materials, and the mesh itself.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [PackedFloat32Array](class_packedfloat32array.md) | [blend_weights](class_gltfmesh.md) | `PackedFloat32Array()` |
| --- | --- | --- |
| [Array](class_array.md)\[[Material](class_material.md)\] | [instance_materials](class_gltfmesh.md) | `[]` |
| [ImporterMesh](class_importermesh.md) | [mesh](class_gltfmesh.md) |  |
| [String](class_string.md) | [original_name](class_gltfmesh.md) | `""` |

## Methods

| [Variant](class_variant.md) | [get_additional_data](class_gltfmesh.md)(extension_name\: [StringName](class_stringname.md)) |
| --- | --- |
| \|void\| | [set_additional_data](class_gltfmesh.md)(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) |

----

## Property Descriptions

[PackedFloat32Array](class_packedfloat32array.md) **blend_weights** = `PackedFloat32Array()` [🔗](class_gltfmesh.md)

- |void| **set_blend_weights**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_blend_weights**()

An array of floats representing the blend weights of the mesh.

----

[Array](class_array.md)\[[Material](class_material.md)\] **instance_materials** = `[]` [🔗](class_gltfmesh.md)

- |void| **set_instance_materials**(value\: [Array](class_array.md)\[[Material](class_material.md)\])
- [Array](class_array.md)\[[Material](class_material.md)\] **get_instance_materials**()

An array of Material objects representing the materials used in the mesh.

----

[ImporterMesh](class_importermesh.md) **mesh** [🔗](class_gltfmesh.md)

- |void| **set_mesh**(value\: [ImporterMesh](class_importermesh.md))
- [ImporterMesh](class_importermesh.md) **get_mesh**()

The [ImporterMesh](class_importermesh.md) object representing the mesh itself.

----

[String](class_string.md) **original_name** = `""` [🔗](class_gltfmesh.md)

- |void| **set_original_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_name**()

The original name of the mesh.

----

## Method Descriptions

[Variant](class_variant.md) **get_additional_data**(extension_name\: [StringName](class_stringname.md)) [🔗](class_gltfmesh.md)

Gets additional arbitrary data in this **GLTFMesh** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the return value can be anything you set. If nothing was set, the return value is `null`.

----

|void| **set_additional_data**(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) [🔗](class_gltfmesh.md)

Sets additional arbitrary data in this **GLTFMesh** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The first argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the second argument can be anything you want.
