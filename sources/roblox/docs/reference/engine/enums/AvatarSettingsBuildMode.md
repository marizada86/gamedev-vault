---
title: "AvatarSettingsBuildMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsBuildMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsBuildMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsBuildMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c806b49f48c534c08ea8a3c2e9a736ae8bef707e04f3724f446e8a7a6824f7e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsBuildMode

Whether a character's body scales are clamped into the `CustomBuild` ranges of
[`Class.AvatarBodyRules`](../classes/AvatarBodyRules.md).

- **Kind:** enum

## Description

Used by [`Class.AvatarBodyRules.BuildMode`](../classes/AvatarBodyRules.md) to determine whether a character's
body scales are clamped into the ranges set by
[`Class.AvatarBodyRules.CustomBuildHeight`](../classes/AvatarBodyRules.md),
[`Class.AvatarBodyRules.CustomBuildWidth`](../classes/AvatarBodyRules.md),
[`Class.AvatarBodyRules.CustomBuildHead`](../classes/AvatarBodyRules.md),
[`Class.AvatarBodyRules.CustomBuildBodyType`](../classes/AvatarBodyRules.md), and
[`Class.AvatarBodyRules.CustomBuildProportions`](../classes/AvatarBodyRules.md).

## Items

- **PlayerChoice** (value 0) — Body scales are left as the player chose them. This is the default value for [`Class.AvatarBodyRules.BuildMode`](../classes/AvatarBodyRules.md).
- **CustomBuild** (value 1) — Each body scale is clamped into its `CustomBuild` range.
