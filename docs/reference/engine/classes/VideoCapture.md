---
title: "VideoCapture"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoCapture.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoCapture.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoCapture
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 822633479b3d472d1344b74e9880074b4b8d199eeaa8be9c93059c7cda5475a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoCapture

A child class of [`Class.Capture`](Capture.md) for videos.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Capture
- **Tags:** NotCreatable, NotReplicated

## Description

A child class of [`Class.Capture`](Capture.md) for videos.

## Properties

### VideoCapture.FilePath

Requires `RobloxScript` security. The local file system path to the
recorded video file.

Requires `RobloxScript` security; experience scripts cannot read it even
when they hold the [`Class.VideoCapture`](VideoCapture.md) object. Absolute path on the
user's device to the video file this capture represents: the temporary
file while recording is in progress, or, after
[`PromptSaveCapturesToGallery()`](CaptureService.md),
the permanent gallery location. Defaults to an empty string until a
recording has produced a video file.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### VideoCapture.TimeLength

The length of the recorded video, in seconds.

Duration of the video capture, in seconds. Populated once recording
finishes, whether via
[`StopVideoCapture()`](CaptureService.md) or because
the capture's time limit was reached. Defaults to `0` until recording has
finished.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture
