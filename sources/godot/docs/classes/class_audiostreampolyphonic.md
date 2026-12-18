---
title: "AudioStreamPolyphonic"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreampolyphonic.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreampolyphonic.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreampolyphonic.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 590203fe841cc85d427c99628ba9be8e04f8bce782920dc543f2bebe1a735ce5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPolyphonic

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

AudioStream that lets the user play custom streams at any time from code, simultaneously using a single player.

## Description

AudioStream that lets the user play custom streams at any time from code, simultaneously using a single player.

Playback control is done via the [AudioStreamPlaybackPolyphonic](class_audiostreamplaybackpolyphonic.md) instance set inside the player, which can be obtained via [AudioStreamPlayer.get_stream_playback()](class_audiostreamplayer.md), [AudioStreamPlayer2D.get_stream_playback()](class_audiostreamplayer2d.md) or [AudioStreamPlayer3D.get_stream_playback()](class_audiostreamplayer3d.md) methods. Obtaining the playback instance is only valid after the `stream` property is set as an **AudioStreamPolyphonic** in those players.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [int](class_int.md) | [polyphony](class_audiostreampolyphonic.md) | `32` |
| --- | --- | --- |

----

## Property Descriptions

[int](class_int.md) **polyphony** = `32` [🔗](class_audiostreampolyphonic.md)

- |void| **set_polyphony**(value\: [int](class_int.md))
- [int](class_int.md) **get_polyphony**()

Maximum amount of simultaneous streams that can be played.
