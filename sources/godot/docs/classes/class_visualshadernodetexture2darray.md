---
title: "VisualShaderNodeTexture2DArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetexture2darray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetexture2darray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetexture2darray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d782ec31d8edb8f87383636ebc29c941a1a62fc4ed6d2cc8e4eca0f4bbc3374a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTexture2DArray

**Inherits:** [VisualShaderNodeSample3D](class_visualshadernodesample3d.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D texture uniform array to be used within the visual shader graph.

## Description

Translated to `uniform sampler2DArray` in the shader language.

## Properties

| [TextureLayered](class_texturelayered.md) | [texture_array](class_visualshadernodetexture2darray.md) |
| --- | --- |

----

## Property Descriptions

[TextureLayered](class_texturelayered.md) **texture_array** [🔗](class_visualshadernodetexture2darray.md)

- |void| **set_texture_array**(value\: [TextureLayered](class_texturelayered.md))
- [TextureLayered](class_texturelayered.md) **get_texture_array**()

A source texture array. Used if [VisualShaderNodeSample3D.source](class_visualshadernodesample3d.md) is set to [VisualShaderNodeSample3D.SOURCE_TEXTURE](class_visualshadernodesample3d.md).
