---
title: "ScriptStoppedReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScriptStoppedReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScriptStoppedReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScriptStoppedReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e4cd108b3cbf92af54e30cafc88064aa828c2247c3a5c568795858e6f377abf3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptStoppedReason

Describes why the debugger paused execution.

- **Kind:** enum

## Description

Passed in the `Datatype.ScriptDebugStopped` payload to the
[`Class.ScriptDebuggerService.OnStopped`](../classes/ScriptDebuggerService.md) callback, indicating what triggered
the pause.

## Items

- **Breakpoint** (value 0) — Execution stopped because a user-defined breakpoint was hit.
- **Exception** (value 1) — Execution stopped because an exception was thrown (governed by the current [`Enum.DebugBreakModeType`](DebugBreakModeType.md)).
- **Pause** (value 2) — Execution stopped because [`Class.ScriptDebuggerService:Pause()`](../classes/ScriptDebuggerService.md) was called.
- **Step** (value 3) — Execution stopped after completing a step operation.
- **Entry** (value 4) — Execution stopped at a script's entry point.
