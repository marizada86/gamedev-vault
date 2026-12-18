---
title: "UserAcquisitionSource"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UserAcquisitionSource.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UserAcquisitionSource.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UserAcquisitionSource
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1229ef58e4887e8a9345220b21f04d3d55749b61afeef20d71d10be85ba9a53
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserAcquisitionSource

Describes how a player first found the current experience.

- **Kind:** enum

## Description

The `UserAcquisitionSource` enum describes how a player first found the
current experience.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **PendingAttribution** (value 1) — The player started playing recently, and their acquisition source is not available yet.
- **HomeRecommendation** (value 2) — The player first joined from a recommendation on the Home page.
- **ContinueToPlay** (value 3) — The player first joined from the Continue section.
- **Curation** (value 4) — The player first joined from content curated by Roblox, such as featured experiences or events.
- **Friends** (value 5) — The player first joined through a friend.
- **Search** (value 6) — The player first joined from search results.
- **Teleport** (value 7) — The player first joined by teleporting from another experience.
- **Ads** (value 8) — The player first joined from an ad, such as a sponsored ad, search ad, or portal ad.
- **HomeOther** (value 9) — The player first joined from a part of the Roblox app other than Home recommendations, such as Charts or Favorites.
- **Other** (value 10) — The player first joined from another source, such as a share link, chat, or a notification.
