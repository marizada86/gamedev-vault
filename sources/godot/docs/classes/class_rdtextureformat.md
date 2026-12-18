---
title: "RDTextureFormat"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdtextureformat.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdtextureformat.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdtextureformat.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0170fb74411485ff5922c778d5b33d690701d9bd291ae997d2e4cce2509c88b4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDTextureFormat

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture format (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [int](class_int.md) | [array_layers](class_rdtextureformat.md) | `1` |
| --- | --- | --- |
| [int](class_int.md) | [depth](class_rdtextureformat.md) | `1` |
| [DataFormat](class_renderingdevice.md) | [format](class_rdtextureformat.md) | `8` |
| [int](class_int.md) | [height](class_rdtextureformat.md) | `1` |
| [bool](class_bool.md) | [is_discardable](class_rdtextureformat.md) | `false` |
| [bool](class_bool.md) | [is_resolve_buffer](class_rdtextureformat.md) | `false` |
| [int](class_int.md) | [mipmaps](class_rdtextureformat.md) | `1` |
| [TextureSamples](class_renderingdevice.md) | [samples](class_rdtextureformat.md) | `0` |
| [TextureType](class_renderingdevice.md) | [texture_type](class_rdtextureformat.md) | `1` |
| \|bitfield\|\[[TextureUsageBits](class_renderingdevice.md)\] | [usage_bits](class_rdtextureformat.md) | `0` |
| [int](class_int.md) | [width](class_rdtextureformat.md) | `1` |

## Methods

| \|void\| | [add_shareable_format](class_rdtextureformat.md)(format\: [DataFormat](class_renderingdevice.md)) |
| --- | --- |
| \|void\| | [remove_shareable_format](class_rdtextureformat.md)(format\: [DataFormat](class_renderingdevice.md)) |

----

## Property Descriptions

[int](class_int.md) **array_layers** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_array_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_array_layers**()

The number of layers in the texture. Only relevant for 2D texture arrays.

----

[int](class_int.md) **depth** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_depth**(value\: [int](class_int.md))
- [int](class_int.md) **get_depth**()

The texture's depth (in pixels). This is always `1` for 2D textures.

----

[DataFormat](class_renderingdevice.md) **format** = `8` [🔗](class_rdtextureformat.md)

- |void| **set_format**(value\: [DataFormat](class_renderingdevice.md))
- [DataFormat](class_renderingdevice.md) **get_format**()

The texture's pixel data format.

----

[int](class_int.md) **height** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_height**()

The texture's height (in pixels).

----

[bool](class_bool.md) **is_discardable** = `false` [🔗](class_rdtextureformat.md)

- |void| **set_is_discardable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_is_discardable**()

If a texture is discardable, its contents do not need to be preserved between frames. This flag is only relevant when the texture is used as target in a draw list.

This information is used by [RenderingDevice](class_renderingdevice.md) to figure out if a texture's contents can be discarded, eliminating unnecessary writes to memory and boosting performance.

----

[bool](class_bool.md) **is_resolve_buffer** = `false` [🔗](class_rdtextureformat.md)

- |void| **set_is_resolve_buffer**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_is_resolve_buffer**()

The texture will be used as the destination of a resolve operation.

----

[int](class_int.md) **mipmaps** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_mipmaps**(value\: [int](class_int.md))
- [int](class_int.md) **get_mipmaps**()

The number of mipmaps available in the texture.

----

[TextureSamples](class_renderingdevice.md) **samples** = `0` [🔗](class_rdtextureformat.md)

- |void| **set_samples**(value\: [TextureSamples](class_renderingdevice.md))
- [TextureSamples](class_renderingdevice.md) **get_samples**()

The number of samples used when sampling the texture.

----

[TextureType](class_renderingdevice.md) **texture_type** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_texture_type**(value\: [TextureType](class_renderingdevice.md))
- [TextureType](class_renderingdevice.md) **get_texture_type**()

The texture type.

----

|bitfield|\[[TextureUsageBits](class_renderingdevice.md)\] **usage_bits** = `0` [🔗](class_rdtextureformat.md)

- |void| **set_usage_bits**(value\: |bitfield|\[[TextureUsageBits](class_renderingdevice.md)\])
- |bitfield|\[[TextureUsageBits](class_renderingdevice.md)\] **get_usage_bits**()

The texture's usage bits, which determine what can be done using the texture.

----

[int](class_int.md) **width** = `1` [🔗](class_rdtextureformat.md)

- |void| **set_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_width**()

The texture's width (in pixels).

----

## Method Descriptions

|void| **add_shareable_format**(format\: [DataFormat](class_renderingdevice.md)) [🔗](class_rdtextureformat.md)

Adds `format` as a valid format for the corresponding [RDTextureView](class_rdtextureview.md)'s [RDTextureView.format_override](class_rdtextureview.md) property. If any format is added as shareable, then the main [format](class_rdtextureformat.md) must also be added.

----

|void| **remove_shareable_format**(format\: [DataFormat](class_renderingdevice.md)) [🔗](class_rdtextureformat.md)

Removes `format` from the list of valid formats that the corresponding [RDTextureView](class_rdtextureview.md)'s [RDTextureView.format_override](class_rdtextureview.md) property can be set to.
