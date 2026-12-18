---
title: "RDSamplerState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdsamplerstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdsamplerstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdsamplerstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a35548a9779fd5467996e37c86d4b843dcc65ebc6ce908a95b3b024839db55ec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDSamplerState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Sampler state (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [float](class_float.md) | [anisotropy_max](class_rdsamplerstate.md) | `1.0` |
| --- | --- | --- |
| [SamplerBorderColor](class_renderingdevice.md) | [border_color](class_rdsamplerstate.md) | `2` |
| [CompareOperator](class_renderingdevice.md) | [compare_op](class_rdsamplerstate.md) | `7` |
| [bool](class_bool.md) | [enable_compare](class_rdsamplerstate.md) | `false` |
| [float](class_float.md) | [lod_bias](class_rdsamplerstate.md) | `0.0` |
| [SamplerFilter](class_renderingdevice.md) | [mag_filter](class_rdsamplerstate.md) | `0` |
| [float](class_float.md) | [max_lod](class_rdsamplerstate.md) | `1e+20` |
| [SamplerFilter](class_renderingdevice.md) | [min_filter](class_rdsamplerstate.md) | `0` |
| [float](class_float.md) | [min_lod](class_rdsamplerstate.md) | `0.0` |
| [SamplerFilter](class_renderingdevice.md) | [mip_filter](class_rdsamplerstate.md) | `0` |
| [SamplerRepeatMode](class_renderingdevice.md) | [repeat_u](class_rdsamplerstate.md) | `2` |
| [SamplerRepeatMode](class_renderingdevice.md) | [repeat_v](class_rdsamplerstate.md) | `2` |
| [SamplerRepeatMode](class_renderingdevice.md) | [repeat_w](class_rdsamplerstate.md) | `2` |
| [bool](class_bool.md) | [unnormalized_uvw](class_rdsamplerstate.md) | `false` |
| [bool](class_bool.md) | [use_anisotropy](class_rdsamplerstate.md) | `false` |

----

## Property Descriptions

[float](class_float.md) **anisotropy_max** = `1.0` [🔗](class_rdsamplerstate.md)

- |void| **set_anisotropy_max**(value\: [float](class_float.md))
- [float](class_float.md) **get_anisotropy_max**()

Maximum anisotropy that can be used when sampling. Only effective if [use_anisotropy](class_rdsamplerstate.md) is `true`. Higher values result in a sharper sampler at oblique angles, at the cost of performance (due to memory bandwidth). This value may be limited by the graphics hardware in use. Most graphics hardware only supports values up to `16.0`.

If [anisotropy_max](class_rdsamplerstate.md) is `1.0`, forcibly disables anisotropy even if [use_anisotropy](class_rdsamplerstate.md) is `true`.

----

[SamplerBorderColor](class_renderingdevice.md) **border_color** = `2` [🔗](class_rdsamplerstate.md)

- |void| **set_border_color**(value\: [SamplerBorderColor](class_renderingdevice.md))
- [SamplerBorderColor](class_renderingdevice.md) **get_border_color**()

The border color that will be returned when sampling outside the sampler's bounds and the [repeat_u](class_rdsamplerstate.md), [repeat_v](class_rdsamplerstate.md) or [repeat_w](class_rdsamplerstate.md) modes have repeating disabled.

----

[CompareOperator](class_renderingdevice.md) **compare_op** = `7` [🔗](class_rdsamplerstate.md)

- |void| **set_compare_op**(value\: [CompareOperator](class_renderingdevice.md))
- [CompareOperator](class_renderingdevice.md) **get_compare_op**()

The compare operation to use. Only effective if [enable_compare](class_rdsamplerstate.md) is `true`.

----

[bool](class_bool.md) **enable_compare** = `false` [🔗](class_rdsamplerstate.md)

- |void| **set_enable_compare**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_compare**()

If `true`, returned values will be based on the comparison operation defined in [compare_op](class_rdsamplerstate.md). This is a hardware-based approach and is therefore faster than performing this manually in a shader. For example, compare operations are used for shadow map rendering by comparing depth values from a shadow sampler.

