---
title: "OggPacketSequence"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_oggpacketsequence.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_oggpacketsequence.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_oggpacketsequence.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 73d5545a4a42293e95f8ee1b312ac6ffbce34d85ebe3cccc1bb6ba25d70bb59e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OggPacketSequence

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A sequence of Ogg packets.

## Description

A sequence of Ogg packets.

## Properties

| [PackedInt64Array](class_packedint64array.md) | [granule_positions](class_oggpacketsequence.md) | `PackedInt64Array()` |
| --- | --- | --- |
| [Array](class_array.md)\[[Array](class_array.md)\] | [packet_data](class_oggpacketsequence.md) | `[]` |
| [float](class_float.md) | [sampling_rate](class_oggpacketsequence.md) | `0.0` |

## Methods

| [float](class_float.md) | [get_length](class_oggpacketsequence.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[PackedInt64Array](class_packedint64array.md) **granule_positions** = `PackedInt64Array()` [🔗](class_oggpacketsequence.md)

- |void| **set_packet_granule_positions**(value\: [PackedInt64Array](class_packedint64array.md))
- [PackedInt64Array](class_packedint64array.md) **get_packet_granule_positions**()

Contains the granule positions for each page in this packet sequence.

----

[Array](class_array.md)\[[Array](class_array.md)\] **packet_data** = `[]` [🔗](class_oggpacketsequence.md)

- |void| **set_packet_data**(value\: [Array](class_array.md)\[[Array](class_array.md)\])
- [Array](class_array.md)\[[Array](class_array.md)\] **get_packet_data**()

Contains the raw packets that make up this OggPacketSequence.

----

[float](class_float.md) **sampling_rate** = `0.0` [🔗](class_oggpacketsequence.md)

- |void| **set_sampling_rate**(value\: [float](class_float.md))
- [float](class_float.md) **get_sampling_rate**()

Holds sample rate information about this sequence. Must be set by another class that actually understands the codec.

----

## Method Descriptions

[float](class_float.md) **get_length**() |const| [🔗](class_oggpacketsequence.md)

The length of this stream, in seconds.
