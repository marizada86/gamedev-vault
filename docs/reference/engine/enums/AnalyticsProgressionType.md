---
title: "AnalyticsProgressionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsProgressionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsProgressionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsProgressionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03ec9e1058c0c7fb2711e302705f1fff58a00a2e5166d024b8041b91d88e1e33
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsProgressionType

Specifies the player's progression status in a level-progression event logged
by [`Class.AnalyticsService:LogProgressionEvent()`](../classes/AnalyticsService.md).

- **Kind:** enum

## Description

Passed as the `status` argument to
[`Class.AnalyticsService:LogProgressionEvent()`](../classes/AnalyticsService.md) to indicate whether a player is
starting, completing, or failing a level attempt. The convenience methods
[`Class.AnalyticsService:LogProgressionStartEvent()`](../classes/AnalyticsService.md),
[`Class.AnalyticsService:LogProgressionCompleteEvent()`](../classes/AnalyticsService.md), and
[`Class.AnalyticsService:LogProgressionFailEvent()`](../classes/AnalyticsService.md) set this value
automatically; use [`Custom`](AnalyticsProgressionType.md) for
progression events that fall outside the standard lifecycle.

## Items

- **Custom** (value 0) — A custom progression status for events outside the standard start/fail/complete lifecycle.
- **Start** (value 1) — The player started the level attempt.
- **Fail** (value 2) — The player failed the level attempt.
- **Complete** (value 3) — The player completed the level successfully.
