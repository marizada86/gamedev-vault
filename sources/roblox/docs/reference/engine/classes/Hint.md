---
title: "Hint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Hint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Hint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Hint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f2a17c84a65d98b1e7c11601724b07750dd2902e7a8c3b5f1a6985990d3d60dc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Hint

A Hint is an object that creates a small black bar at the very top of the
screen with text.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Message
- **Tags:** Deprecated
- **Deprecated:** With the introduction of Roblox's GUI features hints have been deprecated and
[`TextLabels`](TextLabel.md) should be used instead for new work. The
[`Class.TextLabel`](TextLabel.md) object offers a wide range of features for displaying and
customizing text that hints do not.

## Description

A Hint is an object that creates a small black bar at the very top of the
screen with text. Its appearance cannot be customized in any way.

Notes:

- When a Hint is placed in the [`Class.Workspace`](Workspace.md), it will be visible to
  everyone
- When placed under a player's [`Class.PlayerGui`](PlayerGui.md), it will be visible only to
  that player
- Hints will render if placed in the [`Class.CoreGui`](CoreGui.md)
