---
title: "VisualShaderNodeSample3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodesample3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodesample3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodesample3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0c4fd54826051a89978983274076e6ebc5daae6afdc1c608116bfec5e0505256
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeSample3D

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeTexture2DArray](class_visualshadernodetexture2darray.md), [VisualShaderNodeTexture3D](class_visualshadernodetexture3d.md)

A base node for nodes which samples 3D textures in the visual shader graph.

## Description

A virtual class, use the descendants instead.

## Properties

| [Source](class_visualshadernodesample3d.md) | [source](class_visualshadernodesample3d.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Source**: [🔗](class_visualshadernodesample3d.md)

[Source](class_visualshadernodesample3d.md) **SOURCE_TEXTURE** = `0`

Creates internal uniform and provides a way to assign it within node.

[Source](class_visualshadernodesample3d.md) **SOURCE_PORT** = `1`

Use the uniform texture from sampler port.

[Source](class_visualshadernodesample3d.md) **SOURCE_MAX** = `2`

Represents the size of the [Source](class_visualshadernodesample3d.md) enum.

----

## Property Descriptions

[Source](class_visualshadernodesample3d.md) **source** = `0` [🔗](class_visualshadernodesample3d.md)

- |void| **set_source**(value\: [Source](class_visualshadernodesample3d.md))
- [Source](class_visualshadernodesample3d.md) **get_source**()

An input source type.
