---
title: "AudioEffectNotchFilter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectnotchfilter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectnotchfilter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectnotchfilter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: db8c74cf993535e983f59dedea170c99cb51fb4f164dccc6d2856b0423801d9f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectNotchFilter

**Inherits:** [AudioEffectFilter](class_audioeffectfilter.md) **<** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a notch filter to an audio bus.

## Description

A "notch" filter attenuates frequencies at [AudioEffectFilter.cutoff_hz](class_audioeffectfilter.md) and allows frequencies outside the frequency threshold to pass unchanged. It is a narrower and stronger version of [AudioEffectBandLimitFilter](class_audioeffectbandlimitfilter.md), and is the opposite of [AudioEffectBandPassFilter](class_audioeffectbandpassfilter.md).

This filter can be used to give more room for other sounds to play at that frequency. Because of how much it attenuates frequencies, it can also be used to completely remove undesired frequencies.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)
