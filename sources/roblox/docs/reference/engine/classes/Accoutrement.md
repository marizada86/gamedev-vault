---
title: "Accoutrement"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Accoutrement.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Accoutrement.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Accoutrement
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 46276ecbe9da5f52f95793d9b7553da58f08e06dc3e26c0c4284cff597607fb8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Accoutrement

An object that can attach to a player's character.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Descendants:** Accessory, Hat

## Description

An Accoutrement welds its child [`part`](Part.md) called "Handle" to the
player's character. You can change the position and rotation of the Handle
part using the [`AttachmentPos`](Accoutrement.md),
[`Right`](Accoutrement.md),
[`Forward`](Accoutrement.md), and
[`Up`](Accoutrement.md) properties.

Parts descending from an accoutrement are massless when attach to other parts
(e.g. with a Weld) as long as they are not the root part of the assembly that
[`GetRootPart()`](BasePart.md) returns.
[`GetMass()`](BasePart.md) returns 0 for parts in this case, and it
doesn't add to the total mass or rotational inertia of the Assembly.

This doesn't apply to a part descending from an accoutrement when an
accoutrement welds to another part that is massless or one if its parts
otherwise becomes root. This also doesn't apply for the root part, and it has
mass like a normal part.

## Properties

### Accoutrement.AttachmentForward

Sets the offset position of the object on the Player.

Sets the offset position of the object on the Player.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### Accoutrement.AttachmentPoint

The exact CFrame of the Accoutrement.

The exact CFrame of the Accoutrement.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Accoutrement.AttachmentPos

Sets the position of the object on the Player.

Sets the position of the object on the Player.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### Accoutrement.AttachmentRight

Sets the offset position of the object on the Player.

Sets the offset position of the object on the Player.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### Accoutrement.AttachmentUp

Sets the offset position of the object on the Player.

Sets the offset position of the object on the Player.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
