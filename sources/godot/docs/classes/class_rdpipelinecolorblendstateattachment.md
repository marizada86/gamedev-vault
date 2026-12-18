---
title: "RDPipelineColorBlendStateAttachment"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinecolorblendstateattachment.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinecolorblendstateattachment.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinecolorblendstateattachment.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63a7e898d4450b518a33063febbae19372aac45d38b6f7f2b6b693577118e39e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineColorBlendStateAttachment

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline color blend state attachment (used by [RenderingDevice](class_renderingdevice.md)).

## Description

Controls how blending between source and destination fragments is performed when using [RenderingDevice](class_renderingdevice.md).

For reference, this is how common user-facing blend modes are implemented in Godot's 2D renderer:

**Mix:**

```
var attachment = RDPipelineColorBlendStateAttachment.new()
attachment.enable_blend = true
attachment.color_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.src_color_blend_factor = RenderingDevice.BLEND_FACTOR_SRC_ALPHA
attachment.dst_color_blend_factor = RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA
attachment.alpha_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.src_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
attachment.dst_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA
```

**Add:**

```
var attachment = RDPipelineColorBlendStateAttachment.new()
attachment.enable_blend = true
attachment.alpha_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.color_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.src_color_blend_factor = RenderingDevice.BLEND_FACTOR_SRC_ALPHA
attachment.dst_color_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
attachment.src_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_SRC_ALPHA
attachment.dst_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
```

**Subtract:**

```
var attachment = RDPipelineColorBlendStateAttachment.new()
attachment.enable_blend = true
attachment.alpha_blend_op = RenderingDevice.BLEND_OP_REVERSE_SUBTRACT
attachment.color_blend_op = RenderingDevice.BLEND_OP_REVERSE_SUBTRACT
attachment.src_color_blend_factor = RenderingDevice.BLEND_FACTOR_SRC_ALPHA
attachment.dst_color_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
attachment.src_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_SRC_ALPHA
attachment.dst_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
```

**Multiply:**

```
var attachment = RDPipelineColorBlendStateAttachment.new()
attachment.enable_blend = true
attachment.alpha_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.color_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.src_color_blend_factor = RenderingDevice.BLEND_FACTOR_DST_COLOR
attachment.dst_color_blend_factor = RenderingDevice.BLEND_FACTOR_ZERO
attachment.src_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_DST_ALPHA
attachment.dst_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ZERO
```

**Pre-multiplied alpha:**

```
var attachment = RDPipelineColorBlendStateAttachment.new()
attachment.enable_blend = true
attachment.alpha_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.color_blend_op = RenderingDevice.BLEND_OP_ADD
attachment.src_color_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
attachment.dst_color_blend_factor = RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA
attachment.src_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE
attachment.dst_alpha_blend_factor = RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA
```

## Properties

| [BlendOperation](class_renderingdevice.md) | [alpha_blend_op](class_rdpipelinecolorblendstateattachment.md) | `0` |
| --- | --- | --- |
| [BlendOperation](class_renderingdevice.md) | [color_blend_op](class_rdpipelinecolorblendstateattachment.md) | `0` |
| [BlendFactor](class_renderingdevice.md) | [dst_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md) | `0` |
| [BlendFactor](class_renderingdevice.md) | [dst_color_blend_factor](class_rdpipelinecolorblendstateattachment.md) | `0` |
| [bool](class_bool.md) | [enable_blend](class_rdpipelinecolorblendstateattachment.md) | `false` |
| [BlendFactor](class_renderingdevice.md) | [src_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md) | `0` |
| [BlendFactor](class_renderingdevice.md) | [src_color_blend_factor](class_rdpipelinecolorblendstateattachment.md) | `0` |
| [bool](class_bool.md) | [write_a](class_rdpipelinecolorblendstateattachment.md) | `true` |
| [bool](class_bool.md) | [write_b](class_rdpipelinecolorblendstateattachment.md) | `true` |
| [bool](class_bool.md) | [write_g](class_rdpipelinecolorblendstateattachment.md) | `true` |
| [bool](class_bool.md) | [write_r](class_rdpipelinecolorblendstateattachment.md) | `true` |

## Methods

| \|void\| | [set_as_mix](class_rdpipelinecolorblendstateattachment.md)() |
| --- | --- |

----

## Property Descriptions

