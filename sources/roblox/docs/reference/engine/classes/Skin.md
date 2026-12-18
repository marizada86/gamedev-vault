---
title: "Skin"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Skin.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Skin.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Skin
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 229fdbecd91d409cb70080704eeb7acd11b28f5ab8f850712a4421f6c895e0e1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Skin

Historically changed the colors of body parts to match the
[`Class.Skin.SkinColor`](Skin.md) property. Superseded by the [`Class.BodyColors`](BodyColors.md) class.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CharacterAppearance
- **Tags:** Deprecated
- **Deprecated:** This object has been deprecated and superseded by [`Class.BodyColors`](BodyColors.md). The Skin
object does not function on R15 characters and should not be used for new
work. [`Class.BodyColors`](BodyColors.md) functions with R15 characters and allows the colors
of each limb to be set individually.

## Description

The Skin object, when placed into a humanoid model, will change the colors all
body parts of the torso, head, etc, to value of the [`Class.Skin.SkinColor`](Skin.md)
property.

Superseded by the [`Class.BodyColors`](BodyColors.md) class.

## Properties

### Skin.SkinColor

- **Type:** `BrickColor`
- **Deprecated:** This object has been deprecated and superseded by [`Class.BodyColors`](BodyColors.md). The
Skin object does not function on R15 characters and should not be used for
new work. [`Class.BodyColors`](BodyColors.md) functions with R15 characters and allows the
colors of each limb to be set individually.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
