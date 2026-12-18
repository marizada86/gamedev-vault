---
title: "Accessory"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Accessory.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Accessory.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Accessory
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 47a5b378becd11fddbaf9a980097254c6da4dba65b37d4403422bf2904fe1889
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Accessory

An item that a Character can wear.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Accoutrement

## Description

The Accessory Instance is the parent Instance of all accessories (regardless
of their specific accessory type). It typically has a child Handle with a
child Attachment and a WrapLayer in the case of Layered Clothing.

The Accessory class is the successor to the legacy Hat system. It's
cross-compatible with both the legacy R6 character system and the new R15
character system.

If you insert an [`Class.Attachment`](Attachment.md) into the Accessory's Handle with the same
name as an [`Class.Attachment`](Attachment.md) in one of the character's limbs, they connect
and ignore properties inherited from the [`Class.Accoutrement`](Accoutrement.md) class.
Otherwise, the Accessory functions identically to a [`Class.Hat`](Hat.md).

Note: If there are two matching `Attachments`, the resulting [`Class.Weld`](Weld.md) is a
child of the Accessory's Handle. This differs from the legacy behavior of Hats
where the Weld is always a child of the Head of the character.

## Properties

### Accessory.AccessoryType

Specifies the AccessoryType of the Accessory (eg. Hat, Tshirt, Waist).

Specifies the AccessoryType of the Accessory. Is
[`AccessoryType.Unknown`](../enums/AccessoryType.md) unless you equip the Accessory
through the player spawning process or
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md). If available on the Marketplace,
you can set [`Enum.AccessoryType`](../enums/AccessoryType.md) to categorize the Accessory item (for
example, "Hat" or "Face").

- **Type:** `AccessoryType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
