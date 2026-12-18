---
title: "RDTextureView"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdtextureview.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdtextureview.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdtextureview.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f8b288f8d11ea15eb8240cbf3e98ae80e09ccb2610462d2323cdeefec361a4d3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDTextureView

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture view (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [DataFormat](class_renderingdevice.md) | [format_override](class_rdtextureview.md) | `232` |
| --- | --- | --- |
| [TextureSwizzle](class_renderingdevice.md) | [swizzle_a](class_rdtextureview.md) | `6` |
| [TextureSwizzle](class_renderingdevice.md) | [swizzle_b](class_rdtextureview.md) | `5` |
| [TextureSwizzle](class_renderingdevice.md) | [swizzle_g](class_rdtextureview.md) | `4` |
| [TextureSwizzle](class_renderingdevice.md) | [swizzle_r](class_rdtextureview.md) | `3` |

----

## Property Descriptions

[DataFormat](class_renderingdevice.md) **format_override** = `232` [🔗](class_rdtextureview.md)

- |void| **set_format_override**(value\: [DataFormat](class_renderingdevice.md))
- [DataFormat](class_renderingdevice.md) **get_format_override**()

Optional override for the data format to return sampled values in. The corresponding [RDTextureFormat](class_rdtextureformat.md) must have had this added as a shareable format. The default value of [RenderingDevice.DATA_FORMAT_MAX](class_renderingdevice.md) does not override the format.

----

[TextureSwizzle](class_renderingdevice.md) **swizzle_a** = `6` [🔗](class_rdtextureview.md)

- |void| **set_swizzle_a**(value\: [TextureSwizzle](class_renderingdevice.md))
- [TextureSwizzle](class_renderingdevice.md) **get_swizzle_a**()

The channel to sample when sampling the alpha channel.

----

[TextureSwizzle](class_renderingdevice.md) **swizzle_b** = `5` [🔗](class_rdtextureview.md)

- |void| **set_swizzle_b**(value\: [TextureSwizzle](class_renderingdevice.md))
- [TextureSwizzle](class_renderingdevice.md) **get_swizzle_b**()

The channel to sample when sampling the blue color channel.

----

[TextureSwizzle](class_renderingdevice.md) **swizzle_g** = `4` [🔗](class_rdtextureview.md)

- |void| **set_swizzle_g**(value\: [TextureSwizzle](class_renderingdevice.md))
- [TextureSwizzle](class_renderingdevice.md) **get_swizzle_g**()

The channel to sample when sampling the green color channel.

----

[TextureSwizzle](class_renderingdevice.md) **swizzle_r** = `3` [🔗](class_rdtextureview.md)

- |void| **set_swizzle_r**(value\: [TextureSwizzle](class_renderingdevice.md))
- [TextureSwizzle](class_renderingdevice.md) **get_swizzle_r**()

The channel to sample when sampling the red color channel.
