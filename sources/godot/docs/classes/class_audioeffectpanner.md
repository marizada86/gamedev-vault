---
title: "AudioEffectPanner"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectpanner.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectpanner.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectpanner.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8681d69281a24bdbb3094806b8764ad1c650b55531bfa8f72fe1fbb68c5f2880
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectPanner

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a panner audio effect to an audio bus.

Pans the sound left or right.

## Description

Determines how much of the audio signal is sent to the left and right channels. This helps with audio spatialization, giving sounds distinct places in a mix.

[AudioStreamPlayer2D](class_audiostreamplayer2d.md) and [AudioStreamPlayer3D](class_audiostreamplayer3d.md) handle panning automatically, following where the source of the sound is on the screen.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [pan](class_audioeffectpanner.md) | `0.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **pan** = `0.0` [🔗](class_audioeffectpanner.md)

- |void| **set_pan**(value\: [float](class_float.md))
- [float](class_float.md) **get_pan**()

Pan position. Negative values pan the sound to the left, positive pan to the right. Value can range from -1 to 1.
