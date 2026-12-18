---
title: "TrackerFaceTrackingStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerFaceTrackingStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerFaceTrackingStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerFaceTrackingStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 597a0d69ba538631077b2ce473b191ff113fe08bf95259efa5bebb3c70784dad
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerFaceTrackingStatus

Describes the current state of face tracking for the device camera used by
`FaceAnimatorService`.

- **Kind:** enum

## Description

Describes the current state of face tracking as reported by the device camera
tracker. Surfaced through `FaceTrackingStatusEnum`, which defaults to
[`Enum.TrackerFaceTrackingStatus.FaceTrackingUninitialized`](TrackerFaceTrackingStatus.md) until the tracker
starts running.

## Items

- **FaceTrackingSuccess** (value 0) — Face tracking is active and a face is being tracked successfully.
- **FaceTrackingNoFaceFound** (value 1) — The tracker is running but no face has been detected in the camera feed.
- **FaceTrackingUnknown** (value 2) — The face tracking state is indeterminate or could not be mapped to a known status.
- **FaceTrackingLost** (value 3) — Face tracking was previously active but the face has been lost from the camera feed.
- **FaceTrackingHasTrackingError** (value 4) — Face tracking is active but has encountered an error that prevents reliable pose estimation.
- **FaceTrackingIsOccluded** (value 5) — A face is detected but is partially or fully occluded, reducing tracking reliability.
- **FaceTrackingUninitialized** (value 6) — Face tracking has not yet been initialized; this is the default state before the tracker starts.
