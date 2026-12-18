---
title: "AudioStreamPlaybackInteractive"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplaybackinteractive.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplaybackinteractive.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplaybackinteractive.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d238a0bb53418bcc439e015a5fea414c2a9338d70c5d7ea0b2b1c56d811e902
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlaybackInteractive

**Inherits:** [AudioStreamPlayback](class_audiostreamplayback.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Playback component of [AudioStreamInteractive](class_audiostreaminteractive.md).

## Description

Playback component of [AudioStreamInteractive](class_audiostreaminteractive.md). Contains functions to change the currently played clip.

## Methods

| [int](class_int.md) | [get_current_clip_index](class_audiostreamplaybackinteractive.md)() \|const\| |
| --- | --- |
| \|void\| | [switch_to_clip](class_audiostreamplaybackinteractive.md)(clip_index\: [int](class_int.md)) |
| \|void\| | [switch_to_clip_by_name](class_audiostreamplaybackinteractive.md)(clip_name\: [StringName](class_stringname.md)) |

----

## Method Descriptions

[int](class_int.md) **get_current_clip_index**() |const| [🔗](class_audiostreamplaybackinteractive.md)

Return the index of the currently playing clip. You can use this to get the name of the currently playing clip with [AudioStreamInteractive.get_clip_name()](class_audiostreaminteractive.md).

**Example:** Get the currently playing clip name from inside an [AudioStreamPlayer](class_audiostreamplayer.md) node.

```gdscript
var playing_clip_name = stream.get_clip_name(get_stream_playback().get_current_clip_index())
```

----

|void| **switch_to_clip**(clip_index\: [int](class_int.md)) [🔗](class_audiostreamplaybackinteractive.md)

Switch to a clip (by index).

----

|void| **switch_to_clip_by_name**(clip_name\: [StringName](class_stringname.md)) [🔗](class_audiostreamplaybackinteractive.md)

Switch to a clip (by name).
