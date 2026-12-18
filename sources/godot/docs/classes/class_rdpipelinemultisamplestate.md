---
title: "RDPipelineMultisampleState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinemultisamplestate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinemultisamplestate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinemultisamplestate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 368899fa05b9667ef5d8393812dc4be94039a72c2f50d04fabe3757cb48de384
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineMultisampleState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline multisample state (used by [RenderingDevice](class_renderingdevice.md)).

## Description

**RDPipelineMultisampleState** is used to control how multisample or supersample antialiasing is being performed when rendering using [RenderingDevice](class_renderingdevice.md).

## Properties

| [bool](class_bool.md) | [enable_alpha_to_coverage](class_rdpipelinemultisamplestate.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [enable_alpha_to_one](class_rdpipelinemultisamplestate.md) | `false` |
| [bool](class_bool.md) | [enable_sample_shading](class_rdpipelinemultisamplestate.md) | `false` |
| [float](class_float.md) | [min_sample_shading](class_rdpipelinemultisamplestate.md) | `0.0` |
| [TextureSamples](class_renderingdevice.md) | [sample_count](class_rdpipelinemultisamplestate.md) | `0` |
| [Array](class_array.md)\[[int](class_int.md)\] | [sample_masks](class_rdpipelinemultisamplestate.md) | `[]` |

----

## Property Descriptions

[bool](class_bool.md) **enable_alpha_to_coverage** = `false` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_enable_alpha_to_coverage**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_alpha_to_coverage**()

If `true`, alpha to coverage is enabled. This generates a temporary coverage value based on the alpha component of the fragment's first color output. This allows alpha transparency to make use of multisample antialiasing.

----

[bool](class_bool.md) **enable_alpha_to_one** = `false` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_enable_alpha_to_one**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_alpha_to_one**()

If `true`, alpha is forced to either `0.0` or `1.0`. This allows hardening the edges of antialiased alpha transparencies. Only relevant if [enable_alpha_to_coverage](class_rdpipelinemultisamplestate.md) is `true`.

----

[bool](class_bool.md) **enable_sample_shading** = `false` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_enable_sample_shading**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_sample_shading**()

If `true`, enables per-sample shading which replaces MSAA by SSAA. This provides higher quality antialiasing that works with transparent (alpha scissor) edges. This has a very high performance cost. See also [min_sample_shading](class_rdpipelinemultisamplestate.md). See the [per-sample shading Vulkan documentation](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#primsrast-sampleshading) for more details.

----

[float](class_float.md) **min_sample_shading** = `0.0` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_min_sample_shading**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_sample_shading**()

The multiplier of [sample_count](class_rdpipelinemultisamplestate.md) that determines how many samples are performed for each fragment. Must be between `0.0` and `1.0` (inclusive). Only effective if [enable_sample_shading](class_rdpipelinemultisamplestate.md) is `true`. If [min_sample_shading](class_rdpipelinemultisamplestate.md) is `1.0`, fragment invocation must only read from the coverage index sample. Tile image access must not be used if [enable_sample_shading](class_rdpipelinemultisamplestate.md) is *not* `1.0`.

----

[TextureSamples](class_renderingdevice.md) **sample_count** = `0` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_sample_count**(value\: [TextureSamples](class_renderingdevice.md))
- [TextureSamples](class_renderingdevice.md) **get_sample_count**()

The number of MSAA samples (or SSAA samples if [enable_sample_shading](class_rdpipelinemultisamplestate.md) is `true`) to perform. Higher values result in better antialiasing, at the cost of performance.

----

[Array](class_array.md)\[[int](class_int.md)\] **sample_masks** = `[]` [🔗](class_rdpipelinemultisamplestate.md)

- |void| **set_sample_masks**(value\: [Array](class_array.md)\[[int](class_int.md)\])
- [Array](class_array.md)\[[int](class_int.md)\] **get_sample_masks**()

The sample mask array. See the [sample mask Vulkan documentation](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#fragops-samplemask) for more details.
