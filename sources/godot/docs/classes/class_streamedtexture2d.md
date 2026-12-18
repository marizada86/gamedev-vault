---
title: "StreamedTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streamedtexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streamedtexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streamedtexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84b3951b9f91d8e057777fface51ed9cfcba60f88abad2f224eeb131b2038bba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamedTexture2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A texture that supports dynamic mipmap streaming for optimized VRAM usage.

## Description

StreamedTexture2D is a texture type that supports dynamic mipmap streaming. When texture streaming is enabled in the Project Settings ([ProjectSettings.rendering/textures/streaming/enabled](class_projectsettings.md)), these textures can have their mipmap levels dynamically loaded and unloaded based on usage.

The texture streaming system monitors which textures are visible in each frame and at what resolution they're being displayed. Textures that are far from the camera or not currently visible have their higher-resolution mipmap levels unloaded to save VRAM, while textures being displayed up close are loaded at higher resolutions.

This texture type is automatically created when importing images with the streaming-compatible importer.

## Properties

| [String](class_string.md) | [load_path](class_streamedtexture2d.md) | `""` |
| --- | --- | --- |
| [int](class_int.md) | [max_lod_override](class_streamedtexture2d.md) | `0` |
| [int](class_int.md) | [min_lod_override](class_streamedtexture2d.md) | `0` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |

## Methods

| [Error](class_@globalscope.md) | [load](class_streamedtexture2d.md)(path\: [String](class_string.md)) |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **load_path** = `""` [🔗](class_streamedtexture2d.md)

- [Error](class_@globalscope.md) **load**(path\: [String](class_string.md))
- [String](class_string.md) **get_load_path**()

The **StreamedTexture2D**'s file path to a `.stex` file.

----

[int](class_int.md) **max_lod_override** = `0` [🔗](class_streamedtexture2d.md)

- |void| **set_max_lod_override**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_lod_override**()

Overrides the maximum LOD (mipmap level) that can be loaded for this specific texture. Lower values allow higher resolution. A value of `0` uses the global setting from [ProjectSettings.rendering/textures/streaming/max_lod](class_projectsettings.md). Values `1` to `14` correspond to LOD levels `0` to `13`.

----

[int](class_int.md) **min_lod_override** = `0` [🔗](class_streamedtexture2d.md)

- |void| **set_min_lod_override**(value\: [int](class_int.md))
- [int](class_int.md) **get_min_lod_override**()

Overrides the minimum LOD (mipmap level) this texture starts at when loaded. Higher values result in lower initial resolution. A value of `0` uses the global setting from [ProjectSettings.rendering/textures/streaming/min_lod](class_projectsettings.md). Values `1` to `14` correspond to LOD levels `0` to `13`.

----

## Method Descriptions

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_streamedtexture2d.md)

Loads the texture from the specified `path`.
