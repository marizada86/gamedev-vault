---
title: "CameraServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cameraserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cameraserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cameraserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f54ec7af4c7c09b61e4116fc03958730e8009dfd38df51eb009c9937c03a38bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CameraServer

**Inherits:** [Object](class_object.md)

Server keeping track of different cameras accessible in Godot.

## Description

The **CameraServer** keeps track of different cameras accessible in Godot. These are external cameras such as webcams or the cameras on your phone.

It is notably used to provide AR modules with a video feed from the camera.

**Note:** This class is currently only implemented on Linux, Android, macOS, and iOS. On other platforms no [CameraFeed](class_camerafeed.md)s will be available. To get a [CameraFeed](class_camerafeed.md) on iOS, enable [EditorExportPlatformIOS.modules/camera](class_editorexportplatformios.md).

## Properties

| [bool](class_bool.md) | [monitoring_feeds](class_cameraserver.md) | `false` |
| --- | --- | --- |

## Methods

| \|void\| | [add_feed](class_cameraserver.md)(feed\: [CameraFeed](class_camerafeed.md)) |
| --- | --- |
| [Array](class_array.md)\[[CameraFeed](class_camerafeed.md)\] | [feeds](class_cameraserver.md)() |
| [CameraFeed](class_camerafeed.md) | [get_feed](class_cameraserver.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [get_feed_count](class_cameraserver.md)() |
| \|void\| | [remove_feed](class_cameraserver.md)(feed\: [CameraFeed](class_camerafeed.md)) |

----

## Signals

**camera_feed_added**(id\: [int](class_int.md)) [🔗](class_cameraserver.md)

Emitted when a [CameraFeed](class_camerafeed.md) is added (e.g. a webcam is plugged in).

----

**camera_feed_removed**(id\: [int](class_int.md)) [🔗](class_cameraserver.md)

Emitted when a [CameraFeed](class_camerafeed.md) is removed (e.g. a webcam is unplugged).

----

**camera_feeds_updated**() [🔗](class_cameraserver.md)

Emitted when camera feeds are updated.

----

## Enumerations

enum **FeedImage**: [🔗](class_cameraserver.md)

[FeedImage](class_cameraserver.md) **FEED_RGBA_IMAGE** = `0`

The RGBA camera image.

[FeedImage](class_cameraserver.md) **FEED_YCBCR_IMAGE** = `0`

The [YCbCr](https://en.wikipedia.org/wiki/YCbCr) camera image.

[FeedImage](class_cameraserver.md) **FEED_Y_IMAGE** = `0`

The Y component camera image.

[FeedImage](class_cameraserver.md) **FEED_CBCR_IMAGE** = `1`

The CbCr component camera image.

----

## Property Descriptions

[bool](class_bool.md) **monitoring_feeds** = `false` [🔗](class_cameraserver.md)

- |void| **set_monitoring_feeds**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_monitoring_feeds**()

If `true`, the server is actively monitoring available camera feeds.

This has a performance cost, so only set it to `true` when you're actively accessing the camera.

**Note:** After setting it to `true`, you can receive updated camera feeds through the [camera_feeds_updated](class_cameraserver.md) signal.

```gdscript
func _ready():
    CameraServer.camera_feeds_updated.connect(_on_camera_feeds_updated)
    CameraServer.monitoring_feeds = true

func _on_camera_feeds_updated():
    var feeds = CameraServer.feeds()
```

```csharp
public override void _Ready()
{
    CameraServer.CameraFeedsUpdated += OnCameraFeedsUpdated;
    CameraServer.MonitoringFeeds = true;
}

void OnCameraFeedsUpdated()
{
    var feeds = CameraServer.Feeds();
}
```

----

## Method Descriptions

|void| **add_feed**(feed\: [CameraFeed](class_camerafeed.md)) [🔗](class_cameraserver.md)

Adds the camera `feed` to the camera server.

----

[Array](class_array.md)\[[CameraFeed](class_camerafeed.md)\] **feeds**() [🔗](class_cameraserver.md)

Returns an array of [CameraFeed](class_camerafeed.md)s.

----

[CameraFeed](class_camerafeed.md) **get_feed**(index\: [int](class_int.md)) [🔗](class_cameraserver.md)

Returns the [CameraFeed](class_camerafeed.md) corresponding to the camera with the given `index`.

----

[int](class_int.md) **get_feed_count**() [🔗](class_cameraserver.md)

Returns the number of [CameraFeed](class_camerafeed.md)s registered.

----

|void| **remove_feed**(feed\: [CameraFeed](class_camerafeed.md)) [🔗](class_cameraserver.md)

Removes the specified camera `feed`.
