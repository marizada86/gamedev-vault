---
title: "EditorResourceConversionPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorresourceconversionplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorresourceconversionplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorresourceconversionplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d05ef9daf8e0707afb79368694ddf210e93b090be04486e1ebe7d83873ca4db
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorResourceConversionPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plugin for adding custom converters from one resource format to another in the editor resource picker context menu; for example, converting a [StandardMaterial3D](class_standardmaterial3d.md) to a [ShaderMaterial](class_shadermaterial.md).

## Description

**EditorResourceConversionPlugin** is invoked when the context menu is brought up for a resource in the editor inspector. Relevant conversion plugins will appear as menu options to convert the given resource to a target type.

Below shows an example of a basic plugin that will convert an [ImageTexture](class_imagetexture.md) to a [PortableCompressedTexture2D](class_portablecompressedtexture2d.md).

```gdscript
extends EditorResourceConversionPlugin

func _handles(resource: Resource):
    return resource is ImageTexture

func _converts_to():
    return "PortableCompressedTexture2D"

func _convert(itex: Resource):
    var ptex = PortableCompressedTexture2D.new()
    ptex.create_from_image(itex.get_image(), PortableCompressedTexture2D.COMPRESSION_MODE_LOSSLESS)
    return ptex
```

To use an **EditorResourceConversionPlugin**, register it using the [EditorPlugin.add_resource_conversion_plugin()](class_editorplugin.md) method first.

## Methods

| [Resource](class_resource.md) | [_convert](class_editorresourceconversionplugin.md)(resource\: [Resource](class_resource.md)) \|virtual\| \|const\| |
| --- | --- |
| [String](class_string.md) | [_converts_to](class_editorresourceconversionplugin.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_handles](class_editorresourceconversionplugin.md)(resource\: [Resource](class_resource.md)) \|virtual\| \|const\| |

----

## Method Descriptions

[Resource](class_resource.md) **_convert**(resource\: [Resource](class_resource.md)) |virtual| |const| [🔗](class_editorresourceconversionplugin.md)

Takes an input [Resource](class_resource.md) and converts it to the type given in [_converts_to()](class_editorresourceconversionplugin.md). The returned [Resource](class_resource.md) is the result of the conversion, and the input [Resource](class_resource.md) remains unchanged.

----

[String](class_string.md) **_converts_to**() |virtual| |const| [🔗](class_editorresourceconversionplugin.md)

Returns the class name of the target type of [Resource](class_resource.md) that this plugin converts source resources to.

----

[bool](class_bool.md) **_handles**(resource\: [Resource](class_resource.md)) |virtual| |const| [🔗](class_editorresourceconversionplugin.md)

Called to determine whether a particular [Resource](class_resource.md) can be converted to the target resource type by this plugin.
