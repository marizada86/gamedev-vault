---
title: "AudioEffectLowPassFilter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectlowpassfilter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectlowpassfilter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectlowpassfilter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f607f3978597c75576a8b7d7314590ba91e8714b5127eece08337967094baec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectLowPassFilter

**Inherits:** [AudioEffectFilter](class_audioeffectfilter.md) **<** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a low-pass filter to an audio bus.

## Description

A "low-pass" filter attenuates frequencies higher than [AudioEffectFilter.cutoff_hz](class_audioeffectfilter.md) and allows lower frequencies to pass unchanged.

This filter can be used to muffle sounds.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)
