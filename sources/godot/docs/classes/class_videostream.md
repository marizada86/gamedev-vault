---
title: "VideoStream"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_videostream.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_videostream.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_videostream.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1fb1c9452dc3038ad5fcc2160b61ab55eec8b6607b875735512e998b61e7c71
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VideoStream

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VideoStreamTheora](class_videostreamtheora.md)

Base resource for video streams.

## Description

Base resource type for all video streams. Classes that derive from **VideoStream** can all be used as resource types to play back videos in [VideoStreamPlayer](class_videostreamplayer.md).

## Tutorials

- [Playing videos](../tutorials/animation/playing_videos.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [String](class_string.md) | [file](class_videostream.md) | `""` |
| --- | --- | --- |

## Methods

| [VideoStreamPlayback](class_videostreamplayback.md) | [_instantiate_playback](class_videostream.md)() \|virtual\| \|required\| |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **file** = `""` [🔗](class_videostream.md)

- |void| **set_file**(value\: [String](class_string.md))
- [String](class_string.md) **get_file**()

The video file path or URI that this **VideoStream** resource handles.

For [VideoStreamTheora](class_videostreamtheora.md), this filename should be an Ogg Theora video file with the `.ogv` extension.

----

## Method Descriptions

[VideoStreamPlayback](class_videostreamplayback.md) **_instantiate_playback**() |virtual| |required| [🔗](class_videostream.md)

Called when the video starts playing, to initialize and return a subclass of [VideoStreamPlayback](class_videostreamplayback.md).
