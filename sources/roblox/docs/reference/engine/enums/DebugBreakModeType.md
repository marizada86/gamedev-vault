---
title: "DebugBreakModeType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebugBreakModeType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebugBreakModeType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebugBreakModeType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d8bac6bf2bee1c8c1708a710c770dbb16390ea5fc4bd1ac1c0e59e9eccf388ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebugBreakModeType

Controls when the debugger pauses on exceptions.

- **Kind:** enum

## Description

Used with [`Class.ScriptDebuggerService:SetExceptionBreakMode()`](../classes/ScriptDebuggerService.md) to control
when the debugger pauses on exceptions. The mode applies to all
[`DataModels`](../classes/DataModel.md).

## Items

- **Never** (value 0) — Never break on exceptions.
- **Always** (value 1) — Break on all exceptions.
- **Unhandled** (value 2) — Break only on unhandled exceptions.
