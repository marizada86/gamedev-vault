---
title: "PlaybackState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlaybackState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlaybackState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlaybackState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4d7862b1c4d1e00fbf9ffd1a9de6e853313d3ecc40401bded2cadbf35cc80ebf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlaybackState

Describes the current state of a [`Class.Tween`](../classes/Tween.md) in its
[`Class.Tween.PlaybackState`](../classes/Tween.md) property.

- **Kind:** enum

## Description

Describes the current playback state of a [`Class.Tween`](../classes/Tween.md), accessible via its
[`Class.TweenBase.PlaybackState`](../classes/TweenBase.md) property. The state advances through a defined
lifecycle: a newly created tween begins in `Begin`; calling
[`Class.TweenBase:Play()`](../classes/TweenBase.md) moves it to `Delayed` (when
[`Datatype.TweenInfo.DelayTime`](../datatypes/TweenInfo.md) is greater than `0`) or directly to `Playing`;
from `Playing` the tween can be suspended (`Paused`), stopped early
(`Cancelled`), or reach its natural end (`Completed`). The
[`Class.TweenBase.Completed`](../classes/TweenBase.md) event fires when the state transitions to either
`Completed` or `Cancelled`.

## Items

- **Begin** (value 0) — The tween has been created, but has yet to be played. After exiting this state, the tween never enters it again.
- **Delayed** (value 1) — The tween is waiting for the duration specified in its [`Datatype.TweenInfo.DelayTime`](../datatypes/TweenInfo.md). After the delay elapses, the tween plays.
- **Playing** (value 2) — The tween is currently in progress.
- **Paused** (value 3) — The tween is paused in the middle of playing.
- **Completed** (value 4) — The tween completed successfully.
- **Cancelled** (value 5) — The tween was cancelled before completion.
