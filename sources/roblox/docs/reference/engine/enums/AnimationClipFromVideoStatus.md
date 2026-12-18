---
title: "AnimationClipFromVideoStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnimationClipFromVideoStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnimationClipFromVideoStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnimationClipFromVideoStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4dc871b8f5fbc624c2bb0a579fbb4c536292480eb18d4970007576e1f4235d6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationClipFromVideoStatus

Indicates the current status or final outcome of a video-to-animation
conversion started by
[`Class.AssetService:PromptImportAnimationClipFromVideoAsync()`](../classes/AssetService.md).

- **Kind:** enum

## Description

Describes the status of a video-to-animation conversion initiated by
[`Class.AssetService:PromptImportAnimationClipFromVideoAsync()`](../classes/AssetService.md). Values in this
enum are reported both as progress updates through the method's
`progressCallback` and as the final outcome in the returned tuple.

## Items

- **Initializing** (value 0) — The video-to-animation job is being set up on the server.
- **Pending** (value 1) — The job has been queued on the server and is waiting for processing resources to become available.
- **Processing** (value 2) — The server is actively analyzing the video and extracting motion-capture data to generate the animation clip.
- **ErrorGeneric** (value 4) — The server-side video processing encountered an unspecified error.
- **Success** (value 6) — The video was successfully converted into an [`Class.AnimationClip`](../classes/AnimationClip.md), which is returned as the second element of the result tuple.
- **ErrorVideoTooLong** (value 7) — Processing failed because the uploaded video exceeds the maximum allowed duration (15 seconds).
- **ErrorNoPersonDetected** (value 8) — Processing failed because no person could be detected in the video; the video must show a person fully in frame, facing the camera.
- **ErrorVideoUnstable** (value 9) — Processing failed because the video is too shaky for reliable motion capture; a more stable recording is required.
- **Timeout** (value 10) — Processing could not be completed in time, typically due to high request volume on the video processing backend.
- **Cancelled** (value 11) — The player declined the consent prompt or provided no input, so the video upload was not started.
- **ErrorMultiplePeople** (value 12) — Processing failed because more than one person was detected in the video; the video must contain a single person fully in frame.
- **ErrorUploadingVideo** (value 2001) — The client-side video upload failed before the video reached the processing backend.
