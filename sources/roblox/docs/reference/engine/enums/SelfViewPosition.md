---
title: "SelfViewPosition"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SelfViewPosition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SelfViewPosition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SelfViewPosition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0a4be722265a8e50c6c6d6a67a095e31c87aba977e8f04f03a8d8d6e31fdf4b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelfViewPosition

Defines the screen location of the current player's self view.

- **Kind:** enum

## Description

This enum defines the screen location of the current player's self view, used
in conjunction with [`Class.SocialService:ShowSelfView()`](../classes/SocialService.md) for example.

## Items

- **LastPosition** (value 0) — The position of the self view when it was last closed.
- **TopLeft** (value 1) — Top-left corner of the screen, with slight padding from the top and left edges.
- **TopRight** (value 2) — Top-right corner of the screen, with slight padding from the top and right edges.
- **BottomLeft** (value 3) — Bottom-left corner of the screen, with slight padding from the bottom and left edges.
- **BottomRight** (value 4) — Bottom-right corner of the screen, with slight padding from the bottom and right edges.
