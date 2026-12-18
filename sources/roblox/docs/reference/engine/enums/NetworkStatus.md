---
title: "NetworkStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/NetworkStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/NetworkStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/NetworkStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5e5caf939d1c8b3901f9c29337352c434b495938c737422ac2f14b62b397d9a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkStatus

Describes the device's current network reachability state as reported by
`ConnectivityService`.

- **Kind:** enum

## Description

Describes the device's current network reachability state as tracked by
`ConnectivityService`. The engine's connectivity subsystem monitors
platform-level network availability and updates the `NetworkStatus` property
with one of these values whenever the state changes.

## Items

- **Unknown** (value 0) — The network connection state has not yet been determined or is unavailable on the current platform.
- **Connected** (value 1) — The device has an active network connection.
- **Disconnected** (value 2) — The device does not currently have a network connection.
