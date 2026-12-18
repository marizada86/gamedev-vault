---
title: "AppUpdateStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AppUpdateStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AppUpdateStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AppUpdateStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5bff4af7e3d9c4282f5021f45e442bb59c585779a134e6204e4f32a044d0ac98
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AppUpdateStatus

Indicates the result of an application update check performed by
`AppUpdateService`.

- **Kind:** enum

## Description

Indicates the result of an application update check performed by
`CheckForUpdate()`. The returned status tells the Lua app layer whether an
update is available, what kind of channel assignment produced it, or whether
the check was unsupported or failed.

## Items

- **Unknown** (value 0) — The default state before any update check has been performed.
- **NotSupported** (value 1) — The platform does not support application updates.
- **Failed** (value 2) — The update check failed due to an error such as a network failure or missing initialization.
- **NotAvailable** (value 3) — No update is currently required; the client is already running the latest version for its channel.
- **Available** (value 4) — An update is available through a public channel or production deployment.
- **AvailableBoundChannel** (value 5) — An update is available because the user is explicitly bound to a private or public channel.
- **AvailableBetaProgram** (value 6) — An update is available because the user opted into a beta program backed by a channel.
