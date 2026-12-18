---
title: "VisualShaderNodeTexture3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetexture3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetexture3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetexture3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cb8f04263ae920df444158a31abd05c2a15cd2b5673e72c0f05380515c70ee00
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTexture3D

**Inherits:** [VisualShaderNodeSample3D](class_visualshadernodesample3d.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Performs a 3D texture lookup within the visual shader graph.

## Description

Performs a lookup operation on the provided texture, with support for multiple texture sources to choose from.

## Properties

| [Texture3D](class_texture3d.md) | [texture](class_visualshadernodetexture3d.md) |
| --- | --- |

----

## Property Descriptions

[Texture3D](class_texture3d.md) **texture** [🔗](class_visualshadernodetexture3d.md)

- |void| **set_texture**(value\: [Texture3D](class_texture3d.md))
- [Texture3D](class_texture3d.md) **get_texture**()

A source texture. Used if [VisualShaderNodeSample3D.source](class_visualshadernodesample3d.md) is set to [VisualShaderNodeSample3D.SOURCE_TEXTURE](class_visualshadernodesample3d.md).
