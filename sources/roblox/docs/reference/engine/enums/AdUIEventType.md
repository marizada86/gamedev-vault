---
title: "AdUIEventType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdUIEventType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdUIEventType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdUIEventType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6985d44d4113de3cf3757d0099bcce2b5d379920d05363413d41d99842ca2113
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdUIEventType

Describes the type of user-interaction or system event that occurred on the
immersive ad UI overlay of an [`Class.AdGui`](../classes/AdGui.md).

- **Kind:** enum

## Description

Describes the type of user-interaction or system event that occurred on the
immersive ad UI overlay of an [`Class.AdGui`](../classes/AdGui.md).

## Items

- **AdLabelClicked** (value 0) — The player clicked the "Sponsored" label on the ad overlay, which opens the ad disclosure prompt showing advertiser and payer information.
- **VolumeButtonClicked** (value 1) — The player clicked the volume toggle button on the ad overlay, which mutes or unmutes the video ad audio.
- **FullscreenButtonClicked** (value 2) — The player clicked the fullscreen toggle button, which smoothly zooms the camera to a centered view of the ad surface and enables audio.
- **PlayButtonClicked** (value 3) — The player clicked the play button on the ad overlay. If the ad is already in fullscreen, playback resumes; otherwise it enters fullscreen mode which also starts (or resumes) the video.
- **PauseButtonClicked** (value 4) — The player clicked the pause button while a video ad is playing in fullscreen mode, which pauses video playback.
- **CloseButtonClicked** (value 5) — The player clicked the close button on the fullscreen video ad view, which exits fullscreen mode and returns to the normal camera position.
- **WhyThisAdClicked** (value 6) — The player clicked the "Why this ad?" link, which displays the EUDSA (European Digital Services Act) disclosure prompt showing the advertiser and payer names for the current ad creative.
- **PlayEventTriggered** (value 7) — A system-initiated play/resume event that clears the force-pause state and resumes video playback if the stream is open.
- **PauseEventTriggered** (value 8) — A system-initiated pause event, used when the engine needs to force-pause the video (for example, when a dropdown menu opens over the ad). Prevents viewability-based auto-play from resuming playback until a corresponding system event clears that pause.
