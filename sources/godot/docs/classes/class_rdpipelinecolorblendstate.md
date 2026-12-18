---
title: "RDPipelineColorBlendState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinecolorblendstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinecolorblendstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinecolorblendstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3fd53af0319d55e48f592bb3af03298a19558aa743b5ce6690b1d9684c60306e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineColorBlendState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline color blend state (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [Array](class_array.md)\[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.md)\] | [attachments](class_rdpipelinecolorblendstate.md) | `[]` |
| --- | --- | --- |
| [Color](class_color.md) | [blend_constant](class_rdpipelinecolorblendstate.md) | `Color(0, 0, 0, 1)` |
| [bool](class_bool.md) | [enable_logic_op](class_rdpipelinecolorblendstate.md) | `false` |
| [LogicOperation](class_renderingdevice.md) | [logic_op](class_rdpipelinecolorblendstate.md) | `0` |

----

## Property Descriptions

[Array](class_array.md)\[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.md)\] **attachments** = `[]` [🔗](class_rdpipelinecolorblendstate.md)

- |void| **set_attachments**(value\: [Array](class_array.md)\[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.md)\])
- [Array](class_array.md)\[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.md)\] **get_attachments**()

The attachments that are blended together.

----

[Color](class_color.md) **blend_constant** = `Color(0, 0, 0, 1)` [🔗](class_rdpipelinecolorblendstate.md)

- |void| **set_blend_constant**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_blend_constant**()

The constant color to blend with. See also [RenderingDevice.draw_list_set_blend_constants()](class_renderingdevice.md).

----

[bool](class_bool.md) **enable_logic_op** = `false` [🔗](class_rdpipelinecolorblendstate.md)

- |void| **set_enable_logic_op**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_logic_op**()

If `true`, performs the logic operation defined in [logic_op](class_rdpipelinecolorblendstate.md).

----

[LogicOperation](class_renderingdevice.md) **logic_op** = `0` [🔗](class_rdpipelinecolorblendstate.md)

- |void| **set_logic_op**(value\: [LogicOperation](class_renderingdevice.md))
- [LogicOperation](class_renderingdevice.md) **get_logic_op**()

The logic operation to perform for blending. Only effective if [enable_logic_op](class_rdpipelinecolorblendstate.md) is `true`.
