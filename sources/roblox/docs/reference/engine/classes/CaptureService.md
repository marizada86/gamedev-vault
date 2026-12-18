---
title: "CaptureService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CaptureService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CaptureService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CaptureService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4955e59f7bc7cae39104ea14b17c9c1ed072a6604ba9f355192de0d840d041a1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CaptureService

A service which provides control over screenshot and video capture features.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`CaptureService` is a client-side service that allows developers to control
how the screenshot and video capture feature integrates with their
experiences. It can be used to include preset moments where a capture is
automatically taken for a user, and that user can then save, share, or delete
the capture.

## Methods

### CaptureService:CaptureScreenshot

Takes a screenshot and provides a temporary `contentId` to identify it.

This method captures a screenshot for the user but does not immediately
save it to their **Captures** gallery within the experience's main menu.
Instead, a temporary `contentId` is created to identify the new capture.

Note that any screenshots taken by this method will not be accessible via
[`ReadCapturesFromGalleryAsync()`](CaptureService.md)
or be uploadable via
[`UploadCaptureAsync()`](CaptureService.md).

The `onCaptureReady` callback can be used to prompt the user to save or
share the screenshot:

- **Code samples:** CaptureService-CaptureScreenshot
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `onCaptureReady` (`Function`) — A callback function that is called with the `contentId` of the new capture once it is ready.

**Returns**

- `()`

### CaptureService:CheckUploadCaptureStatusAsync

Polls the status of an in-progress capture upload started by
[`StartUploadCaptureAsync()`](CaptureService.md).

Client-side function that checks the status of a capture upload started
with
[`StartUploadCaptureAsync()`](CaptureService.md),
using the returned `token`. Returns a tuple of the current
[`Enum.UploadCaptureResult`](../enums/UploadCaptureResult.md) and, once the upload finishes successfully, the
asset ID of the uploaded capture.

Poll until a terminal state. While processing, the result is
[`Enum.UploadCaptureResult.UploadPending`](../enums/UploadCaptureResult.md) and the asset ID is `0`.
[`Enum.UploadCaptureResult.Success`](../enums/UploadCaptureResult.md) includes the final asset ID;
[`Enum.UploadCaptureResult.CaptureModerated`](../enums/UploadCaptureResult.md) means moderation rejected the
capture; [`Enum.UploadCaptureResult.UploadFailed`](../enums/UploadCaptureResult.md) means the upload did not
complete.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `token` (`string`) — The token returned by [`StartUploadCaptureAsync()`](CaptureService.md) that identifies the in-progress upload.

**Returns**

- `Tuple` — Tuple of (result: [`Enum.UploadCaptureResult`](../enums/UploadCaptureResult.md), assetId: `number`)

### CaptureService:PromptCaptureGalleryPermissionAsync

Prompts the user for permission to access their local capture gallery.

This client-side function prompts a user for permission to access their
local captures. Once they have accepted or rejected the prompt, it returns
a boolean representing their choice. This function is a necessary
prerequisite to `ReadCapturesFromGalleryAsync` and `UploadCaptureAsync`,
as both of these require gallery permissions to work.

- **Tags:** Yields
- **Code samples:** PromptCaptureGalleryPermissionAsync-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `captureGalleryPermission` (`CaptureGalleryPermission`) — An [`Enum.CaptureGalleryPermission`](../enums/CaptureGalleryPermission.md) representing the type of access for which the user will be prompted.

**Returns**

- `boolean` — A boolean representing whether or not the user has allowed access to their captures.

### CaptureService:PromptSaveCapturesToGallery

Prompts the user to save specified captures to their gallery.

This method prompts the user to save the captures identified by the
provided `contentIds` or [`Class.Capture`](Capture.md) objects to their **Captures**
gallery within the experience's main menu.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `captures` (`Array`) — An array of content IDs and/or [`Class.Capture`](Capture.md) objects.
- `resultCallback` (`Function`) — A callback function that will be invoked with a dictionary mapping each `contentId` and/or [`Class.Capture`](Capture.md) object to a boolean indicating if the user accepted saving that capture.

**Returns**

- `()`

### CaptureService:PromptShareCapture

Prompts the user to share a specified capture.

This method prompts the user to share the capture identified by the
provided `contentId` or [`Class.Capture`](Capture.md) object using the native share
sheet on their device.

The capture is shared along with an invite link to the experience when
supported. Not all devices support including both a screenshot or video
and an invite link.

