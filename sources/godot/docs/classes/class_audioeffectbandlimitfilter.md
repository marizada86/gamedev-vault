---
title: "AudioEffectBandLimitFilter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectbandlimitfilter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectbandlimitfilter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectbandlimitfilter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8848b25be2c5246c0170d59bfb281e8e6fb3c7d9bb93beca441c6e99319d1e9a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectBandLimitFilter

**Inherits:** [AudioEffectFilter](class_audioeffectfilter.md) **<** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a band-limit filter to an audio bus.

## Description

A "band-limit" filter attenuates the frequencies at [AudioEffectFilter.cutoff_hz](class_audioeffectfilter.md), and allows frequencies outside the frequency threshold to pass unchanged. It is a wider and weaker version of [AudioEffectNotchFilter](class_audioeffectnotchfilter.md), and is the opposite of [AudioEffectBandPassFilter](class_audioeffectbandpassfilter.md).

This filter can be used to give more room for other sounds to play at that frequency.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)
