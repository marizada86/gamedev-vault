---
title: "ButtonStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ButtonStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ButtonStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ButtonStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 589403892290047ad8f20a2acceea3738de67a451344a219077a73402f9bbc97
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ButtonStyle

Used by [`Class.GuiButton.Style`](../classes/GuiButton.md) to set a special hardcoded appearance.

- **Kind:** enum

## Description

Used by [`Class.GuiButton.Style`](../classes/GuiButton.md) to set a special hardcoded appearance.

These should generally be avoided in favor of setting other appearance
properties, but they can be useful for wireframing.

Despite the Roblox naming, these are not used by any official Roblox UI.

## Items

- **Custom** (value 0) — The button will respect the [`Class.GuiObject.BorderColor3`](../classes/GuiObject.md) and [`Class.GuiObject.BackgroundColor3`](../classes/GuiObject.md) properties.
- **RobloxButtonDefault** (value 1) — A black background with a red border, and rounded corners.
- **RobloxButton** (value 2) — A black background with a grey border, and rounded corners.
- **RobloxRoundButton** (value 3) — A grey background with rounded corners, and a slight drop shadow.
- **RobloxRoundDefaultButton** (value 4) — A blue background with rounded corners, and a slight drop shadow.
- **RobloxRoundDropdownButton** (value 5) — A white background with a thin grey border, rounded corners, and a slight drop shadow.
