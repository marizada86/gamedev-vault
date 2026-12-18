---
title: "BreakReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/BreakReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/BreakReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/BreakReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 372972dfaaab05ecfaa776377adb636e63fed7798e8c80f662473d680fa1e39a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BreakReason

Reason for the breakpoint hit.

- **Kind:** enum

## Description

Value for the reason the `Class.ScriptDebugger.EncounteredBreak` signal fired.

## Items

- **Other** (value 0) — Pausing for a reason not covered by other values, for example if the user hit "Pause" button.
- **Error** (value 1) — Pausing on error hit in the code.
- **SpecialBreakpoint** (value 2) — Pausing on an internal breakpoint set by debugger command: e.g. step over, step into, step out of.
- **UserBreakpoint** (value 3) — Pausing on a user breakpoint.
