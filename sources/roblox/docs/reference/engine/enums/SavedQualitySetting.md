---
title: "SavedQualitySetting"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SavedQualitySetting.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SavedQualitySetting.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SavedQualitySetting
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b21b9826f148050a98f4a3fd4d2cf36fac19672d86d88c81bac0bf4df399058b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SavedQualitySetting

Represents the user's saved graphics quality preference, stored in
[`Class.UserGameSettings.SavedQualityLevel`](../classes/UserGameSettings.md).

- **Kind:** enum

## Description

Represents the user's saved graphics quality preference, stored in
[`Class.UserGameSettings.SavedQualityLevel`](../classes/UserGameSettings.md). When set to
[`Enum.SavedQualitySetting.Automatic`](SavedQualitySetting.md), the engine selects quality automatically
based on device performance; otherwise the chosen level (1–10) is persisted
across sessions and applied as the initial quality setting on next launch.

## Items

- **Automatic** (value 0) — Graphics quality is determined automatically based on device performance.
- **QualityLevel1** (value 1) — Saved graphics quality level 1 — the lowest explicit quality setting.
- **QualityLevel2** (value 2) — Saved graphics quality level 2.
- **QualityLevel3** (value 3) — Saved graphics quality level 3.
- **QualityLevel4** (value 4) — Saved graphics quality level 4.
- **QualityLevel5** (value 5) — Saved graphics quality level 5.
- **QualityLevel6** (value 6) — Saved graphics quality level 6.
- **QualityLevel7** (value 7) — Saved graphics quality level 7.
- **QualityLevel8** (value 8) — Saved graphics quality level 8.
- **QualityLevel9** (value 9) — Saved graphics quality level 9.
- **QualityLevel10** (value 10) — Saved graphics quality level 10 — the highest explicit quality setting.
