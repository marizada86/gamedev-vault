---
title: "DebuggerStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebuggerStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebuggerStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebuggerStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b4d05af4d6936fddeee7d6912c2f88051a54fb74b01df2a032df043b9f5a6e83
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebuggerStatus

Result of a debugger request.

- **Kind:** enum

## Description

`Status` on every `DebuggerLuaResponse`, indicating whether the corresponding
debugger request succeeded or failed. See individual items for timeout,
connection, and other failure modes.

## Items

- **Success** (value 0) — Request has completed successfully.
- **Timeout** (value 1) — Timed out while waiting for response.
- **ConnectionLost** (value 2) — Connection to the debugger was lost.
- **InvalidResponse** (value 3) — Failed to parse response.
- **InternalError** (value 4) — Exception encountered while processing response.
- **InvalidState** (value 5) — The request was not appropriate for the current debugger state.
- **RpcError** (value 6) — Response was an error.
- **InvalidArgument** (value 7) — One of the request arguments was invalid.
- **ConnectionClosed** (value 8) — Connection closed while waiting for response.