The `launchData` will be available in the `launchData` field for users who
join through the invite link.

For users or devices who are not eligible to use share sheets, this method
prompts them to download the capture instead.

- **Code samples:** CaptureService-PromptShareCapture
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `captureContent` (`Content`) — A [`Datatype.Content`](../datatypes/Content.md) containing a `contentId` or [`Class.Capture`](Capture.md) object.
- `launchData` (`string`) — An optional string to include as launch data in the invite link.
- `onAcceptedCallback` (`Function`) — An optional callback function invoked if the user accepts sharing.
- `onDeniedCallback` (`Function`) — An optional callback function invoked if the user denies sharing.

**Returns**

- `()`

### CaptureService:ReadCapturesFromGalleryAsync

Returns a paginated list of captures from the user's gallery.

This client-side function returns a paginated list of captures from the
user's gallery as a [`Class.CapturesPages`](CapturesPages.md) object sorted
reverse-chronologically, which can be used to iterate through the
captures. The results can be filtered by capture type with the
`captureTypeFilters` parameter. If this parameter isn't provided, the
function returns all captures.

If `readFromAllEligibleExperiences` is `true`, captures from all eligible
experiences will be read. If `false`, only those from the current
experience will be read. Additionally, captures taken with
[`CaptureScreenshot()`](CaptureService.md) and
subsequently saved with
[`PromptSaveCapturesToGallery()`](CaptureService.md)
will not be returned by this method.

- **Tags:** Yields
- **Code samples:** ReadCapturesFromGalleryAsync-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `captureTypeFilters` (`Array`, default `{}`) — An array of [`Enum.CaptureType`](../enums/CaptureType.md).
- `readFromAllEligibleExperiences` (`boolean`, default `false`) — A boolean; default is `false`.

**Returns**

- `Tuple` — Tuple of (result: [`Enum.ReadCapturesFromGalleryResult`](../enums/ReadCapturesFromGalleryResult.md), capturesPages: [`Class.CapturesPages`](CapturesPages.md))

### CaptureService:StartUploadCaptureAsync

Begins uploading a capture to the asset system and returns a token used to
poll the upload's status.

Client-side function that begins uploading a [`Class.Capture`](Capture.md) (for example,
one from
[`ReadCapturesFromGalleryAsync()`](CaptureService.md))
to the asset system. Unlike
[`UploadCaptureAsync()`](CaptureService.md), which
blocks until the asset is created, this returns as soon as the upload
starts with a tuple of [`Enum.UploadCaptureResult`](../enums/UploadCaptureResult.md) and a `token` string.
Use this when the user might leave before the upload finishes; a pending
`UploadCaptureAsync` is lost if the player leaves. Pass the token to
[`CheckUploadCaptureStatusAsync()`](CaptureService.md)
to poll for completion and the resulting asset ID.

The user must grant gallery access through
[`PromptCaptureGalleryPermissionAsync()`](CaptureService.md);
without it, the result is [`Enum.UploadCaptureResult.NeedPermission`](../enums/UploadCaptureResult.md). The
capture must be eligible and present in the gallery. Uploads are
rate-limited per user and return
[`Enum.UploadCaptureResult.UploadQuotaReached`](../enums/UploadCaptureResult.md) when exceeded.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `capture` (`Capture`) — The [`Class.Capture`](Capture.md) to upload.

**Returns**

- `Tuple` — Tuple of (result: [`Enum.UploadCaptureResult`](../enums/UploadCaptureResult.md), token: `string`)

### CaptureService:StartVideoCaptureAsync

Initiates a video capture recording.

This method initiates a video capture recording. The recording will
continue until the
[`StopVideoCapture()`](CaptureService.md) method is
called, or when 30 seconds have passed, whichever comes first. During the
video recording, all user voices are muted.

The `onCaptureReady` callback can be used to prompt the user to save or
share the video capture.

The `captureParams` parameter is currently non-operational.

- **Tags:** Yields
- **Code samples:** CaptureService-StartVideoCaptureAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `onCaptureReady` (`Function`) — A callback function that is called on video capture completion with a [`Enum.VideoCaptureResult`](../enums/VideoCaptureResult.md) and, if successful, a [`Class.VideoCapture`](VideoCapture.md).
- `captureParams` (`Dictionary`, default `nil`) — A dictionary of optional parameters that modify capture behavior. Currently non-operational.

**Returns**

