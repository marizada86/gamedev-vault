---
title: "ExperienceActivationStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ExperienceActivationStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ExperienceActivationStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ExperienceActivationStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c7048349c102d4f649e7bcf1d38b41ad150be51deb9d7b344c2df520281a1c2e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExperienceActivationStatus

Describes whether a player is new, active, lapsed, or reactivated in the
current experience.

- **Kind:** enum

## Description

The `ExperienceActivationStatus` enum describes a player's activity status in
the current experience, based on the last 30 days.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **New** (value 1) — The player first played the experience within the last 30 days.
- **Active** (value 2) — The player played the experience in the last 30 days and is not `New` or `Reactivated`.
- **Lapsed** (value 3) — The player has not played the experience in the last 30 days.
- **Reactivated** (value 4) — The player returned to the experience within the last 30 days after being `Lapsed`.
