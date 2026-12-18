---
title: "PlayerMouse"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlayerMouse.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlayerMouse.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlayerMouse
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 743c57f3ff998bb02280abbd95a9add4b2a2a2e48acfadcc5a9f6a31e1182f8a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerMouse

The PlayerMouse behaves identically to the [`Class.Mouse`](Mouse.md) object that is
obtained using [`Class.Tool.Equipped`](Tool.md). Both PlayerMouse and [`Class.Mouse`](Mouse.md) are
legacy APIs, superseded by [`Class.UserInputService`](UserInputService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Mouse
- **Tags:** NotCreatable
- **Code samples:** PlayerMouse

## Description

The PlayerMouse behaves identically to the [`Class.Mouse`](Mouse.md) object that is
obtained using [`Class.Tool.Equipped`](Tool.md). It can be accessed from
[`LocalScripts`](LocalScript.md) using the local player's
[`Class.Player:GetMouse()`](Player.md) method. Both PlayerMouse and [`Class.Mouse`](Mouse.md) are
legacy APIs, superseded by [`Class.UserInputService`](UserInputService.md).

The only difference between the PlayerMouse and the [`Class.Mouse`](Mouse.md) object is
the PlayerMouse can be obtained using the [`Class.Player:GetMouse()`](Player.md) method.

In most cases developers are advised to use the new [`Class.UserInputService`](UserInputService.md).
However the PlayerMouse and Mouse objects remain supported for a number of
reasons. See [Input and Camera](../../../input/index.md) for more information
on customizing inputs in your experience.
