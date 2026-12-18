---
title: "LightmapperRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lightmapperrd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lightmapperrd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lightmapperrd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca1dadc536b43f19bea8ea6243e8701ee6d9554238228fb2010b445c4a07aac2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LightmapperRD

**Inherits:** [Lightmapper](class_lightmapper.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

The built-in GPU-based lightmapper for use with [LightmapGI](class_lightmapgi.md).

## Description

LightmapperRD ("RD" stands for [RenderingDevice](class_renderingdevice.md)) is the built-in GPU-based lightmapper for use with [LightmapGI](class_lightmapgi.md). On most dedicated GPUs, it can bake lightmaps much faster than most CPU-based lightmappers. LightmapperRD uses compute shaders to bake lightmaps, so it does not require CUDA or OpenCL libraries to be installed to be usable.

**Note:** This lightmapper requires the GPU to support the [RenderingDevice](class_renderingdevice.md) backend (Forward+ and Mobile renderers). When using the Compatibility renderer, baking will use a temporary [RenderingDevice](class_renderingdevice.md). Support for [RenderingDevice](class_renderingdevice.md) is not required to *render* lightmaps that were already baked beforehand.
