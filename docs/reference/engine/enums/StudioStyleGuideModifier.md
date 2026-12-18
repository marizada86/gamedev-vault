---
title: "StudioStyleGuideModifier"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StudioStyleGuideModifier.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StudioStyleGuideModifier.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StudioStyleGuideModifier
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c0b554a0d282dc488ee1573d8273f96d67aeb6ce19e61fb7c91322a2a1dddb3e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioStyleGuideModifier

Specifies the interaction state of a Roblox Studio interface element.

- **Kind:** enum

## Description

Used with [`Class.StudioTheme:GetColor()`](../classes/StudioTheme.md) to retrieve the theme color for an
interface element in a particular interaction state.

## Items

- **Default** (value 0) — Uses the element's default state color.
- **Selected** (value 1) — Uses the color for a selected element.
- **Pressed** (value 2) — Uses the color for a pressed element.
- **Disabled** (value 3) — Uses the color for a disabled element.
- **Hover** (value 4) — Uses the color for an element under the pointer.
