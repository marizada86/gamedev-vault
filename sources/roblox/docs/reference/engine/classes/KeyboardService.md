---
title: "KeyboardService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/KeyboardService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/KeyboardService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/KeyboardService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0573625e351a9b6916d1125804ea468baa73afaa49d91704574b20f78bbda56d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyboardService

Service that maintains keyboard state, [`Class.TextBox`](TextBox.md) focus, and clipboard
access; scripts read keyboard input through [`Class.UserInputService`](UserInputService.md) instead.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Exposes no members for use in scripts. [`Class.KeyboardService`](KeyboardService.md) maintains
per-window keyboard state — which keys are held, [`Class.TextBox`](TextBox.md) focus and
on-screen keyboard geometry, clipboard access, and key-code display strings —
that experiences read through [`Class.UserInputService`](UserInputService.md) (for example
[`Class.UserInputService:IsKeyDown()`](UserInputService.md) and
[`Class.UserInputService:GetKeysPressed()`](UserInputService.md)).
