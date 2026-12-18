---
title: "DebuggerExceptionBreakMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebuggerExceptionBreakMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebuggerExceptionBreakMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebuggerExceptionBreakMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 52c2734210d956f1993ccb768a259f9567b52850a530416524d49b9f82ff6dd6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebuggerExceptionBreakMode

Controls when the Luau debugger pauses script execution in response to a
runtime exception.

- **Kind:** enum

## Description

Controls when the Luau debugger pauses script execution in response to a
runtime exception. This enum is used as the `breakMode` argument to
`DebuggerConnection:SetExceptionBreakMode()`.

## Items

- **Never** (value 0) — The debugger never pauses due to a runtime exception; execution continues normally regardless of whether the exception is caught or uncaught.
- **Always** (value 1) — The debugger pauses on every runtime exception, including those caught by `pcall` or `xpcall`.
- **Unhandled** (value 2) — The debugger pauses only on runtime exceptions that propagate without being caught by `pcall` or `xpcall`.
