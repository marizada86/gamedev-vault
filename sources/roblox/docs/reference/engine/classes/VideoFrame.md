---
title: "VideoFrame"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoFrame.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoFrame.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoFrame
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0a1984d9b1148bddea21705f52789d59eeadbc381d9bb29b2f1b4486bd751c67
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoFrame

A GUI object that renders a rectangle, like a [`Class.Frame`](Frame.md) does, with a
moving video image.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject
- **Code samples:** creating-and-playing-a-video

## Description

A VideoFrame renders a rectangle, like a [`Class.Frame`](Frame.md) does, with a moving
video image. The video must be from a file uploaded to the Roblox website.

The video is scaled to fit the entirety of the rectangle, but looks best when
displayed at its native resolution.

#### 2D and 3D Sound

A VideoFrame placed underneath [`Class.SurfaceGui`](SurfaceGui.md) on a [`Class.BasePart`](BasePart.md) will
emit its sound from that part's [`Class.BasePart.Position`](BasePart.md).

A VideoFrame exhibits the Doppler effect, meaning its frequency and pitch
varies with the relative motion of whatever part it is attached to.

The volume of the VideoFrame will be determined by the distance between the
client's sound listener (by default the [`Class.Camera`](Camera.md) position) and the
position of the VideoFrame's part.

A VideoFrame is considered **"global"** if it is not placed underneath
SurfaceGui on a BasePart. In this case, the sound will play at the same volume
throughout the entire place.

## Properties

### VideoFrame.IsLoaded

Indicates when the [`Class.VideoFrame.Video`](VideoFrame.md) has loaded from Roblox servers
and is ready to play.

This property will be true when the [`Class.VideoFrame.Video`](VideoFrame.md) has loaded
from Roblox servers and is ready to play.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoFrame.Looped

Sets whether or not the [`Class.VideoFrame.Video`](VideoFrame.md) repeats once it has
finished when it is playing.

This property sets whether or not the [`Class.VideoFrame.Video`](VideoFrame.md) repeats
once it has finished when it is playing.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.MaximumResolution

Internal-only. Caps the resolution the video is allowed to stream at,
expressed as an [`Enum.VideoSampleSize`](../enums/VideoSampleSize.md).

Internal-only. Caps the resolution the video is allowed to stream at, as
an [`Enum.VideoSampleSize`](../enums/VideoSampleSize.md) rather than exact pixel dimensions.

The video may still stream below the cap on a slow connection. Defaults to
[`Enum.VideoSampleSize.Full`](../enums/VideoSampleSize.md).

- **Type:** `VideoSampleSize`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI, InternalTest

### VideoFrame.Playing

Indicates whether the [`Class.VideoFrame.Video`](VideoFrame.md) is currently playing. It
can be set to start or pause playback.

This property indicates whether the [`Class.VideoFrame.Video`](VideoFrame.md) is currently
playing. It can be set to start or pause playback as an alternative to the
[`Class.VideoFrame:Play()`](VideoFrame.md) and [`Class.VideoFrame:Pause()`](VideoFrame.md) functions.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.Resolution

Gets the original source resolution of the [`Class.VideoFrame.Video`](VideoFrame.md) file.

This property gets the original source resolution of the
[`Class.VideoFrame.Video`](VideoFrame.md) file.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoFrame.RollOffMaxDistance

The maximum distance, in studs, a listener can be from the video's part
and still hear its audio.

The maximum distance, in studs, a client's listener can be from the
[`Class.VideoFrame`](VideoFrame.md)'s part and still hear its audio. Defaults to `10000`.

