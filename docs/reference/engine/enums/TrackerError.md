---
title: "TrackerError"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerError.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerError.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerError
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ea9091b42b6b26f365595fe3bdbb1f2456befe06d52f9689d53e4ca4d4c308f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerError

Status and error codes reported by the face-tracking subsystem through the
`TrackerError` events on `RTAnimationTracker` and `FaceAnimatorService`.

- **Kind:** enum

## Description

Passed to `TrackerError` handlers on `RTAnimationTracker` and
`FaceAnimatorService` to indicate why face tracking failed or stopped.
[`Enum.TrackerError.Ok`](TrackerError.md) is a clean state; other values cover initialization,
service availability, video input, or audio input failures.

## Items

- **Ok** (value 0) — No error; the tracker is operating normally.
- **NoService** (value 1) — A required engine service was unavailable when the tracker attempted to connect.
- **InitFailed** (value 2) — The tracker failed to create or initialize its tracking session.
- **NoVideo** (value 3) — Video input is unavailable because no camera device was found or the camera was disconnected.
- **VideoError** (value 4) — A generic video error occurred during face-tracking camera input processing.
- **VideoNoPermission** (value 5) — The user denied camera permission required for video-based face tracking.
- **VideoUnsupported** (value 6) — Video-based face tracking is not supported on this device or platform.
- **NoAudio** (value 7) — Audio input is unavailable because `SoundService` could not be found or connected.
- **AudioError** (value 8) — A generic audio error occurred during face-tracking audio input processing.
- **AudioNoPermission** (value 9) — The user denied microphone permission required for audio-based face tracking.
- **UnsupportedDevice** (value 10) — The current device or platform does not support face tracking.
