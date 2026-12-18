---
title: "StudioScreenshotCapture"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioScreenshotCapture.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioScreenshotCapture.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioScreenshotCapture
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 51c9bc7e6aea671f170c0a1be58a67d788267d2d9c668d5e0f99d3e7661c47da
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioScreenshotCapture

Represents a single screenshot captured from Studio, exposing the resulting
image buffer and the parameters the capture was taken with.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Studio-only capture result that requires plugin security — not available in
published experiences. Produced by
[`CaptureScreenshot()`](StudioCaptureService.md) and
`CapturePluginGui()`. It holds the encoded image data together with the region
and format used for the capture, and reports progress through
[`BufferStatus`](StudioScreenshotCapture.md).

The image is populated asynchronously.
[`BufferStatus`](StudioScreenshotCapture.md) defaults to
[`Enum.StudioCaptureBufferStatus.NotStarted`](../enums/StudioCaptureBufferStatus.md), becomes
[`Enum.StudioCaptureBufferStatus.Pending`](../enums/StudioCaptureBufferStatus.md) while capturing and encoding,
[`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md) once the image is available, or
[`Enum.StudioCaptureBufferStatus.Error`](../enums/StudioCaptureBufferStatus.md) if capture failed. Retrieve the image
with [`GetBuffer()`](StudioScreenshotCapture.md), read failure
details with [`GetErrors()`](StudioScreenshotCapture.md), and
produce a resized copy with
[`ScaleAsync()`](StudioScreenshotCapture.md).

## Properties

### StudioScreenshotCapture.BufferFormat

The pixel format of the image data returned by
[`GetBuffer()`](StudioScreenshotCapture.md).

The [`Enum.StudioCaptureScreenshotFormat`](../enums/StudioCaptureScreenshotFormat.md) the capture's image data is
encoded in, and therefore the format of the buffer returned by
[`GetBuffer()`](StudioScreenshotCapture.md). Defaults to
[`Enum.StudioCaptureScreenshotFormat.RGBA8`](../enums/StudioCaptureScreenshotFormat.md), in which the buffer holds four
bytes (red, green, blue, alpha) per pixel; when
[`Enum.StudioCaptureScreenshotFormat.PNG`](../enums/StudioCaptureScreenshotFormat.md), the buffer holds a PNG-encoded
image. This property is read-only and reflects the `Format` requested when
the capture was created.

- **Type:** `StudioCaptureScreenshotFormat`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### StudioScreenshotCapture.BufferStatus

Reflects the current state of the capture as its image data is produced.

The [`Enum.StudioCaptureBufferStatus`](../enums/StudioCaptureBufferStatus.md) describing where the capture is in
its lifecycle. Defaults to [`Enum.StudioCaptureBufferStatus.NotStarted`](../enums/StudioCaptureBufferStatus.md), is
set to [`Enum.StudioCaptureBufferStatus.Pending`](../enums/StudioCaptureBufferStatus.md) while the image is being
captured and encoded, becomes [`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md) once
the image data is available, and becomes
[`Enum.StudioCaptureBufferStatus.Error`](../enums/StudioCaptureBufferStatus.md) if the capture fails. Only when the
value is [`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md) does
[`GetBuffer()`](StudioScreenshotCapture.md) return image data;
otherwise that method raises an error. This property is read-only.

- **Type:** `StudioCaptureBufferStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### StudioScreenshotCapture.OriginalSize

The size, in pixels, of the region available for capture from
[`Position`](StudioScreenshotCapture.md) to the edge of the
Studio view.

The pixel size of the capturable region measured from
[`Position`](StudioScreenshotCapture.md) to the bottom-right
corner of the Studio view, computed as the screen resolution minus the
capture position and clamped to be non-negative. It describes the source
area before any cropping or scaling, as distinct from
[`Resolution`](StudioScreenshotCapture.md), which is the pixel
size of the encoded image. This property is read-only.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### StudioScreenshotCapture.Position

The top-left corner, in pixels, of the captured region within the Studio
view.

The pixel offset of the top-left corner of the captured region from the
top-left of the Studio view. It reflects the `Position` supplied when the
capture was requested, defaulting to `(0, 0)` when none is given. This
property is read-only.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### StudioScreenshotCapture.Resolution

The pixel dimensions of the captured image.

The width and height, in pixels, of the encoded image held by the capture.
It is set once the image has been captured and encoded (when
[`BufferStatus`](StudioScreenshotCapture.md) becomes
[`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md)), and for a capture produced by
[`ScaleAsync()`](StudioScreenshotCapture.md) it equals the
requested output size. This property is read-only.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### StudioScreenshotCapture.UICaptureMode

Indicates which user-interface layers were included in the capture.

The [`Enum.UICaptureMode`](../enums/UICaptureMode.md) that determines which user interface is
composited into the captured image. Defaults to [`Enum.UICaptureMode.All`](../enums/UICaptureMode.md),
meaning all UI is included, and reflects the `UICaptureMode` requested
when the capture was created. This property is read-only.

- **Type:** `UICaptureMode`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### StudioScreenshotCapture:GetBuffer

Returns the captured image data as a buffer in the capture's pixel format.

Returns the captured screenshot as a `buffer` encoded in the capture's
[`BufferFormat`](StudioScreenshotCapture.md). This method
only succeeds when
[`BufferStatus`](StudioScreenshotCapture.md) is
[`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md); if the image is not yet available
or the capture failed, it raises an error instead of returning a buffer.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `buffer` — A buffer containing the captured image data in the capture's [`BufferFormat`](StudioScreenshotCapture.md).

### StudioScreenshotCapture:GetErrors

Returns an array of error messages recorded during the capture.

Returns an array of the error messages recorded for this capture. The
array is empty when no errors have occurred; when
[`BufferStatus`](StudioScreenshotCapture.md) is
[`Enum.StudioCaptureBufferStatus.Error`](../enums/StudioCaptureBufferStatus.md), it contains one or more messages
describing why the capture or scale failed.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of strings describing any errors that occurred during the capture.

### StudioScreenshotCapture:ScaleAsync

Produces a new capture containing a resized copy of this capture's image.

Returns a new [`Class.StudioScreenshotCapture`](StudioScreenshotCapture.md) whose image is computed from
this capture, resized to `newSize` using the given [`Enum.ResamplerMode`](../enums/ResamplerMode.md).
The original capture is not modified. [`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md)
resamples with bilinear filtering, while [`Enum.ResamplerMode.Pixelated`](../enums/ResamplerMode.md)
uses nearest-neighbor (point) sampling; the scaled capture inherits this
capture's [`Position`](StudioScreenshotCapture.md),
[`OriginalSize`](StudioScreenshotCapture.md),
[`BufferFormat`](StudioScreenshotCapture.md), and
[`UICaptureMode`](StudioScreenshotCapture.md).

This method yields until the scaled image has been encoded. It errors if
`newSize` is not positive, or if this capture's
[`BufferStatus`](StudioScreenshotCapture.md) is not
[`Enum.StudioCaptureBufferStatus.Ready`](../enums/StudioCaptureBufferStatus.md).

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `strategy` (`ResamplerMode`) — The [`Enum.ResamplerMode`](../enums/ResamplerMode.md) used to resample the image. [`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md) applies bilinear filtering; [`Enum.ResamplerMode.Pixelated`](../enums/ResamplerMode.md) applies nearest-neighbor (point) sampling.
- `newSize` (`Vector2`) — The width and height, in pixels, of the scaled image.

**Returns**

- `StudioScreenshotCapture` — A new [`Class.StudioScreenshotCapture`](StudioScreenshotCapture.md) whose image is this capture scaled to `newSize`.
