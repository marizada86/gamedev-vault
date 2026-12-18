---
title: "AudioStreamMicrophone"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreammicrophone.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreammicrophone.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreammicrophone.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2cca67fbc32afb609067fb9863fef8998b3f2c089f2db5369d11abefcca894d1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamMicrophone

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plays real-time audio input data.

## Description

When used directly in an [AudioStreamPlayer](class_audiostreamplayer.md) node, **AudioStreamMicrophone** plays back microphone input in real-time. This can be used in conjunction with [AudioEffectCapture](class_audioeffectcapture.md) to process the data or save it.

**Note:** [ProjectSettings.audio/driver/enable_input](class_projectsettings.md) must be `true` for audio input to work. See also that setting's description for caveats related to permissions and operating system privacy settings.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Recording with microphone](../tutorials/audio/recording_with_microphone.md)

- [Audio Mic Record Demo](https://github.com/godotengine/godot-demo-projects/tree/master/audio/mic_record)
