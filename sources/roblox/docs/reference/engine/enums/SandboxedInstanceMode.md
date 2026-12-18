---
title: "SandboxedInstanceMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SandboxedInstanceMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SandboxedInstanceMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SandboxedInstanceMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2a7ff7ae24a9b4a1c18859a9113e3437589dd7ddb72ce5721b500057233c86e2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SandboxedInstanceMode

Controls whether sandboxed instance mode (script capabilities) is enabled.

- **Kind:** enum

## Description

Determines whether sandboxed instance mode, which lets you use script
capabilities, is active. This enum is used by
[`Class.Workspace.SandboxedInstanceMode`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default sandboxed instance state.
- **Experimental** (value 1) — Sandboxed instance mode is enabled.
