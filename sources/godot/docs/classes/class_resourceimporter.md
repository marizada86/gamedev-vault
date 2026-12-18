---
title: "ResourceImporter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dca604c31fa7233c9860c97f0239d5ca695d916ee14d3360f8560806d6b22686
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporter

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [EditorImportPlugin](class_editorimportplugin.md), [ResourceImporterBitMap](class_resourceimporterbitmap.md), [ResourceImporterBMFont](class_resourceimporterbmfont.md), [ResourceImporterCSVTranslation](class_resourceimportercsvtranslation.md), [ResourceImporterDynamicFont](class_resourceimporterdynamicfont.md), [ResourceImporterImage](class_resourceimporterimage.md), [ResourceImporterImageFont](class_resourceimporterimagefont.md), [ResourceImporterLayeredTexture](class_resourceimporterlayeredtexture.md), [ResourceImporterMP3](class_resourceimportermp3.md), [ResourceImporterOBJ](class_resourceimporterobj.md), [ResourceImporterOggVorbis](class_resourceimporteroggvorbis.md), [ResourceImporterScene](class_resourceimporterscene.md), [ResourceImporterShaderFile](class_resourceimportershaderfile.md), [ResourceImporterStreamedTexture](class_resourceimporterstreamedtexture.md), [ResourceImporterSVG](class_resourceimportersvg.md), [ResourceImporterTexture](class_resourceimportertexture.md), [ResourceImporterTextureAtlas](class_resourceimportertextureatlas.md), [ResourceImporterWAV](class_resourceimporterwav.md)

Base class for resource importers.

## Description

This is the base class for Godot's resource importers. To implement your own resource importers using editor plugins, see [EditorImportPlugin](class_editorimportplugin.md).

## Tutorials

- [Import plugins](../tutorials/plugins/editor/import_plugins.md)

## Methods

| [PackedStringArray](class_packedstringarray.md) | [_get_build_dependencies](class_resourceimporter.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| --- | --- |

----

## Enumerations

enum **ImportOrder**: [🔗](class_resourceimporter.md)

[ImportOrder](class_resourceimporter.md) **IMPORT_ORDER_DEFAULT** = `0`

The default import order.

[ImportOrder](class_resourceimporter.md) **IMPORT_ORDER_SCENE** = `100`

The import order for scenes, which ensures scenes are imported *after* all other core resources such as textures. Custom importers should generally have an import order lower than `100` to avoid issues when importing scenes that rely on custom resources.

----

## Method Descriptions

[PackedStringArray](class_packedstringarray.md) **_get_build_dependencies**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceimporter.md)

Called when the engine compilation profile editor wants to check what build options an imported resource needs. For example, [ResourceImporterDynamicFont](class_resourceimporterdynamicfont.md) has a property called [ResourceImporterDynamicFont.multichannel_signed_distance_field](class_resourceimporterdynamicfont.md), that depends on the engine to be build with the "msdfgen" module. If that resource happened to be a custom one, it would be handled like this:

```
func _get_build_dependencies(path):
    var resource = load(path)
    var dependencies = PackedStringArray()

    if resource.multichannel_signed_distance_field:
        dependencies.push_back("module_msdfgen_enabled")

    return dependencies
```
