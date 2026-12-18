---
title: "ShowAdResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ShowAdResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ShowAdResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ShowAdResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 49663a6fabcf7264b9d596db4b08eca41ea69c198e212907e6064f6b54446417
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ShowAdResult

Result codes returned by [`Class.AdService:ShowRewardedVideoAdAsync()`](../classes/AdService.md)
indicating whether a rewarded video ad completed successfully or why it did
not.

- **Kind:** enum

## Description

Result codes returned by [`Class.AdService:ShowRewardedVideoAdAsync()`](../classes/AdService.md)
indicating whether a rewarded video ad completed successfully or why it did
not.

## Items

- **ShowCompleted** (value 1) — The ad was successfully shown to completion.
- **AdNotReady** (value 2) — You are trying to show a full-screen ad before the ad has fully loaded. You might have failed to properly fetch the ad, or the ad might have expired.
- **AdAlreadyShowing** (value 3) — You are trying to show a full-screen ad while another full-screen ad is already playing.
- **InternalError** (value 4) — An unspecified internal error occurred. Try showing the ad again.
- **ShowInterrupted** (value 5) — The ad view of the user has been interrupted. The user might have closed the ad view or left the experience, and should not receive a reward.
- **InsufficientMemory** (value 6) — The device does not have sufficient video memory available to display the ad.
