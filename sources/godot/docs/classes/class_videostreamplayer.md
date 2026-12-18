---
title: "VideoStreamPlayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_videostreamplayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_videostreamplayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_videostreamplayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 961f757e8f6ee750385fac661ecb08852ae28185886775e4c940b438911b9da9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VideoStreamPlayer

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control used for video playback.

## Description

A control used for playback of [VideoStream](class_videostream.md) resources.

Supported video formats are [Ogg Theora](https://www.theora.org/) (`.ogv`, [VideoStreamTheora](class_videostreamtheora.md)) and any format exposed via a GDExtension plugin.

**Warning:** On Web, video playback *will* perform poorly due to missing architecture-specific assembly optimizations.

## Tutorials

- [Playing videos](../tutorials/animation/playing_videos.md)

## Properties

| [int](class_int.md) | [audio_track](class_videostreamplayer.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [autoplay](class_videostreamplayer.md) | `false` |
| [int](class_int.md) | [buffering_msec](class_videostreamplayer.md) | `500` |
| [StringName](class_stringname.md) | [bus](class_videostreamplayer.md) | `&"Master"` |
| [bool](class_bool.md) | [expand](class_videostreamplayer.md) | `false` |
| [bool](class_bool.md) | [loop](class_videostreamplayer.md) | `false` |
| [bool](class_bool.md) | [paused](class_videostreamplayer.md) | `false` |
| [float](class_float.md) | [speed_scale](class_videostreamplayer.md) | `1.0` |
| [VideoStream](class_videostream.md) | [stream](class_videostreamplayer.md) |  |
| [float](class_float.md) | [stream_position](class_videostreamplayer.md) |  |
| [float](class_float.md) | [volume](class_videostreamplayer.md) |  |
| [float](class_float.md) | [volume_db](class_videostreamplayer.md) | `0.0` |

## Methods

| [float](class_float.md) | [get_stream_length](class_videostreamplayer.md)() \|const\| |
| --- | --- |
| [String](class_string.md) | [get_stream_name](class_videostreamplayer.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_video_texture](class_videostreamplayer.md)() \|const\| |
| [bool](class_bool.md) | [is_playing](class_videostreamplayer.md)() \|const\| |
| \|void\| | [play](class_videostreamplayer.md)() |
| \|void\| | [stop](class_videostreamplayer.md)() |

----

## Signals

**finished**() [🔗](class_videostreamplayer.md)

Emitted when playback is finished.

----

## Property Descriptions

[int](class_int.md) **audio_track** = `0` [🔗](class_videostreamplayer.md)

- |void| **set_audio_track**(value\: [int](class_int.md))
- [int](class_int.md) **get_audio_track**()

The embedded audio track to play.

----

[bool](class_bool.md) **autoplay** = `false` [🔗](class_videostreamplayer.md)

- |void| **set_autoplay**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_autoplay**()

If `true`, playback starts when the scene loads.

----

[int](class_int.md) **buffering_msec** = `500` [🔗](class_videostreamplayer.md)

- |void| **set_buffering_msec**(value\: [int](class_int.md))
- [int](class_int.md) **get_buffering_msec**()

Amount of time in milliseconds to store in buffer while playing.

----

[StringName](class_stringname.md) **bus** = `&"Master"` [🔗](class_videostreamplayer.md)

- |void| **set_bus**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_bus**()

Audio bus to use for sound playback.

----

[bool](class_bool.md) **expand** = `false` [🔗](class_videostreamplayer.md)

- |void| **set_expand**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_expand**()

If `true`, the video scales to the control size. Otherwise, the control minimum size will be automatically adjusted to match the video stream's dimensions.

----

[bool](class_bool.md) **loop** = `false` [🔗](class_videostreamplayer.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, the video restarts when it reaches its end.

----

[bool](class_bool.md) **paused** = `false` [🔗](class_videostreamplayer.md)

- |void| **set_paused**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_paused**()

If `true`, the video is paused.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_videostreamplayer.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

The stream's current speed scale. `1.0` is the normal speed, while `2.0` is double speed and `0.5` is half speed. A speed scale of `0.0` pauses the video, similar to setting [paused](class_videostreamplayer.md) to `true`.

----

[VideoStream](class_videostream.md) **stream** [🔗](class_videostreamplayer.md)

- |void| **set_stream**(value\: [VideoStream](class_videostream.md))
- [VideoStream](class_videostream.md) **get_stream**()

The assigned video stream. See description for supported formats.

----

[float](class_float.md) **stream_position** [🔗](class_videostreamplayer.md)

- |void| **set_stream_position**(value\: [float](class_float.md))
- [float](class_float.md) **get_stream_position**()

The current position of the stream, in seconds.

----

[float](class_float.md) **volume** [🔗](class_videostreamplayer.md)

- |void| **set_volume**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume**()

Audio volume as a linear value.

----

[float](class_float.md) **volume_db** = `0.0` [🔗](class_videostreamplayer.md)

- |void| **set_volume_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_db**()

Audio volume in dB.

----

## Method Descriptions

[float](class_float.md) **get_stream_length**() |const| [🔗](class_videostreamplayer.md)

The length of the current stream, in seconds.

----

[String](class_string.md) **get_stream_name**() |const| [🔗](class_videostreamplayer.md)

Returns the video stream's name, or `"<No Stream>"` if no video stream is assigned.

----

[Texture2D](class_texture2d.md) **get_video_texture**() |const| [🔗](class_videostreamplayer.md)

Returns the video playback texture.

The texture will be continually updated as the video plays, so call [Texture2D.get_image()](class_texture2d.md) to get a still frame.

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_videostreamplayer.md)

Returns `true` if the video is playing.

**Note:** The video is still considered playing if paused during playback.

----

|void| **play**() [🔗](class_videostreamplayer.md)

Starts the video playback from the beginning, unless the video is already playing.

**Note:** If the video is paused, this will not unpause the video.

----

|void| **stop**() [🔗](class_videostreamplayer.md)

Stops the video playback and sets the stream position to 0.

**Note:** Although the stream position will be set to 0, the first frame of the video stream won't become the current frame.
