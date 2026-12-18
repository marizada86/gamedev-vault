---
title: "UniformSetCacheRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_uniformsetcacherd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_uniformsetcacherd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_uniformsetcacherd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d1a659b6f02431f55913d7ceb91ce7419d9c23cc23b4398ca9b9af0b5d1474f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UniformSetCacheRD

**Inherits:** [Object](class_object.md)

Uniform set cache manager for Rendering Device based renderers.

## Description

Uniform set cache manager for [RenderingDevice](class_renderingdevice.md)-based renderers. Provides a way to create a uniform set and reuse it in subsequent calls for as long as the uniform set exists. Uniform set will automatically be cleaned up when dependent objects are freed.

## Methods

| [RID](class_rid.md) | [get_cache](class_uniformsetcacherd.md)(shader\: [RID](class_rid.md), set\: [int](class_int.md), uniforms\: [Array](class_array.md)\[[RDUniform](class_rduniform.md)\]) \|static\| |
| --- | --- |

----

## Method Descriptions

[RID](class_rid.md) **get_cache**(shader\: [RID](class_rid.md), set\: [int](class_int.md), uniforms\: [Array](class_array.md)\[[RDUniform](class_rduniform.md)\]) |static| [🔗](class_uniformsetcacherd.md)

Creates/returns a cached uniform set based on the provided uniforms for a given shader.
