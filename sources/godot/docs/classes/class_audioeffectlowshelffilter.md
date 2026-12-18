---
title: "AudioEffectLowShelfFilter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectlowshelffilter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectlowshelffilter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectlowshelffilter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd8a211e9c4a91d1c602572852fac2c79acad6ca15dfdee8e42f35a5e571ce78
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectLowShelfFilter

**Inherits:** [AudioEffectFilter](class_audioeffectfilter.md) **<** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a low-shelf filter to an audio bus.

## Description

A "low-shelf" filter controls the gain of all frequencies below [AudioEffectFilter.cutoff_hz](class_audioeffectfilter.md).

This filter can be used to adjust the "strength" of a sound, by increasing or decreasing its low-end.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)
