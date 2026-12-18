---
title: "BaseCoreGuiConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BaseCoreGuiConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BaseCoreGuiConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BaseCoreGuiConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 59b7ae16ebf0532c6f11fcda996b884d7820aba760c776f7b19329a6edd88820
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BaseCoreGuiConfiguration

Base class for the configuration objects that control individual built-in
[`Class.CoreGui`](CoreGui.md) elements.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** CapturesViewConfiguration, PlayerListConfiguration, SelfViewConfiguration

## Description

[`Class.BaseCoreGuiConfiguration`](BaseCoreGuiConfiguration.md) is the base class inherited by the
per-element configuration objects that control Roblox's built-in
[`Class.CoreGui`](CoreGui.md) elements: [`Class.PlayerListConfiguration`](PlayerListConfiguration.md),
[`Class.SelfViewConfiguration`](SelfViewConfiguration.md), and [`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md). Each of
these concrete configuration objects is created automatically as a child of
the [`Class.CoreGuiConfiguration`](CoreGuiConfiguration.md) service.

It defines the shared [`Enabled`](BaseCoreGuiConfiguration.md)
property that toggles whether the corresponding core GUI element is enabled.

## Properties

### BaseCoreGuiConfiguration.Enabled

Determines whether the built-in [`Class.CoreGui`](CoreGui.md) element controlled by this
configuration object is enabled.

When `true`, the built-in [`Class.CoreGui`](CoreGui.md) element associated with the
inheriting configuration object is enabled; when `false`, that element is
disabled. Enabled is not the same as currently shown. Defaults to `true`.

Each concrete subclass — [`Class.PlayerListConfiguration`](PlayerListConfiguration.md),
[`Class.SelfViewConfiguration`](SelfViewConfiguration.md), and [`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md) —
inherits this property to toggle its respective element.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
