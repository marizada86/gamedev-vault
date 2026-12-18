---
title: "EngagementLevel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/EngagementLevel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/EngagementLevel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/EngagementLevel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 622bf4f22b0cb2e3e40373faf60ecd18d329a920821fcd347ee6e1ced3a8fa00
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EngagementLevel

Describes how many days a player played the current experience in the last 7
days, represented as a bucket.

- **Kind:** enum

## Description

The `EngagementLevel` enum describes how many days a player played the current
experience in the last 7 days, represented as a bucket.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **Inactive** (value 1) — The player did not play the experience in the last 7 days.
- **Low** (value 2) — The player played the experience on 1 of the last 7 days.
- **Medium** (value 3) — The player played the experience on 2 or 3 of the last 7 days.
- **High** (value 4) — The player played the experience on 4 to 7 of the last 7 days.
