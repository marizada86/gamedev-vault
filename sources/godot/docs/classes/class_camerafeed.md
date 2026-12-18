---
title: "CameraFeed"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_camerafeed.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_camerafeed.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_camerafeed.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 69d59e7d28cb5531ea375b416a8e71d3441729acd879ca7b190c5875e134f9df
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CameraFeed

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A camera feed gives you access to a single physical camera attached to your device.

## Description

A camera feed gives you access to a single physical camera attached to your device. When enabled, Godot will start capturing frames from the camera which can then be used. See also [CameraServer](class_cameraserver.md).

**Note:** Many cameras will return YCbCr images which are split into two textures and need to be combined in a shader. Godot does this automatically for you if you set the environment to show the camera image in the background.

**Note:** This class is currently only implemented on Linux, Android, macOS, and iOS. On other platforms no **CameraFeed**s will be available. To get a **CameraFeed** on iOS, enable [EditorExportPlatformIOS.modules/camera](class_editorexportplatformios.md).

## Properties

| [bool](class_bool.md) | [feed_is_active](class_camerafeed.md) | `false` |
| --- | --- | --- |
| [Transform2D](class_transform2d.md) | [feed_transform](class_camerafeed.md) | `Transform2D(1, 0, 0, -1, 0, 1)` |
| [Array](class_array.md) | [formats](class_camerafeed.md) | `[]` |

## Methods

| [bool](class_bool.md) | [_activate_feed](class_camerafeed.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_deactivate_feed](class_camerafeed.md)() \|virtual\| |
| [Array](class_array.md) | [_get_formats](class_camerafeed.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_set_format](class_camerafeed.md)(index\: [int](class_int.md), parameters\: [Dictionary](class_dictionary.md)) \|virtual\| |
| [FeedDataType](class_camerafeed.md) | [get_datatype](class_camerafeed.md)() \|const\| |
| [int](class_int.md) | [get_id](class_camerafeed.md)() \|const\| |
| [String](class_string.md) | [get_name](class_camerafeed.md)() \|const\| |
| [FeedPosition](class_camerafeed.md) | [get_position](class_camerafeed.md)() \|const\| |
| [int](class_int.md) | [get_texture_tex_id](class_camerafeed.md)(feed_image_type\: [FeedImage](class_cameraserver.md)) |
| \|void\| | [set_external](class_camerafeed.md)(width\: [int](class_int.md), height\: [int](class_int.md)) |
| [bool](class_bool.md) | [set_format](class_camerafeed.md)(index\: [int](class_int.md), parameters\: [Dictionary](class_dictionary.md)) |
| \|void\| | [set_name](class_camerafeed.md)(name\: [String](class_string.md)) |
| \|void\| | [set_position](class_camerafeed.md)(position\: [FeedPosition](class_camerafeed.md)) |
| \|void\| | [set_rgb_image](class_camerafeed.md)(rgb_image\: [Image](class_image.md)) |
| \|void\| | [set_ycbcr_image](class_camerafeed.md)(ycbcr_image\: [Image](class_image.md)) |
| \|void\| | [set_ycbcr_images](class_camerafeed.md)(y_image\: [Image](class_image.md), cbcr_image\: [Image](class_image.md)) |

----

## Signals

**format_changed**() [🔗](class_camerafeed.md)

Emitted when the format has changed.

----

**frame_changed**() [🔗](class_camerafeed.md)

Emitted when a new frame is available.

----

## Enumerations

enum **FeedDataType**: [🔗](class_camerafeed.md)

[FeedDataType](class_camerafeed.md) **FEED_NOIMAGE** = `0`

No image set for the feed.

[FeedDataType](class_camerafeed.md) **FEED_RGB** = `1`

Feed supplies RGB images.

[FeedDataType](class_camerafeed.md) **FEED_YCBCR** = `2`

Feed supplies YCbCr images that need to be converted to RGB.

[FeedDataType](class_camerafeed.md) **FEED_YCBCR_SEP** = `3`

Feed supplies separate Y and CbCr images that need to be combined and converted to RGB.

[FeedDataType](class_camerafeed.md) **FEED_EXTERNAL** = `4`

Feed supplies external image.

----

