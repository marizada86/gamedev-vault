---
title: "DebuggerEndReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebuggerEndReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebuggerEndReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebuggerEndReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c221dd053409e9ab0d6059b40952c9ef04df19a88003fe107946d1f9f859c982
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebuggerEndReason

Reason for the end of the debugger session.

- **Kind:** enum

## Description

Indicates why a `ConnectionEnded` event fired on a
`DebuggerConnectionManager`. Each value corresponds to a distinct termination
path in the Debugger V2 connection lifecycle.

## Items

- **ClientRequest** (value 0) — Client requested connection termination.
- **Timeout** (value 1) — Connection timed out.
- **InvalidHost** (value 2) — Invalid host:port combination.
- **Disconnected** (value 3) — Connection was lost.
- **ServerShutdown** (value 4) — Server terminated the connection because it shut down.
- **ServerProtocolMismatch** (value 5) — Server has wrong version of protocol.
- **ConfigurationFailed** (value 6) — Got a failure response when trying to configure the server.
- **RpcError** (value 7) — An error occurred in the RPC layer.
