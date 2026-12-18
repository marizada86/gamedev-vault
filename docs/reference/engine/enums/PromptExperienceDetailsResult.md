---
title: "PromptExperienceDetailsResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PromptExperienceDetailsResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PromptExperienceDetailsResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PromptExperienceDetailsResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3835657272e685a2ea90542029c1e7142a188e8251ac5b291ed6221f03393b56
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PromptExperienceDetailsResult

Indicates how the player dismissed the experience details prompt shown by
[`Class.TeleportService:PromptExperienceDetailsAsync()`](../classes/TeleportService.md).

- **Kind:** enum

## Description

Indicates how the player dismissed the experience details prompt displayed by
[`Class.TeleportService:PromptExperienceDetailsAsync()`](../classes/TeleportService.md). The returned value
lets scripts distinguish between a player who closed the prompt without acting
and a player who initiated a teleport to the advertised experience.

## Items

- **PromptClosed** (value 0) — The player dismissed the experience details prompt without choosing to teleport (value `0`).
- **TeleportAttempted** (value 1) — The player clicked the **Join** button in the experience details prompt, initiating a teleport to the advertised experience (value `1`).
