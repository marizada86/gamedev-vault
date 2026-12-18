---
title: "WhenUserFirstPlayed"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WhenUserFirstPlayed.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WhenUserFirstPlayed.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WhenUserFirstPlayed
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fc3a823716734e8ab8294214ddf80af98f7a474fbe282d2fe8ea79762770f115
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WhenUserFirstPlayed

Describes when a player first played the current experience, represented as a
bucket.

- **Kind:** enum

## Description

The `WhenUserFirstPlayed` enum describes when a player first played the
current experience, represented as a bucket.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **Days0To30** (value 1) — The player first played the experience within the last 30 days.
- **Days31To90** (value 2) — The player first played the experience between 31 and 90 days ago.
- **Days91To180** (value 3) — The player first played the experience between 91 and 180 days ago.
- **Days181To365** (value 4) — The player first played the experience between 181 and 365 days ago.
- **Days366Plus** (value 5) — The player first played the experience more than 365 days ago.
