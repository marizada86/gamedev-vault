---
title: "AudioEffectEQ"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffecteq.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffecteq.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffecteq.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b67547a35bab1ca7215d5d5fe295d14f2fcacd803ec56bec174929e97bda4b2a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectEQ

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioEffectEQ10](class_audioeffecteq10.md), [AudioEffectEQ21](class_audioeffecteq21.md), [AudioEffectEQ6](class_audioeffecteq6.md)

Base class for audio equalizers (EQ). Gives you control over frequencies.

Use it to create a custom equalizer if [AudioEffectEQ6](class_audioeffecteq6.md), [AudioEffectEQ10](class_audioeffecteq10.md), or [AudioEffectEQ21](class_audioeffecteq21.md) don't fit your needs.

## Description

An "equalizer" gives you control over the gain of frequencies in the entire spectrum, by allowing their adjustment through bands. A band is a point in the frequency spectrum, and each band means a division of the spectrum that can be adjusted.

Use equalizers to compensate for existing deficiencies in the audio, make room for other elements, or remove undesirable frequencies. AudioEffectEQs are useful on the Master bus to balance the entire mix or give it more character. They are also useful when a game is run on a mobile device, to adjust the mix to that kind of speakers (it can be disabled when headphones are plugged in).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Methods

| [int](class_int.md) | [get_band_count](class_audioeffecteq.md)() \|const\| |
| --- | --- |
| [float](class_float.md) | [get_band_gain_db](class_audioeffecteq.md)(band_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_band_gain_db](class_audioeffecteq.md)(band_idx\: [int](class_int.md), volume_db\: [float](class_float.md)) |

----

## Method Descriptions

[int](class_int.md) **get_band_count**() |const| [🔗](class_audioeffecteq.md)

Returns the number of bands of the equalizer.

----

[float](class_float.md) **get_band_gain_db**(band_idx\: [int](class_int.md)) |const| [🔗](class_audioeffecteq.md)

Returns the band's gain at the specified index, in dB.

----

|void| **set_band_gain_db**(band_idx\: [int](class_int.md), volume_db\: [float](class_float.md)) [🔗](class_audioeffecteq.md)

Sets band's gain at the specified index, in dB.
