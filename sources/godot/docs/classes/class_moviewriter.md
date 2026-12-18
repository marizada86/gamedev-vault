---
title: "MovieWriter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_moviewriter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_moviewriter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_moviewriter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c4da7817575c4395eed5fa35e9404f765da1b232e5e607c27291ee51b2986840
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MovieWriter

**Inherits:** [Object](class_object.md)

Abstract class for non-real-time video recording encoders.

## Description

Godot can record videos with non-real-time simulation. Like the `--fixed-fps` [command line argument](../tutorials/editor/command_line_tutorial.md), this forces the reported `delta` in [Node._process()](class_node.md) functions to be identical across frames, regardless of how long it actually took to render the frame. This can be used to record high-quality videos with perfect frame pacing regardless of your hardware's capabilities.

Godot has 3 built-in **MovieWriter**s:

- OGV container with Theora for video and Vorbis for audio (`.ogv` file extension). Lossy compression, medium file sizes, fast encoding. The lossy compression quality can be adjusted by changing [ProjectSettings.editor/movie_writer/video_quality](class_projectsettings.md) and [ProjectSettings.editor/movie_writer/ogv/audio_quality](class_projectsettings.md). The resulting file can be viewed in Godot with [VideoStreamPlayer](class_videostreamplayer.md) and most video players, but not web browsers as they don't support Theora.

- AVI container with MJPEG for video and uncompressed audio (`.avi` file extension). Lossy compression, medium file sizes, fast encoding. The lossy compression quality can be adjusted by changing [ProjectSettings.editor/movie_writer/video_quality](class_projectsettings.md). The resulting file can be viewed in most video players, but it must be converted to another format for viewing on the web or by Godot with [VideoStreamPlayer](class_videostreamplayer.md). MJPEG does not support transparency. AVI output is currently limited to a file of 4 GB in size at most.

- PNG image sequence for video and WAV for audio (`.png` file extension). Lossless compression, large file sizes, slow encoding. Designed to be encoded to a video file with another tool such as [FFmpeg](https://ffmpeg.org/) after recording. Transparency is currently not supported, even if the root viewport is set to be transparent.

If you need to encode to a different format or pipe a stream through third-party software, you can extend the **MovieWriter** class to create your own movie writers. This should typically be done using GDExtension for performance reasons.

**Editor usage:** A default movie file path can be specified in [ProjectSettings.editor/movie_writer/movie_file](class_projectsettings.md). Alternatively, for running single scenes, a `movie_file` metadata can be added to the root node, specifying the path to a movie file that will be used when recording that scene. Once a path is set, click the video reel icon in the top-right corner of the editor to enable Movie Maker mode, then run any scene as usual. The engine will start recording as soon as the splash screen is finished, and it will only stop recording when the engine quits. Click the video reel icon again to disable Movie Maker mode. Note that toggling Movie Maker mode does not affect project instances that are already running.

**Note:** MovieWriter is available for use in both the editor and exported projects, but it is *not* designed for use by end users to record videos while playing. Players wishing to record gameplay videos should install tools such as [OBS Studio](https://obsproject.com/) or [SimpleScreenRecorder](https://www.maartenbaert.be/simplescreenrecorder/) instead.

**Note:** MJPEG support (`.avi` file extension) depends on the `jpg` module being enabled at compile time (default behavior).

**Note:** OGV support (`.ogv` file extension) depends on the `theora` module being enabled at compile time (default behavior). Theora compression is only available in editor binaries.

## Methods

| [int](class_int.md) | [_get_audio_mix_rate](class_moviewriter.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [SpeakerMode](class_audioserver.md) | [_get_audio_speaker_mode](class_moviewriter.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_supported_extensions](class_moviewriter.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_handles_file](class_moviewriter.md)(path\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_write_begin](class_moviewriter.md)(movie_size\: [Vector2i](class_vector2i.md), fps\: [int](class_int.md), base_path\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_write_end](class_moviewriter.md)() \|virtual\| \|required\| |
| [Error](class_@globalscope.md) | [_write_frame](class_moviewriter.md)(frame_image\: [Image](class_image.md), audio_frame_block\: `const int32_t*`) \|virtual\| \|required\| |
| \|void\| | [add_writer](class_moviewriter.md)(writer\: [MovieWriter](class_moviewriter.md)) \|static\| |

----

## Method Descriptions

[int](class_int.md) **_get_audio_mix_rate**() |virtual| |required| |const| [🔗](class_moviewriter.md)

Called when the audio sample rate used for recording the audio is requested by the engine. The value returned must be specified in Hz. Defaults to 48000 Hz if [_get_audio_mix_rate()](class_moviewriter.md) is not overridden.

----

[SpeakerMode](class_audioserver.md) **_get_audio_speaker_mode**() |virtual| |required| |const| [🔗](class_moviewriter.md)

Called when the audio speaker mode used for recording the audio is requested by the engine. This can affect the number of output channels in the resulting audio file/stream. Defaults to [AudioServer.SPEAKER_MODE_STEREO](class_audioserver.md) if [_get_audio_speaker_mode()](class_moviewriter.md) is not overridden.

----

[PackedStringArray](class_packedstringarray.md) **_get_supported_extensions**() |virtual| |required| |const| [🔗](class_moviewriter.md)

Returns the list of supported filename extensions for movies written with this **MovieWriter**.

----

[bool](class_bool.md) **_handles_file**(path\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_moviewriter.md)

Called when the engine determines whether this **MovieWriter** is able to handle the file at `path`. Must return `true` if this **MovieWriter** is able to handle the given file path, `false` otherwise. Typically, [_handles_file()](class_moviewriter.md) is overridden as follows to allow the user to record a file at any path with a given file extension:

```
func _handles_file(path):
    # Allows specifying an output file with a `.mkv` file extension (case-insensitive),
    # either in the Project Settings or with the `--write-movie <path>` command line argument.
    return path.get_extension().to_lower() == "mkv"
```

----

[Error](class_@globalscope.md) **_write_begin**(movie_size\: [Vector2i](class_vector2i.md), fps\: [int](class_int.md), base_path\: [String](class_string.md)) |virtual| |required| [🔗](class_moviewriter.md)

Called once before the engine starts writing video and audio data. `movie_size` is the width and height of the video to save. `fps` is the number of frames per second specified in the project settings or using the `--fixed-fps <fps>` [command line argument](../tutorials/editor/command_line_tutorial.md).

----

|void| **_write_end**() |virtual| |required| [🔗](class_moviewriter.md)

Called when the engine finishes writing. This occurs when the engine quits by pressing the window manager's close button, or when [SceneTree.quit()](class_scenetree.md) is called.

**Note:** Pressing `Ctrl + C` on the terminal running the editor/project does *not* result in [_write_end()](class_moviewriter.md) being called.

----

[Error](class_@globalscope.md) **_write_frame**(frame_image\: [Image](class_image.md), audio_frame_block\: `const int32_t*`) |virtual| |required| [🔗](class_moviewriter.md)

Called at the end of every rendered frame. The `frame_image` and `audio_frame_block` function arguments should be written to.

----

|void| **add_writer**(writer\: [MovieWriter](class_moviewriter.md)) |static| [🔗](class_moviewriter.md)

Adds a writer to be usable by the engine. The supported file extensions can be set by overriding [_handles_file()](class_moviewriter.md).

**Note:** [add_writer()](class_moviewriter.md) must be called early enough in the engine initialization to work, as movie writing is designed to start at the same time as the rest of the engine.
