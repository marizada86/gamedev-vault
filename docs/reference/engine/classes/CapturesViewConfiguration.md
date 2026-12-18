---
title: "CapturesViewConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CapturesViewConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CapturesViewConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CapturesViewConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b4f0b8ed35e8f4b5db332510627ec9665989a449860cd01e40995d2f102c0ab6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CapturesViewConfiguration

Controls the built-in captures view, the [`Class.CoreGui`](CoreGui.md) element that lets
players browse and manage screenshots and video captures they take within an
experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseCoreGuiConfiguration
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md) is the per-element configuration object that
controls the built-in captures view — the [`Class.CoreGui`](CoreGui.md) element that lets
players browse and manage the screenshots and video captures they take within
an experience. It's created automatically as a child of the
[`Class.CoreGuiConfiguration`](CoreGuiConfiguration.md) service.

It inherits [`Enabled`](BaseCoreGuiConfiguration.md) to toggle whether
the captures view is displayed, and adds
[`Open`](CapturesViewConfiguration.md) to control whether the view is
currently open.

## Properties

### CapturesViewConfiguration.Open

Determines whether the built-in captures view is currently open.

When `true`, the built-in captures view is open and shown to the player;
when `false`, the view is closed. Defaults to `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Capture
