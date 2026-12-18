---
title: "ProximityPromptInputType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProximityPromptInputType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProximityPromptInputType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProximityPromptInputType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5094b037af56c499237ef781b0dbac782469d9e5b68fabe0d44f709a2671ebaf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProximityPromptInputType

Identifies the input method a player is using when a [`Class.ProximityPrompt`](../classes/ProximityPrompt.md)
is shown.

- **Kind:** enum

## Description

[`Enum.ProximityPromptInputType`](ProximityPromptInputType.md) is passed to
[`Class.ProximityPrompt.PromptShown`](../classes/ProximityPrompt.md) and
[`Class.ProximityPromptService.PromptShown`](../classes/ProximityPromptService.md) to indicate which input device the
player is using. [`Class.ProximityPromptService`](../classes/ProximityPromptService.md) switches shown prompts when
the active input type changes so button hints match the device (keyboard,
gamepad, or touch).

## Items

- **Keyboard** (value 0) — The player is using keyboard and mouse input.
- **Gamepad** (value 1) — The player is using a gamepad controller.
- **Touch** (value 2) — The player is using a touch screen.
