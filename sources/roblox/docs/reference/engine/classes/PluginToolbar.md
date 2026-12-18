---
title: "PluginToolbar"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginToolbar.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginToolbar.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginToolbar
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c2a42752c25eb0cd0986605ab54553d8ab7f9a4a6a7be34b0c67a8d02656b97e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginToolbar

A toolbar created by [`Class.Plugin:CreateToolbar()`](Plugin.md) that groups
[`PluginToolbarButtons`](PluginToolbarButton.md) in the Studio ribbon.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

A `PluginToolbar` object is created by calling the
[`Class.Plugin:CreateToolbar()`](Plugin.md) method and is used to contain
[`PluginToolbarButtons`](PluginToolbarButton.md).

## Methods

### PluginToolbar:CreateButton

Creates a [`Class.PluginToolbarButton`](PluginToolbarButton.md) that allows the user to initiate a
single, one-off action in Studio.

Creates a [`Class.PluginToolbarButton`](PluginToolbarButton.md) that allows the user to initiate a
single, one-off action in Studio through its
[`Click`](PluginToolbarButton.md) event.

- **Code samples:** adding-a-plugin-toolbar-button
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `buttonId` (`string`) — A unique button ID.
- `tooltip` (`string`) — The text displayed in the tooltip shown when a user hovers over the button.
- `iconname` (`string`) — The asset ID of the icon displayed in the button.
- `text` (`string`) — Optional text displayed under the button icon.

**Returns**

- `PluginToolbarButton` — The created [`Class.PluginToolbarButton`](PluginToolbarButton.md) instance.
