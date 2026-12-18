---
title: "VirtualInputMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VirtualInputMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VirtualInputMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VirtualInputMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b8bd96099d171bde7025a06fc93076c03fdb9317f41d54c313f433288559e196
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VirtualInputMode

Describes the current operational state of a [`Class.VirtualInputManager`](../classes/VirtualInputManager.md).

- **Kind:** enum

## Description

Describes the current operational state of a [`Class.VirtualInputManager`](../classes/VirtualInputManager.md). The
service reports a value from this enum to indicate whether it is idle,
actively capturing input events, or replaying a previously captured sequence.
Transitions are driven by calls to `StartRecording()`, `StopRecording()`,
`StartPlaying()`, and `StopPlaying()`.

## Items

- **None** (value 0) — The [`Class.VirtualInputManager`](../classes/VirtualInputManager.md) is idle and neither recording nor playing back input.
- **Recording** (value 1) — The [`Class.VirtualInputManager`](../classes/VirtualInputManager.md) is actively capturing input events into a sequence.
- **Playing** (value 2) — The [`Class.VirtualInputManager`](../classes/VirtualInputManager.md) is replaying a previously recorded input sequence.
