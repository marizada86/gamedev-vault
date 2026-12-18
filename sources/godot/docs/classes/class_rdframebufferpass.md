---
title: "RDFramebufferPass"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdframebufferpass.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdframebufferpass.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdframebufferpass.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d7f25edd1cc30ae033d3535c13ee21a7c45736ee860e6327fa500d4a5f804601
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDFramebufferPass

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Framebuffer pass attachment description (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This class contains the list of attachment descriptions for a framebuffer pass. Each points with an index to a previously supplied list of texture attachments.

Multipass framebuffers can optimize some configurations in mobile. On desktop, they provide little to no advantage.

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [PackedInt32Array](class_packedint32array.md) | [color_attachments](class_rdframebufferpass.md) | `PackedInt32Array()` |
| --- | --- | --- |
| [int](class_int.md) | [depth_attachment](class_rdframebufferpass.md) | `-1` |
| [PackedInt32Array](class_packedint32array.md) | [input_attachments](class_rdframebufferpass.md) | `PackedInt32Array()` |
| [PackedInt32Array](class_packedint32array.md) | [preserve_attachments](class_rdframebufferpass.md) | `PackedInt32Array()` |
| [PackedInt32Array](class_packedint32array.md) | [resolve_attachments](class_rdframebufferpass.md) | `PackedInt32Array()` |

----

## Constants

**ATTACHMENT_UNUSED** = `-1` [🔗](class_rdframebufferpass.md)

Attachment is unused.

----

## Property Descriptions

[PackedInt32Array](class_packedint32array.md) **color_attachments** = `PackedInt32Array()` [🔗](class_rdframebufferpass.md)

- |void| **set_color_attachments**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_color_attachments**()

Color attachments in order starting from 0. If this attachment is not used by the shader, pass ATTACHMENT_UNUSED to skip.

----

[int](class_int.md) **depth_attachment** = `-1` [🔗](class_rdframebufferpass.md)

- |void| **set_depth_attachment**(value\: [int](class_int.md))
- [int](class_int.md) **get_depth_attachment**()

Depth attachment. ATTACHMENT_UNUSED should be used if no depth buffer is required for this pass.

----

[PackedInt32Array](class_packedint32array.md) **input_attachments** = `PackedInt32Array()` [🔗](class_rdframebufferpass.md)

- |void| **set_input_attachments**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_input_attachments**()

Used for multipass framebuffers (more than one render pass). Converts an attachment to an input. Make sure to also supply it properly in the [RDUniform](class_rduniform.md) for the uniform set.

----

[PackedInt32Array](class_packedint32array.md) **preserve_attachments** = `PackedInt32Array()` [🔗](class_rdframebufferpass.md)

- |void| **set_preserve_attachments**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_preserve_attachments**()

Attachments to preserve in this pass (otherwise they are erased).

----

[PackedInt32Array](class_packedint32array.md) **resolve_attachments** = `PackedInt32Array()` [🔗](class_rdframebufferpass.md)

- |void| **set_resolve_attachments**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_resolve_attachments**()

If the color attachments are multisampled, non-multisampled resolve attachments can be provided.

