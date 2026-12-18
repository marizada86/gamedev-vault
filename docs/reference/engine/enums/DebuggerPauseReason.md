---
title: "DebuggerPauseReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DebuggerPauseReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DebuggerPauseReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DebuggerPauseReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7116b80144d29ca70dcf0c4341d58ca6f51ae50cccdbf3bb9182ef773755dacc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebuggerPauseReason

Reason that the DataModel was paused.

- **Kind:** enum

## Description

Reason that the DataModel was paused.

## Items

- **Unknown** (value 0) — Pausing for a reason not covered by other values.
- **Requested** (value 1) — Pause was requested by user.
- **Breakpoint** (value 2) — Pausing on a user breakpoint.
- **Exception** (value 3) — Pausing on error hit in the code.
- **SingleStep** (value 4) — Pausing on an internal breakpoint set by debugger command: e.g. step over, step into, step out of.
- **Entrypoint** (value 5) — Pausing at the entry on the script.