This property only affects playback when the [`Class.VideoFrame`](VideoFrame.md) is 3D, as
described in the class's "2D and 3D Sound" section; it has no effect on a
global [`Class.VideoFrame`](VideoFrame.md). How `RollOffMaxDistance` affects the
attenuation of the sound depends on the
[`RollOffMode`](VideoFrame.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.RollOffMinDistance

The minimum distance, in studs, at which the video's audio starts to
attenuate.

The minimum distance, in studs, at which the [`Class.VideoFrame`](VideoFrame.md)'s audio
begins to attenuate (decrease in volume). Defaults to `1`.

This property only affects playback when the [`Class.VideoFrame`](VideoFrame.md) is 3D, as
described in the class's "2D and 3D Sound" section; it has no effect on a
global [`Class.VideoFrame`](VideoFrame.md). How `RollOffMinDistance` affects the
attenuation of the sound depends on the
[`RollOffMode`](VideoFrame.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.RollOffMode

Controls how the video's audio volume attenuates with distance.

Controls how the volume of the [`Class.VideoFrame`](VideoFrame.md)'s audio attenuates
(fades out) as the distance between the listener and the video's part
changes. Defaults to [`Enum.RollOffMode.Inverse`](../enums/RollOffMode.md).

This property only affects playback when the [`Class.VideoFrame`](VideoFrame.md) is 3D, as
described in the class's "2D and 3D Sound" section; it has no effect on a
global [`Class.VideoFrame`](VideoFrame.md). For details on the different modes, see
[`Enum.RollOffMode`](../enums/RollOffMode.md).

- **Type:** `RollOffMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.TimeLength

Indicates the length of the [`Class.VideoFrame.Video`](VideoFrame.md) in seconds.

This property indicates the length of the [`Class.VideoFrame.Video`](VideoFrame.md) in
seconds. If the video is not loaded, this value will be 0.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoFrame.TimePosition

Indicates the progress in seconds of the [`Class.VideoFrame.Video`](VideoFrame.md).

This property indicates the progress in seconds of the
[`Class.VideoFrame.Video`](VideoFrame.md). It can be changed to move the playback position
of the video both before and during playback.

- **Type:** `double`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.Video

The content ID of the video file a [`Class.VideoFrame`](VideoFrame.md) object is associated
with.

The content ID of the video file a [`Class.VideoFrame`](VideoFrame.md) object is associated
with. To save resources and improve performance, set this property to `""`
when the [`Class.VideoFrame`](VideoFrame.md) is not visible or in use.

- **Type:** `ContentId`
- **Code samples:** creating-and-playing-a-video
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.VideoContent

The video content a [`Class.VideoFrame`](VideoFrame.md) is associated with, as either an
asset content ID (same value as [`Video`](VideoFrame.md)) or a
direct reference to a [`Class.VideoCapture`](VideoCapture.md) object for local screen
recordings.

The video content a [`Class.VideoFrame`](VideoFrame.md) object is associated with. Setting
this property is equivalent to setting [`Video`](VideoFrame.md), and
reading it returns a content ID equal to [`Video`](VideoFrame.md).

When referencing a video by content ID, build the value with the
corresponding [`Datatype.Content`](../datatypes/Content.md) constructor:
[`Datatype.Content.fromAssetId()`](../datatypes/Content.md) for a numeric asset ID, or
[`Datatype.Content.fromUri()`](../datatypes/Content.md) for an `rbxassetid://` URI.

Unlike [`Video`](VideoFrame.md), which only accepts a content ID
string, `VideoContent` can also hold a direct reference to a
[`Class.VideoCapture`](VideoCapture.md) object, such as one retrieved through
[`Class.CaptureService:ReadCapturesFromGalleryAsync()`](CaptureService.md). This lets a local
screen recording play back on the `VideoFrame` without first uploading it
to Roblox. Build the value with [`Datatype.Content.fromObject()`](../datatypes/Content.md), for
example `videoFrame.VideoContent = Content.fromObject(capture)`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoFrame.Volume

Indicates how loud the [`Class.VideoFrame.Video`](VideoFrame.md) is currently playing back.

This property determines how loud the [`Class.VideoFrame.Video`](VideoFrame.md) plays back.
It can be set to a number between 0 and 100.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

## Methods

### VideoFrame:Pause

Sets [`Class.VideoFrame.Playing`](VideoFrame.md) to `false`, pausing playback if the
[`Class.VideoFrame.Video`](VideoFrame.md) is playing.

Sets [`Class.VideoFrame.Playing`](VideoFrame.md) to `false`, pausing playback if the
[`Class.VideoFrame.Video`](VideoFrame.md) is playing.

As [`Class.VideoFrame.TimePosition`](VideoFrame.md) is not reset, when the video is resumed
it will continue from its previous position.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `()`

### VideoFrame:Play

Sets [`Class.VideoFrame.Playing`](VideoFrame.md) to `true`, playing the
[`Class.VideoFrame.Video`](VideoFrame.md) from the current [`Class.VideoFrame.TimePosition`](VideoFrame.md).

Sets [`Class.VideoFrame.Playing`](VideoFrame.md) to `true`, playing the
[`Class.VideoFrame.Video`](VideoFrame.md) from the current [`Class.VideoFrame.TimePosition`](VideoFrame.md).
To save resources and improve performance, set the
[`Class.VideoFrame.Video`](VideoFrame.md) property to `""` when the [`Class.VideoFrame`](VideoFrame.md) is
not visible or in use.

- **Code samples:** creating-and-playing-a-video
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `()`

## Events

### VideoFrame.DidLoop

Fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) loops.

An event that fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) loops. Returns
the content ID of the video.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `video` (`string`) — The content ID of the video that looped.

### VideoFrame.Ended

Fires when the [`Class.VideoFrame.Video`](VideoFrame.md) has completed playback and
stopped.

This event fires when the [`Class.VideoFrame.Video`](VideoFrame.md) has completed playback
and stopped.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `video` (`string`) — The content ID of the paused that ended.

### VideoFrame.Loaded

Fires when the [`Class.VideoFrame.Video`](VideoFrame.md) is loaded.

This event fires when the [`Class.VideoFrame.Video`](VideoFrame.md) is loaded.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `video` (`string`) — The content ID of the loaded video.

### VideoFrame.Paused

This event fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) is paused using
[`Class.VideoFrame:Pause()`](VideoFrame.md) or by setting [`Class.VideoFrame.Playing`](VideoFrame.md) to
false.

This event fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) is paused using
[`Class.VideoFrame:Pause()`](VideoFrame.md) or by setting [`Class.VideoFrame.Playing`](VideoFrame.md) to
false.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `video` (`string`) — The content ID of the paused video.

### VideoFrame.Played

Fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) is played using the
[`Class.VideoFrame:Play()`](VideoFrame.md) function or by setting
[`Class.VideoFrame.Playing`](VideoFrame.md) to true.

This event fires whenever the [`Class.VideoFrame.Video`](VideoFrame.md) is played using the
[`Class.VideoFrame:Play()`](VideoFrame.md) function or by setting
[`Class.VideoFrame.Playing`](VideoFrame.md) to true.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `video` (`string`) — The content ID of the played video.
