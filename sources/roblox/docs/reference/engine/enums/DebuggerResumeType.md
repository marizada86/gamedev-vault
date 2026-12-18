---
title: "DebuggerResumeType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebuggerResumeType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebuggerResumeType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebuggerResumeType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4e41754d192525838ded1c27ec5b27f1a6178ac63d61d9b670ed48d27ef801a1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebuggerResumeType

Specifies how the debugger should resume execution after a pause.

- **Kind:** enum

## Description

Returned from the [`Class.ScriptDebuggerService.OnStopped`](../classes/ScriptDebuggerService.md) callback (via
`Datatype.ScriptResumeAction`) to control how execution resumes after a
debugger pause.

## Items

- **StepInto** (value 0) — Step into the next function call on the specified thread.
- **StepOut** (value 1) — Step out of the current function on the specified thread.
- **StepOver** (value 2) — Step over the current line on the specified thread.
- **Resume** (value 3) — Resume execution normally without stepping.
