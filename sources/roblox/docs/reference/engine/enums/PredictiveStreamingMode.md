---
title: "PredictiveStreamingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PredictiveStreamingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PredictiveStreamingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PredictiveStreamingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8503697b20c01cec23a2abb72e21649721ce9261184276b23041c37150c3c346
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PredictiveStreamingMode

Used with [`Class.Workspace.PredictiveStreamingMode`](../classes/Workspace.md) to control whether the
engine streams instances predictively.

- **Kind:** enum

## Description

Used by [`Class.Workspace.PredictiveStreamingMode`](../classes/Workspace.md) to control whether streaming
pre-fetches content in the predicted direction of player movement, reducing
visible pop-in. [`Enum.PredictiveStreamingMode.Enabled`](PredictiveStreamingMode.md) uses player velocity
and heading to pre-fetch beyond the current position-based radius.
[`Enum.PredictiveStreamingMode.Disabled`](PredictiveStreamingMode.md) uses only the position-based radius.
[`Enum.PredictiveStreamingMode.Default`](PredictiveStreamingMode.md) uses the engine's current default
behavior for predictive streaming.

## Items

- **Default** (value 0) — Uses the engine's current default behavior for predictive streaming.
- **Enabled** (value 1) — Enables predictive streaming, pre-fetching content in the direction of player movement to reduce pop-in.
- **Disabled** (value 2) — Disables predictive streaming; content is streamed based on the player's current position radius only.