[BlendOperation](class_renderingdevice.md) **alpha_blend_op** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_alpha_blend_op**(value\: [BlendOperation](class_renderingdevice.md))
- [BlendOperation](class_renderingdevice.md) **get_alpha_blend_op**()

The blend mode to use for the alpha channel.

----

[BlendOperation](class_renderingdevice.md) **color_blend_op** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_color_blend_op**(value\: [BlendOperation](class_renderingdevice.md))
- [BlendOperation](class_renderingdevice.md) **get_color_blend_op**()

The blend mode to use for the red/green/blue color channels.

----

[BlendFactor](class_renderingdevice.md) **dst_alpha_blend_factor** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_dst_alpha_blend_factor**(value\: [BlendFactor](class_renderingdevice.md))
- [BlendFactor](class_renderingdevice.md) **get_dst_alpha_blend_factor**()

Controls how the blend factor for the alpha channel is determined based on the destination's fragments.

----

[BlendFactor](class_renderingdevice.md) **dst_color_blend_factor** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_dst_color_blend_factor**(value\: [BlendFactor](class_renderingdevice.md))
- [BlendFactor](class_renderingdevice.md) **get_dst_color_blend_factor**()

Controls how the blend factor for the color channels is determined based on the destination's fragments.

----

[bool](class_bool.md) **enable_blend** = `false` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_enable_blend**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_blend**()

If `true`, performs blending between the source and destination according to the factors defined in [src_color_blend_factor](class_rdpipelinecolorblendstateattachment.md), [dst_color_blend_factor](class_rdpipelinecolorblendstateattachment.md), [src_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md) and [dst_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md). The blend modes [color_blend_op](class_rdpipelinecolorblendstateattachment.md) and [alpha_blend_op](class_rdpipelinecolorblendstateattachment.md) are also taken into account, with [write_r](class_rdpipelinecolorblendstateattachment.md), [write_g](class_rdpipelinecolorblendstateattachment.md), [write_b](class_rdpipelinecolorblendstateattachment.md) and [write_a](class_rdpipelinecolorblendstateattachment.md) controlling the output.

----

[BlendFactor](class_renderingdevice.md) **src_alpha_blend_factor** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_src_alpha_blend_factor**(value\: [BlendFactor](class_renderingdevice.md))
- [BlendFactor](class_renderingdevice.md) **get_src_alpha_blend_factor**()

Controls how the blend factor for the alpha channel is determined based on the source's fragments.

----

[BlendFactor](class_renderingdevice.md) **src_color_blend_factor** = `0` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_src_color_blend_factor**(value\: [BlendFactor](class_renderingdevice.md))
- [BlendFactor](class_renderingdevice.md) **get_src_color_blend_factor**()

Controls how the blend factor for the color channels is determined based on the source's fragments.

----

[bool](class_bool.md) **write_a** = `true` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_write_a**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_write_a**()

If `true`, writes the new alpha channel to the final result.

----

[bool](class_bool.md) **write_b** = `true` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_write_b**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_write_b**()

If `true`, writes the new blue color channel to the final result.

----

[bool](class_bool.md) **write_g** = `true` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_write_g**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_write_g**()

If `true`, writes the new green color channel to the final result.

----

[bool](class_bool.md) **write_r** = `true` [🔗](class_rdpipelinecolorblendstateattachment.md)

- |void| **set_write_r**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_write_r**()

If `true`, writes the new red color channel to the final result.

----

## Method Descriptions

|void| **set_as_mix**() [🔗](class_rdpipelinecolorblendstateattachment.md)

Convenience method to perform standard mix blending with straight (non-premultiplied) alpha. This sets [enable_blend](class_rdpipelinecolorblendstateattachment.md) to `true`, [src_color_blend_factor](class_rdpipelinecolorblendstateattachment.md) to [RenderingDevice.BLEND_FACTOR_SRC_ALPHA](class_renderingdevice.md), [dst_color_blend_factor](class_rdpipelinecolorblendstateattachment.md) to [RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA](class_renderingdevice.md), [src_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md) to [RenderingDevice.BLEND_FACTOR_SRC_ALPHA](class_renderingdevice.md) and [dst_alpha_blend_factor](class_rdpipelinecolorblendstateattachment.md) to [RenderingDevice.BLEND_FACTOR_ONE_MINUS_SRC_ALPHA](class_renderingdevice.md).
