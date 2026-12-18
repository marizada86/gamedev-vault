---
title: "ProximityPromptExclusivity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProximityPromptExclusivity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProximityPromptExclusivity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProximityPromptExclusivity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6a7ea48f7c4fb0d9e2ecd81fae715710e32c248866f458d95c504550c29dcd6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProximityPromptExclusivity

Controls how a [`Class.ProximityPrompt`](../classes/ProximityPrompt.md) competes with other prompts for screen
visibility.

- **Kind:** enum

## Description

Controls whether a [`Class.ProximityPrompt`](../classes/ProximityPrompt.md) is always shown, shares a single
global display slot with all other prompts, or competes only with prompts
bound to the same input key. Set via the [`Class.ProximityPrompt.Exclusivity`](../classes/ProximityPrompt.md)
property, which defaults to [`Enum.ProximityPromptExclusivity.OnePerButton`](ProximityPromptExclusivity.md).

## Items

- **OnePerButton** (value 0) — One prompt will be shown per input [`Enum.KeyCode`](KeyCode.md).
- **OneGlobally** (value 1) — Only one prompt will be shown with this setting.
- **AlwaysShow** (value 2) — This prompt will always show when in range and visible.
