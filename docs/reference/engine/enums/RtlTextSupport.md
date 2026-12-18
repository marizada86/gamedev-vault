---
title: "RtlTextSupport"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RtlTextSupport.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RtlTextSupport.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RtlTextSupport
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4ef83bfe9571fe22e9720f47bd23605e2d62e3322d443bf4c09bdb7fc603c545
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RtlTextSupport

Controls whether right-to-left text rendering is enabled for the experience.

- **Kind:** enum

## Description

Determines how [`Class.StarterGui`](../classes/StarterGui.md) handles bidirectional text layout across the
experience. Right-to-left (RTL) support allows UI text to flow from right to
left, which is the natural reading direction for scripts such as Arabic and
Hebrew. When set to [`Enum.RtlTextSupport.Default`](RtlTextSupport.md) or
[`Enum.RtlTextSupport.Enabled`](RtlTextSupport.md), text-bearing UI elements correctly display
these scripts, including proper text alignment and character ordering. Setting
the property to [`Enum.RtlTextSupport.Disabled`](RtlTextSupport.md) forces all text to render
left-to-right regardless of the script's natural direction.

The [`Class.StarterGui.RtlTextSupport`](../classes/StarterGui.md) property defaults to
[`Enum.RtlTextSupport.Default`](RtlTextSupport.md).

## Items

- **Default** (value 0) — Enables RTL text support using the engine's default behavior.
- **Disabled** (value 1) — Disables RTL text support, forcing all text to render left-to-right.
- **Enabled** (value 2) — Explicitly enables RTL text support for right-to-left scripts such as Arabic and Hebrew.
