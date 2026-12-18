---
title: "GuiLabel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GuiLabel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GuiLabel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GuiLabel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4df37e9a3e11062d40c2d4efa28b571ca929912305a58bf326d8f8a1fa7e3cbf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiLabel

An abstract class for non-interactive 2D user interface elements.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject
- **Tags:** NotCreatable
- **Descendants:** ImageLabel, TextLabel

## Description

GuiLabel is an abstract class that inherits from [`Class.GuiObject`](GuiObject.md). It is the
base class for [`Class.ImageLabel`](ImageLabel.md) and [`Class.TextLabel`](TextLabel.md). Unlike
[`Class.GuiButton`](GuiButton.md), objects of this type will not register click events, but
instead serve as non-interactive labels. It does not implement any further
properties, events or methods.
