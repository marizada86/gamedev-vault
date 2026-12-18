---
title: "MouseService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MouseService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MouseService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MouseService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02cbc6f65ac8e24b97f27c6374f92acf0650eb06e6cd0840c032724261d51aaa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MouseService

Engine service that manages mouse cursor rendering, mouse lock behavior, the
cursor-icon stack, delta sensitivity, and mouse position, delta, and button
tracking.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Not accessible from scripts (`Input` security). [`Class.MouseService`](MouseService.md) manages
the mouse cursor and mouse input state — cursor rendering (software cursors
drawn by the engine and hardware cursors drawn by the operating system), mouse
lock behavior, the contextual cursor-icon stack, mouse delta sensitivity, and
tracking of the current mouse position, delta, and button state.

[`Class.UserInputService`](UserInputService.md) delegates its mouse-related members — such as
[`MouseBehavior`](UserInputService.md),
[`MouseIcon`](UserInputService.md),
[`MouseIconEnabled`](UserInputService.md), and
[`MouseDeltaSensitivity`](UserInputService.md) — to this
service.