- `VideoCaptureStartedResult` — A [`Enum.VideoCaptureStartedResult`](../enums/VideoCaptureStartedResult.md) indicating whether the video recording started successfully.

### CaptureService:StopVideoCapture

Ends a video capture initiated by
[`StartVideoCaptureAsync()`](CaptureService.md).

This method ends a video capture that was started by the
[`StartVideoCaptureAsync()`](CaptureService.md)
method.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Returns**

- `()`

### CaptureService:TakeScreenshotCaptureAsync

Initiates a screenshot capture.

This method initiates a screenshot capture. The `onCaptureReady` callback
can be used to prompt the user to save or share the screenshot capture.

Use the [`Enum.UICaptureMode`](../enums/UICaptureMode.md) parameter in `captureParams` to specify
whether UI elements should be in the screenshot. By default, this is set
to [`Enum.UICaptureMode.None`](../enums/UICaptureMode.md).

- **Code samples:** CaptureService-TakeScreenshotCaptureAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `onCaptureReady` (`Function`) — A callback function that is called on screenshot capture completion with a [`Enum.ScreenshotCaptureResult`](../enums/ScreenshotCaptureResult.md) and, if successful, a [`Class.ScreenshotCapture`](ScreenshotCapture.md).
- `captureParams` (`CaptureParams`, default `nil`) — A dictionary that modifies capture behavior.

**Returns**

- `()`

### CaptureService:UploadCaptureAsync

Uploads a capture to the asset system and returns the result and asset ID.

This client-side function uploads a capture, like one retrieved from
`ReadCapturesFromGalleryAsync`, to the asset system. It returns a tuple of
the result and the asset ID.

Notes:

- This function will only work properly if the Maturity and Compliance
  questionnaire has been filled out for the experience.
- For video capture types, there is an upload limit of 20 videos per day
  per user; when that limit is exceeded, the result is
  [`Enum.UploadCaptureResult.UploadQuotaReached`](../enums/UploadCaptureResult.md), which lets you
  distinguish quota exhaustion from other failures.
- This function can take up to several minutes to finish executing, and
  the user will need to remain in the experience.

- **Tags:** Yields
- **Code samples:** UploadCaptureAsync-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Capture

**Parameters**

- `capture` (`Capture`) — The [`Class.Capture`](Capture.md) to upload.

**Returns**

- `Tuple` — Tuple of (result: [`Enum.UploadCaptureResult`](../enums/UploadCaptureResult.md), assetId: `number`)

## Events

### CaptureService.CaptureBegan

Fires immediately before a capture begins.

This event fires right before a new capture is taken. It can be used to
customize the capture experience, for example by hiding certain GUI
elements.

- **security:** None
- **capabilities:** Capture

**Parameters**

- `captureType` (`CaptureType`) — An [`Enum.CaptureType`](../enums/CaptureType.md) indicating whether the capture is a screenshot or video.

### CaptureService.CaptureEnded

Fires after a capture finishes.

This event fires after a new capture completes. It can be used to restore
any changes made when the [`CaptureBegan`](CaptureService.md)
event fired.

- **security:** None
- **capabilities:** Capture

**Parameters**

- `captureType` (`CaptureType`) — An [`Enum.CaptureType`](../enums/CaptureType.md) indicating whether the capture was a screenshot or video.

### CaptureService.CaptureSaved

Fires when a screenshot capture is saved to the user's gallery.

Fires when a screenshot capture is saved to the user's gallery. Provides a
`captureInfo` dictionary with `contentId`, `filePath`, and `type`. Fires
only for screenshot captures, not video captures.

Deprecated; use [`UserCaptureSaved`](CaptureService.md)
instead, which fires with the saved capture's `contentId` directly.

- **Tags:** Deprecated
- **Deprecated:** This event has been superseded by the
[`UserCaptureSaved`](CaptureService.md) event.
- **security:** None
- **capabilities:** Capture

**Parameters**

- `captureInfo` (`Dictionary`) — A dictionary containing `contentId`, `filePath`, and `type` fields describing the saved capture.

### CaptureService.UserCaptureSaved

Fires when the user saves a capture.

This event fires when the user saves a screenshot using the Roblox
screenshot capture UI. It can be used for analytics or to prompt the user
to share their capture.

- **security:** None
- **capabilities:** Capture

**Parameters**

- `captureContentId` (`ContentId`) — The `contentId` identifying the screenshot that the user saved.
