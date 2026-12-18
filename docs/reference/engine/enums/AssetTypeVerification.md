---
title: "AssetTypeVerification"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AssetTypeVerification.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AssetTypeVerification.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AssetTypeVerification
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b161ff28c01aedb86dc58bf7d85f6a50cf8ec20e4c70b665d7e0e42ea18284e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetTypeVerification

Determines the asset type verification mode.

- **Kind:** enum

## Description

Determines the asset type verification mode used when calling
[`Class.Humanoid:ApplyDescriptionAsync()`](../classes/Humanoid.md) or
[`Class.Players:CreateHumanoidModelFromDescriptionAsync()`](../classes/Players.md). This verification
mode determines if the method will load models or not. Loading models can be
insecure if it's possible for malicious users to trick your game into loading
unexpected models that you own which may include malicious scripts. You should
set this to `Always` unless you want to load non-catalog assets.

## Items

- **Default** (value 1) — Use the default behavior for asset type verification.
- **ClientOnly** (value 2) — Only verify asset types on the client. Asset type verification can not be turned off on the client.
- **Always** (value 3) — Always verify the asset types to be loaded and disallow loading models.
