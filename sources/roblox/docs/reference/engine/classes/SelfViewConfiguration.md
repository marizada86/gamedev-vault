---
title: "SelfViewConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelfViewConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelfViewConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelfViewConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 480f93a287bb65429291d77720d7fddbcefed7170fc34819b44e31c0186f9690
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelfViewConfiguration

Controls the built-in self view, the [`Class.CoreGui`](CoreGui.md) element that shows a
player a preview of their own character within an experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseCoreGuiConfiguration
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.SelfViewConfiguration`](SelfViewConfiguration.md) is the configuration object for the built-in
self view — the [`Class.CoreGui`](CoreGui.md) element that shows a player a preview of their
own character within an experience. A single instance is created automatically
as a child of the [`Class.CoreGuiConfiguration`](CoreGuiConfiguration.md) service and is reached through
[`Class.CoreGuiConfiguration.SelfViewConfiguration`](CoreGuiConfiguration.md).

It inherits [`Enabled`](BaseCoreGuiConfiguration.md), which toggles
whether the self view is available, and adds
[`Open`](SelfViewConfiguration.md), which you can read and write to open
or close the view.

## Properties

### SelfViewConfiguration.Open

Determines whether the built-in self view is currently open.

When `true`, the self view is open; when `false`, it is closed. Defaults
to `false`. This property does not update when the view is shown or hidden
through [`Class.SocialService:ShowSelfView()`](SocialService.md) or
[`Class.SocialService:HideSelfView()`](SocialService.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