enum **FeedPosition**: [🔗](class_camerafeed.md)

[FeedPosition](class_camerafeed.md) **FEED_UNSPECIFIED** = `0`

Unspecified position.

[FeedPosition](class_camerafeed.md) **FEED_FRONT** = `1`

Camera is mounted at the front of the device.

[FeedPosition](class_camerafeed.md) **FEED_BACK** = `2`

Camera is mounted at the back of the device.

----

## Property Descriptions

[bool](class_bool.md) **feed_is_active** = `false` [🔗](class_camerafeed.md)

- |void| **set_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_active**()

If `true`, the feed is active.

----

[Transform2D](class_transform2d.md) **feed_transform** = `Transform2D(1, 0, 0, -1, 0, 1)` [🔗](class_camerafeed.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The transform applied to the camera's image.

----

[Array](class_array.md) **formats** = `[]` [🔗](class_camerafeed.md)

- [Array](class_array.md) **get_formats**()

Formats supported by the feed. Each entry is a [Dictionary](class_dictionary.md) describing format parameters.

----

## Method Descriptions

[bool](class_bool.md) **_activate_feed**() |virtual| [🔗](class_camerafeed.md)

Called when the camera feed is activated.

----

|void| **_deactivate_feed**() |virtual| [🔗](class_camerafeed.md)

Called when the camera feed is deactivated.

----

[Array](class_array.md) **_get_formats**() |virtual| |const| [🔗](class_camerafeed.md)

Override this method to define supported formats of the camera feed.

----

[bool](class_bool.md) **_set_format**(index\: [int](class_int.md), parameters\: [Dictionary](class_dictionary.md)) |virtual| [🔗](class_camerafeed.md)

Override this method to set the format of the camera feed.

----

[FeedDataType](class_camerafeed.md) **get_datatype**() |const| [🔗](class_camerafeed.md)

Returns feed image data type.

----

[int](class_int.md) **get_id**() |const| [🔗](class_camerafeed.md)

Returns the unique ID for this feed.

----

[String](class_string.md) **get_name**() |const| [🔗](class_camerafeed.md)

Returns the camera's name.

----

[FeedPosition](class_camerafeed.md) **get_position**() |const| [🔗](class_camerafeed.md)

Returns the position of camera on the device.

----

[int](class_int.md) **get_texture_tex_id**(feed_image_type\: [FeedImage](class_cameraserver.md)) [🔗](class_camerafeed.md)

Returns the texture backend ID (usable by some external libraries that need a handle to a texture to write data).

----

|void| **set_external**(width\: [int](class_int.md), height\: [int](class_int.md)) [🔗](class_camerafeed.md)

Sets the feed as external feed provided by another library.

----

[bool](class_bool.md) **set_format**(index\: [int](class_int.md), parameters\: [Dictionary](class_dictionary.md)) [🔗](class_camerafeed.md)

Sets the feed format parameters for the given `index` in the [formats](class_camerafeed.md) array. Returns `true` on success. By default, the YUYV encoded stream is transformed to [FEED_RGB](class_camerafeed.md). The YUYV encoded stream output format can be changed by setting `parameters`'s `output` entry to one of the following:

- `"separate"` will result in [FEED_YCBCR_SEP](class_camerafeed.md);

- `"grayscale"` will result in desaturated [FEED_RGB](class_camerafeed.md);

- `"copy"` will result in [FEED_YCBCR](class_camerafeed.md).

----

|void| **set_name**(name\: [String](class_string.md)) [🔗](class_camerafeed.md)

Sets the camera's name.

----

|void| **set_position**(position\: [FeedPosition](class_camerafeed.md)) [🔗](class_camerafeed.md)

Sets the position of this camera.

----

|void| **set_rgb_image**(rgb_image\: [Image](class_image.md)) [🔗](class_camerafeed.md)

Sets RGB image for this feed.

----

|void| **set_ycbcr_image**(ycbcr_image\: [Image](class_image.md)) [🔗](class_camerafeed.md)

Sets YCbCr image for this feed.

----

|void| **set_ycbcr_images**(y_image\: [Image](class_image.md), cbcr_image\: [Image](class_image.md)) [🔗](class_camerafeed.md)

Sets Y and CbCr images for this feed.
