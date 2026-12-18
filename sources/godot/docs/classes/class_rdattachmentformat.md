---
title: "RDAttachmentFormat"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdattachmentformat.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdattachmentformat.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdattachmentformat.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 282398d0a4a01a4542727ddf05d317c39fa0b14f95e38fa1ac22269698dc8395
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDAttachmentFormat

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Attachment format (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [DataFormat](class_renderingdevice.md) | [format](class_rdattachmentformat.md) | `36` |
| --- | --- | --- |
| [TextureSamples](class_renderingdevice.md) | [samples](class_rdattachmentformat.md) | `0` |
| [int](class_int.md) | [usage_flags](class_rdattachmentformat.md) | `0` |

----

## Property Descriptions

[DataFormat](class_renderingdevice.md) **format** = `36` [🔗](class_rdattachmentformat.md)

- |void| **set_format**(value\: [DataFormat](class_renderingdevice.md))
- [DataFormat](class_renderingdevice.md) **get_format**()

The attachment's data format.

----

[TextureSamples](class_renderingdevice.md) **samples** = `0` [🔗](class_rdattachmentformat.md)

- |void| **set_samples**(value\: [TextureSamples](class_renderingdevice.md))
- [TextureSamples](class_renderingdevice.md) **get_samples**()

The number of samples used when sampling the attachment.

----

[int](class_int.md) **usage_flags** = `0` [🔗](class_rdattachmentformat.md)

- |void| **set_usage_flags**(value\: [int](class_int.md))
- [int](class_int.md) **get_usage_flags**()

The attachment's usage flags, which determine what can be done with it.
