---
title: "StudioCaptureService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioCaptureService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioCaptureService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioCaptureService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 265c7a509fe0b0b0c739cf05456f61c5cc81249e71e2b649b7a8fe6a9d1f41e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioCaptureService

A Studio-only service that lets plugins capture screenshots of the active
place's 3D viewport.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`StudioCaptureService` is a Studio-only service that lets plugins capture
screenshots of the active place's 3D viewport. Use
[`RequestScreenshotPermissionAsync()`](StudioCaptureService.md)
to obtain the user's permission,
[`CanCaptureScreenshot()`](StudioCaptureService.md) to
check whether a capture is currently possible, and
[`CaptureScreenshot()`](StudioCaptureService.md) to
request an image of the current view. All members require plugin security and
are only available within Studio.

## Methods

### StudioCaptureService:CanCaptureScreenshot

Returns whether a screenshot can currently be captured.

Returns `false` when there is a known reason a screenshot cannot be
captured — for example, when this is not the active [`Class.DataModel`](DataModel.md) or
the plugin does not have permission — and `true` otherwise. A return value
of `true` does not guarantee that
[`CaptureScreenshot()`](StudioCaptureService.md) will
succeed, because conditions can change between the two calls.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — A boolean that is `false` when a screenshot is known to be uncapturable, or `true` otherwise.

### StudioCaptureService:CaptureScreenshot

Captures a screenshot of the active place according to the provided
options.

Captures a screenshot of the active [`Class.DataModel`](DataModel.md) according to
`screenshotOptions` and returns a [`Class.StudioScreenshotCapture`](StudioScreenshotCapture.md) in the
requested format. If an image of the requested size cannot be captured at
the requested position, the capture fails rather than clipping the image.

The `screenshotOptions` dictionary accepts the following keys:

- `Position` — a [`Datatype.Vector2`](../datatypes/Vector2.md) top-left offset of the captured
  region. Must be non-negative and defaults to `(0, 0)`.
- `CaptureSize` — a [`Datatype.Vector2`](../datatypes/Vector2.md) size of the region to capture. Both
  components must be positive.
- `OutputSize` — a [`Datatype.Vector2`](../datatypes/Vector2.md) size of the returned image. Both
  components must be positive; when it differs from `CaptureSize`,
  `ResampleMode` must also be provided.
- `ResampleMode` — the resampling filter used when `OutputSize` differs
  from `CaptureSize`.
- `Format` — an [`Enum.StudioCaptureScreenshotFormat`](../enums/StudioCaptureScreenshotFormat.md) for the returned
  buffer. Defaults to [`Enum.StudioCaptureScreenshotFormat.RGBA8`](../enums/StudioCaptureScreenshotFormat.md).
- `UICaptureMode` — an [`Enum.UICaptureMode`](../enums/UICaptureMode.md) controlling whether UI is
  included in the capture. Defaults to [`Enum.UICaptureMode.All`](../enums/UICaptureMode.md).

The returned [`Class.StudioScreenshotCapture`](StudioScreenshotCapture.md) is populated asynchronously:
its image buffer becomes available only after the capture and encoding
complete, and any errors are reported on the capture object.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `screenshotOptions` (`StudioScreenshotOptions`) — A dictionary of options controlling the capture, such as `Position`, `CaptureSize`, `OutputSize`, `ResampleMode`, `Format`, and `UICaptureMode`.

**Returns**

- `StudioScreenshotCapture` — A [`Class.StudioScreenshotCapture`](StudioScreenshotCapture.md) that holds the requested image in the requested format.

### StudioCaptureService:RequestScreenshotPermissionAsync

Requests the user's permission for the plugin to capture screenshots from
the Studio 3D view.

This yielding function asks the user to grant the plugin permission to
capture screenshots from their Studio 3D view, returning `true` if
permission is granted and `false` otherwise. It can return immediately
without prompting when the plugin's permission is already known from an
earlier session, and it returns `false` without prompting when the global
screenshot setting is disabled.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — A boolean that is `true` if the user granted permission and `false` otherwise.
