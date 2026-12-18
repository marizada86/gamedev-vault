---
title: "FramebufferCacheRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_framebuffercacherd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_framebuffercacherd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_framebuffercacherd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7988a09b6e6cfbb71af75681d24f3384865d659a2ef4ceff4a534b1cc8f1583f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FramebufferCacheRD

**Inherits:** [Object](class_object.md)

Framebuffer cache manager for Rendering Device based renderers.

## Description

Framebuffer cache manager for [RenderingDevice](class_renderingdevice.md)-based renderers. Provides a way to create a framebuffer and reuse it in subsequent calls for as long as the used textures exists. Framebuffers will automatically be cleaned up when dependent objects are freed.

## Methods

| [RID](class_rid.md) | [get_cache_multipass](class_framebuffercacherd.md)(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], views\: [int](class_int.md)) \|static\| |
| --- | --- |

----

## Method Descriptions

[RID](class_rid.md) **get_cache_multipass**(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], views\: [int](class_int.md)) |static| [🔗](class_framebuffercacherd.md)

Creates, or obtains a cached, framebuffer. `textures` lists textures accessed. `passes` defines the subpasses and texture allocation, if left empty a single pass is created and textures are allocated depending on their usage flags. `views` defines the number of views used when rendering.
