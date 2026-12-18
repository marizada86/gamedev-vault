---
title: "TeamCreateErrorState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TeamCreateErrorState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TeamCreateErrorState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TeamCreateErrorState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de8372139c8a5959529cb1f91caa095cd4c7da81a89134fb55932d4055ef7fd0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeamCreateErrorState

Indicates the outcome of a Team Create place-upload attempt, as reported by
the `TeamCreateErrorStatus` event on `TeamCreatePublishService`.

- **Kind:** enum

## Description

`TeamCreateErrorState` is fired as the `result` argument of
`TeamCreatePublishService.TeamCreateErrorStatus` after each Team Create
auto-save or publish attempt. Studio clients use this value to update status
indicators and surface warnings or errors to collaborators. Values reflect the
outcome of serializing the place and comparing its size against the configured
thresholds.

## Items

- **PlaceSizeTooLarge** (value 0) — The serialized place size has exceeded the hard upload limit and the save was aborted.
- **PlaceSizeApproachingLimit** (value 1) — The serialized place size has reached or exceeded the public warning threshold but is still below the hard upload limit.
- **PlaceUploadFailing** (value 2) — Repeated upload attempts have failed due to HTTP or network errors, and the consecutive-failure count has reached the configured warning threshold.
- **NoError** (value 3) — The place serialized and uploaded successfully with no size-limit issues detected.
