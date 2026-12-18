---
title: "IXPLoadingStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/IXPLoadingStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/IXPLoadingStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/IXPLoadingStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d67d47729c7c86e58a17db2436d23948956b8b1d4fb1eadf0505d15d38d5d0b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IXPLoadingStatus

Describes the loading state of an IXP (in-experience experiment) layer fetch
operation.

- **Kind:** enum

## Description

[`Enum.IXPLoadingStatus`](IXPLoadingStatus.md) represents the lifecycle state of an HTTP request made
by `IXPService` to fetch IXP layer assignments for a subject (user, browser
tracker, or creator). Methods such as `GetUserLayerLoadingStatus()` and events
such as `OnUserLayerLoadingStatusChanged` return or pass this enum. Callers
should wait for [`Enum.IXPLoadingStatus.Initialized`](IXPLoadingStatus.md) before reading layer
variables; any error value indicates the fetch did not succeed and layer
variables will not be populated.

## Items

- **None** (value 0) — The default status when the IXP controller is first constructed or after layers have been cleared.
- **Pending** (value 1) — An HTTP request to fetch layer assignments has been sent and a response is awaited.
- **Initialized** (value 2) — The HTTP request completed successfully and layer variable values have been populated from the response.
- **ErrorInvalidUser** (value 3) — The fetch failed because the requested subject (user) was invalid at the time of the request.
- **ErrorConnection** (value 4) — The HTTP request to fetch layer assignments failed due to a connection error.
- **ErrorJsonParse** (value 5) — The HTTP request succeeded but the response body could not be parsed as valid JSON.
- **ErrorTimedOut** (value 6) — The HTTP request to fetch layer assignments timed out before a response was received.
