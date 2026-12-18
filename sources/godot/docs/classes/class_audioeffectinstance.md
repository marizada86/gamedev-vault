---
title: "AudioEffectInstance"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectinstance.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectinstance.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectinstance.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4494595dc70ae240147402013d88abb5c8e9bc3318a833b5b2a8f5dfd05ef76
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectInstance

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioEffectSpectrumAnalyzerInstance](class_audioeffectspectrumanalyzerinstance.md)

Manipulates the audio it receives for a given effect.

## Description

An audio effect instance manipulates the audio it receives for a given effect. This instance is automatically created by an [AudioEffect](class_audioeffect.md) when it is added to a bus, and should usually not be created directly. If necessary, it can be fetched at run-time with [AudioServer.get_bus_effect_instance()](class_audioserver.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Methods

| \|void\| | [_process](class_audioeffectinstance.md)(src_buffer\: `const AudioFrame*`, r_dst_buffer\: `AudioFrame*`, frame_count\: [int](class_int.md)) \|virtual\| \|required\| |
| --- | --- |
| [bool](class_bool.md) | [_process_silence](class_audioeffectinstance.md)() \|virtual\| \|const\| |

----

## Method Descriptions

|void| **_process**(src_buffer\: `const AudioFrame*`, r_dst_buffer\: `AudioFrame*`, frame_count\: [int](class_int.md)) |virtual| |required| [🔗](class_audioeffectinstance.md)

Called by the [AudioServer](class_audioserver.md) to process this effect. When [_process_silence()](class_audioeffectinstance.md) is not overridden or it returns `false`, this method is called only when the bus is active.

**Note:** It is not useful to override this method in GDScript or C#. Only GDExtension can take advantage of it.

----

[bool](class_bool.md) **_process_silence**() |virtual| |const| [🔗](class_audioeffectinstance.md)

Override this method to customize the processing behavior of this effect instance.

Should return `true` to force the [AudioServer](class_audioserver.md) to always call [_process()](class_audioeffectinstance.md), even if the bus has been muted or cannot otherwise be heard.
