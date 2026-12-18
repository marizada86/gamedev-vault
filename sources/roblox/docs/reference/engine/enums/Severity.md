---
title: "Severity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/Severity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/Severity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/Severity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a1947f7dae2909306d27707077545f368845a73bfdf7f457dc4294a29faad34b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Severity

Classifies the severity level of a Luau LSP diagnostic reported by a Script
Analysis callback.

- **Kind:** enum

## Description

`Severity` is used in the diagnostics table returned by Script Analysis
callbacks registered with
[`Class.ScriptEditorService:RegisterScriptAnalysisCallback()`](../classes/ScriptEditorService.md). Each diagnostic
entry can include a `severity` field set to one of these values to control how
the diagnostic is categorized in the **Script Analysis** tool and how the
corresponding source range is highlighted in the Script Editor.

The enum maps directly to the
[Language Server Protocol `DiagnosticSeverity` specification](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#diagnosticSeverity).

## Items

- **Error** (value 1) — Reports a critical error that indicates a definite problem in the script.
- **Warning** (value 2) — Reports a potential problem that can cause incorrect behavior but does not prevent the script from running.
- **Information** (value 3) — Conveys informational context about the script without indicating a problem.
- **Hint** (value 4) — Provides a subtle suggestion, such as a style improvement or an unused-variable notice.
