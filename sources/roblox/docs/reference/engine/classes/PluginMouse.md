---
title: "PluginMouse"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginMouse.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginMouse.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginMouse
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac0c3e1dd29c1fb1457998cf3b851275b6cc7fb4ae8dd41edfdea001cd60036f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginMouse

The PluginMouse object gives [`Plugins`](Plugin.md) access to the mouse. It
works like the [`Class.Mouse`](Mouse.md) object and can be obtained using the plugin
[`Class.Plugin:GetMouse()`](Plugin.md) method.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Mouse
- **Tags:** NotCreatable
- **Code samples:** PluginMouse-Get

## Description

The PluginMouse object gives [`Plugins`](Plugin.md) access to the mouse. It
works like the [`Class.Mouse`](Mouse.md) object and can be obtained using the plugin
[`Class.Plugin:GetMouse()`](Plugin.md) method.

Note the PluginMouse can only be used when the plugin has been activated using
[`Class.Plugin:Activate()`](Plugin.md).

In addition to the functions from the [`Class.Mouse`](Mouse.md) object, the PluginMouse
includes the [`Class.PluginMouse.DragEnter`](PluginMouse.md) function which keeps track of items
being selected while the mouse is dragging.

For more information on how to use mouse objects, see the [`Class.Mouse`](Mouse.md) page.

## Events

### PluginMouse.DragEnter

Fired when Instances are being selected while the mouse is dragging.

Fired when Instances are being selected while the mouse is dragging.

- **security:** PluginSecurity
- **capabilities:** Input

**Parameters**

- `instances` (`Instances`) — An array of the [`Instances`](Instance.md) that were inserted into the 3D viewport by the drag-and-drop operation.
