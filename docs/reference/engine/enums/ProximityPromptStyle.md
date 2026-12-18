---
title: "ProximityPromptStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProximityPromptStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProximityPromptStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProximityPromptStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ce9fe736b59788961c2b054b2058b6e751847c2059b7c0c44880ec4c991c80a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProximityPromptStyle

Specifies the visual style of a [`Class.ProximityPrompt`](../classes/ProximityPrompt.md).

- **Kind:** enum
- **Code samples:** generating-a-custom-proximity-prompt

## Description

Specifies the visual style used by a [`Class.ProximityPrompt`](../classes/ProximityPrompt.md). The default
value is [`Enum.ProximityPromptStyle.Default`](ProximityPromptStyle.md), which renders the built-in
Roblox CoreScript UI. Set [`Class.ProximityPrompt.Style`](../classes/ProximityPrompt.md) to
[`Enum.ProximityPromptStyle.Custom`](ProximityPromptStyle.md) to suppress the built-in UI and take full
control of prompt rendering by listening to
[`Class.ProximityPromptService.PromptShown`](../classes/ProximityPromptService.md) and
[`Class.ProximityPromptService.PromptHidden`](../classes/ProximityPromptService.md).

## Items

- **Default** (value 0) — Built-in Roblox CoreScript prompt UI.
- **Custom** (value 1) — Suppresses the built-in prompt UI so you can render a custom prompt (see [`Class.ProximityPrompt.Style`](../classes/ProximityPrompt.md)).