----

[float](class_float.md) **lod_bias** = `0.0` [🔗](class_rdsamplerstate.md)

- |void| **set_lod_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_lod_bias**()

The mipmap LOD bias to use. Positive values will make the sampler blurrier at a given distance, while negative values will make the sampler sharper at a given distance (at the risk of looking grainy). Recommended values are between `-0.5` and `0.0`. Only effective if the sampler has mipmaps available.

----

[SamplerFilter](class_renderingdevice.md) **mag_filter** = `0` [🔗](class_rdsamplerstate.md)

- |void| **set_mag_filter**(value\: [SamplerFilter](class_renderingdevice.md))
- [SamplerFilter](class_renderingdevice.md) **get_mag_filter**()

The sampler's magnification filter. It is the filtering method used when sampling texels that appear bigger than on-screen pixels.

----

[float](class_float.md) **max_lod** = `1e+20` [🔗](class_rdsamplerstate.md)

- |void| **set_max_lod**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_lod**()

The maximum mipmap LOD bias to display (lowest resolution). Only effective if the sampler has mipmaps available.

----

[SamplerFilter](class_renderingdevice.md) **min_filter** = `0` [🔗](class_rdsamplerstate.md)

- |void| **set_min_filter**(value\: [SamplerFilter](class_renderingdevice.md))
- [SamplerFilter](class_renderingdevice.md) **get_min_filter**()

The sampler's minification filter. It is the filtering method used when sampling texels that appear smaller than on-screen pixels.

----

[float](class_float.md) **min_lod** = `0.0` [🔗](class_rdsamplerstate.md)

- |void| **set_min_lod**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_lod**()

The minimum mipmap LOD bias to display (highest resolution). Only effective if the sampler has mipmaps available.

----

[SamplerFilter](class_renderingdevice.md) **mip_filter** = `0` [🔗](class_rdsamplerstate.md)

- |void| **set_mip_filter**(value\: [SamplerFilter](class_renderingdevice.md))
- [SamplerFilter](class_renderingdevice.md) **get_mip_filter**()

The filtering method to use for mipmaps.

----

[SamplerRepeatMode](class_renderingdevice.md) **repeat_u** = `2` [🔗](class_rdsamplerstate.md)

- |void| **set_repeat_u**(value\: [SamplerRepeatMode](class_renderingdevice.md))
- [SamplerRepeatMode](class_renderingdevice.md) **get_repeat_u**()

The repeat mode to use along the U axis of UV coordinates. This affects the returned values if sampling outside the UV bounds.

----

[SamplerRepeatMode](class_renderingdevice.md) **repeat_v** = `2` [🔗](class_rdsamplerstate.md)

- |void| **set_repeat_v**(value\: [SamplerRepeatMode](class_renderingdevice.md))
- [SamplerRepeatMode](class_renderingdevice.md) **get_repeat_v**()

The repeat mode to use along the V axis of UV coordinates. This affects the returned values if sampling outside the UV bounds.

----

[SamplerRepeatMode](class_renderingdevice.md) **repeat_w** = `2` [🔗](class_rdsamplerstate.md)

- |void| **set_repeat_w**(value\: [SamplerRepeatMode](class_renderingdevice.md))
- [SamplerRepeatMode](class_renderingdevice.md) **get_repeat_w**()

The repeat mode to use along the W axis of UV coordinates. This affects the returned values if sampling outside the UV bounds. Only effective for 3D samplers.

----

[bool](class_bool.md) **unnormalized_uvw** = `false` [🔗](class_rdsamplerstate.md)

- |void| **set_unnormalized_uvw**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_unnormalized_uvw**()

If `true`, the texture will be sampled with coordinates ranging from 0 to the texture's resolution. Otherwise, the coordinates will be normalized and range from 0 to 1.

----

[bool](class_bool.md) **use_anisotropy** = `false` [🔗](class_rdsamplerstate.md)

- |void| **set_use_anisotropy**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_anisotropy**()

If `true`, perform anisotropic sampling. See [anisotropy_max](class_rdsamplerstate.md).
