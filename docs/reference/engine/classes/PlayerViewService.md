---
title: "PlayerViewService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlayerViewService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlayerViewService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlayerViewService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5c0c45481437f85f1e633faaf339911a3614d12170b4fb5fc2fbcfaede18352f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerViewService

Provides a way to get additional information about a player's view.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[`Class.PlayerViewService`](PlayerViewService.md) provides a way to get additional information about a
player's view.

## Methods

### PlayerViewService:GetDeviceCameraCFrame

Returns a world space [`Datatype.CFrame`](../datatypes/CFrame.md) looking at the player's character.

Returns a world space [`Datatype.CFrame`](../datatypes/CFrame.md) looking at the player's character,
such that setting the current camera's [`Datatype.CFrame`](../datatypes/CFrame.md) will view that
character from the perspective of their device.

This method leverages the device's camera and it only functions on mobile
devices. If no information is available, for example the user is not on a
mobile device or they don't have their camera turned on, this method
returns a [`Datatype.CFrame.identity`](../datatypes/CFrame.md).

- **Code samples:** PlayerViewService-GetDeviceCameraCFrame
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** SensitiveInput

**Parameters**

- `player` (`Player`, default `nil`) — The player for which to get the device camera [`Datatype.CFrame`](../datatypes/CFrame.md).

**Returns**

- `CFrame` — The world space [`Datatype.CFrame`](../datatypes/CFrame.md) looking at the player's character, or a [`Datatype.CFrame.identity`](../datatypes/CFrame.md) (see description).
