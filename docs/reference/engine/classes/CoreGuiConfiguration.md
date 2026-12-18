---
title: "CoreGuiConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CoreGuiConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CoreGuiConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CoreGuiConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3f0ae374322c37be16e2c547bf6b07173f15c368f27d4f235e78d4a10b75492
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CoreGuiConfiguration

Service that groups the configuration objects controlling Roblox's built-in
[`Class.CoreGui`](CoreGui.md) elements.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[`Class.CoreGuiConfiguration`](CoreGuiConfiguration.md) is a service that groups the per-element
configuration objects controlling Roblox's built-in [`Class.CoreGui`](CoreGui.md) elements.
When it is added to the data model, it automatically creates one child of each
configuration type — [`Class.PlayerListConfiguration`](PlayerListConfiguration.md),
[`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md), and [`Class.SelfViewConfiguration`](SelfViewConfiguration.md) — and
exposes each of them through a property of the same name.

Each child configuration object inherits
[`Enabled`](BaseCoreGuiConfiguration.md) to toggle whether its
corresponding core GUI element is displayed.

## Properties

### CoreGuiConfiguration.CapturesViewConfiguration

References the [`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md) object that controls the
built-in captures view.

References the [`Class.CapturesViewConfiguration`](CapturesViewConfiguration.md) object that controls the
built-in captures view — the [`Class.CoreGui`](CoreGui.md) element that lets players
browse and manage the screenshots and video captures they take within an
experience. The service creates this child automatically, so the property
refers to that instance for the lifetime of the service.

- **Type:** `CapturesViewConfiguration`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Capture

### CoreGuiConfiguration.PlayerListConfiguration

References the [`Class.PlayerListConfiguration`](PlayerListConfiguration.md) object that controls the
built-in player list.

References the [`Class.PlayerListConfiguration`](PlayerListConfiguration.md) object that controls the
built-in player list — the [`Class.CoreGui`](CoreGui.md) element that displays the
players currently in the experience. The service creates this child
automatically, so the property refers to that instance for the lifetime of
the service.

- **Type:** `PlayerListConfiguration`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### CoreGuiConfiguration.SelfViewConfiguration

References the [`Class.SelfViewConfiguration`](SelfViewConfiguration.md) object that controls the
built-in self view.

References the [`Class.SelfViewConfiguration`](SelfViewConfiguration.md) object that controls the
built-in self view — the [`Class.CoreGui`](CoreGui.md) element that shows players a
preview of their own camera feed. The service creates this child
automatically, so the property refers to that instance for the lifetime of
the service.

- **Type:** `SelfViewConfiguration`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
