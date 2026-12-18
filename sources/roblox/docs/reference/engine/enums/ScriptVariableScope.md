---
title: "ScriptVariableScope"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScriptVariableScope.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScriptVariableScope.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScriptVariableScope
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 41c6dfac90b3393fdc4d92aafd29992350ba47a3ad74dddd55df6021926d444b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptVariableScope

Indicates the scope category of a variable returned by the debugger.

- **Kind:** enum

## Description

Used in `Datatype.ScriptVariable` to classify the scope of a variable returned
by [`Class.ScriptDebuggerService:GetRootVariables()`](../classes/ScriptDebuggerService.md) or
[`Class.ScriptDebuggerService:GetVariables()`](../classes/ScriptDebuggerService.md). Children of a variable inherit
the parent's scope.

## Items

- **Local** (value 0) — A local variable declared in the current function scope.
- **Upvalue** (value 1) — A variable captured from an enclosing function scope.
- **Global** (value 2) — A global variable.
