---
title: "ModerationStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ModerationStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ModerationStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ModerationStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7e9c7be0c842d8682c8b10824b85a4354b0e0cb29558252fc7f5710d70b4e43
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModerationStatus

Indicates the moderation review state of an avatar outfit or asset.

- **Kind:** enum

## Description

The `ModerationStatus` enum represents the current moderation review state of
avatar content such as outfits and assets. It is returned by
[`Class.AvatarCreationService`](../classes/AvatarCreationService.md) moderation events —
[`Class.AvatarCreationService.AvatarModerationCompleted`](../classes/AvatarCreationService.md),
[`Class.AvatarCreationService.AvatarAssetModerationCompleted`](../classes/AvatarCreationService.md), and
[`Class.AvatarCreationService.AvatarOutfitModerationCompleted`](../classes/AvatarCreationService.md) — to communicate
the outcome of a moderation check.

## Items

- **ReviewedApproved** (value 1) — The content completed moderation review and was approved for use.
- **ReviewedRejected** (value 2) — The content completed moderation review and was rejected.
- **NotReviewed** (value 3) — The content has been submitted but moderation review is still pending.
- **NotApplicable** (value 4) — Moderation review is not applicable to this content.
- **Invalid** (value 5) — An unrecognized or error moderation status returned when the server response cannot be mapped to a known value.
