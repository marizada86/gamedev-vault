---
title: "AdAvailabilityResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdAvailabilityResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdAvailabilityResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdAvailabilityResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c49f40c93cb80680b5ca6ab1a10ad0e9139259d735688d09ad0bd34e672035ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdAvailabilityResult

Indicates whether an ad is available or the reason it cannot be shown.

- **Kind:** enum

## Description

Indicates whether an ad is available or the reason it cannot be shown.

## Items

- **IsAvailable** (value 1) — An ad is available to show the user.
- **DeviceIneligible** (value 2) — The device is ineligible to receive ads.
- **ExperienceIneligible** (value 3) — The experience is ineligible to receive ads. Check if its eligibility has been revoked.
- **InternalError** (value 4) — An unspecified internal error occurred. Try fetching the ad again.
- **NoFill** (value 5) — There are no ads available to fill your ad request. You might have hit the ad frequency limit.
- **PlayerIneligible** (value 6) — The user is ineligible to receive ads during this session. The user might be under 13 or located in a blocked region.
- **PublisherIneligible** (value 7) — The publisher is ineligible to receive ads because they have not met the publisher eligibility requirements.
