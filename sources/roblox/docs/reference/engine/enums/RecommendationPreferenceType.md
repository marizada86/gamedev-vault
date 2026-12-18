---
title: "RecommendationPreferenceType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationPreferenceType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationPreferenceType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationPreferenceType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b384d92a9010348efe2ac286db767e7c81ed306f83287e4e756a67ed43c58b05
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationPreferenceType

Identifies the type of preference action (follow, unfollow, mute, or unmute)
passed to
[`LogPreferenceEvent()`](../classes/RecommendationService.md).

- **Kind:** enum

## Description

The type of preference signal logged via
[`LogPreferenceEvent`](../classes/RecommendationService.md).
Preference signals capture follow, unfollow, mute, and unmute actions toward
another user, a universe, or a custom content tag, and are used by the
recommendation engine to personalize future results.

## Items

- **AddFollow** (value 0) — The user started following the target.
- **RemoveFollow** (value 1) — The user stopped following the target.
- **AddMute** (value 2) — The user muted the target.
- **RemoveMute** (value 3) — The user unmuted a previously muted target.
