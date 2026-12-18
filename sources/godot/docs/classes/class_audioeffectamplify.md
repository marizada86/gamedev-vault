---
title: "AudioEffectAmplify"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectamplify.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectamplify.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectamplify.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b2b028853a183dd7fbb60645ce5d102f39d803e981ef51f68884b8625017eef2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectAmplify

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a volume manipulation audio effect to an audio bus.

## Description

Increases or decreases the volume being routed through the audio bus.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [volume_db](class_audioeffectamplify.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [volume_linear](class_audioeffectamplify.md) |  |

----

## Property Descriptions

[float](class_float.md) **volume_db** = `0.0` [🔗](class_audioeffectamplify.md)

- |void| **set_volume_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_db**()

Amount of amplification in dB. Positive values make the sound louder, negative values make it quieter. Value can range from -80 to 24.

----

[float](class_float.md) **volume_linear** [🔗](class_audioeffectamplify.md)

- |void| **set_volume_linear**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_linear**()

Amount of amplification as a linear value.

**Note:** This member modifies [volume_db](class_audioeffectamplify.md) for convenience. The returned value is equivalent to the result of [@GlobalScope.db_to_linear()](class_@globalscope.md) on [volume_db](class_audioeffectamplify.md). Setting this member is equivalent to setting [volume_db](class_audioeffectamplify.md) to the result of [@GlobalScope.linear_to_db()](class_@globalscope.md) on a value.
