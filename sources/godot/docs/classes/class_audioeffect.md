---
title: "AudioEffect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2d23e5b3e82df3daf1d89f6d21c8b40b3d5e5fa6ed4d0bafa05433b23b543e55
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffect

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioEffectAmplify](class_audioeffectamplify.md), [AudioEffectCapture](class_audioeffectcapture.md), [AudioEffectChorus](class_audioeffectchorus.md), [AudioEffectCompressor](class_audioeffectcompressor.md), [AudioEffectDelay](class_audioeffectdelay.md), [AudioEffectDistortion](class_audioeffectdistortion.md), [AudioEffectEQ](class_audioeffecteq.md), [AudioEffectFilter](class_audioeffectfilter.md), [AudioEffectHardLimiter](class_audioeffecthardlimiter.md), [AudioEffectLimiter](class_audioeffectlimiter.md), [AudioEffectPanner](class_audioeffectpanner.md), [AudioEffectPhaser](class_audioeffectphaser.md), [AudioEffectPitchShift](class_audioeffectpitchshift.md), [AudioEffectRecord](class_audioeffectrecord.md), [AudioEffectReverb](class_audioeffectreverb.md), [AudioEffectSpectrumAnalyzer](class_audioeffectspectrumanalyzer.md), [AudioEffectStereoEnhance](class_audioeffectstereoenhance.md)

Base class for audio effect resources.

## Description

The base [Resource](class_resource.md) for every audio effect. In the editor, an audio effect can be added to the current bus layout through the Audio panel. At run-time, it is also possible to manipulate audio effects through [AudioServer.add_bus_effect()](class_audioserver.md), [AudioServer.remove_bus_effect()](class_audioserver.md), and [AudioServer.get_bus_effect()](class_audioserver.md).

When applied on a bus, an audio effect creates a corresponding [AudioEffectInstance](class_audioeffectinstance.md). The instance is directly responsible for manipulating sound, based on the original audio effect's properties.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

- [Audio Microphone Record Demo](https://store.godotengine.org/asset/godot-foundation/audio-mic-record-demo/)

## Methods

| [AudioEffectInstance](class_audioeffectinstance.md) | [_instantiate](class_audioeffect.md)() \|virtual\| \|required\| |
| --- | --- |

----

## Method Descriptions

[AudioEffectInstance](class_audioeffectinstance.md) **_instantiate**() |virtual| |required| [🔗](class_audioeffect.md)

Override this method to customize the [AudioEffectInstance](class_audioeffectinstance.md) created when this effect is applied on a bus in the editor's Audio panel, or through [AudioServer.add_bus_effect()](class_audioserver.md).

```
extends AudioEffect

@export var strength = 4.0

func _instantiate():
    var effect = CustomAudioEffectInstance.new()
    effect.base = self

    return effect
```

**Note:** It is recommended to keep a reference to the original **AudioEffect** in the new instance. Depending on the implementation this allows the effect instance to listen for changes at run-time and be modified accordingly.
