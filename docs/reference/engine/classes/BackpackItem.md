---
title: "BackpackItem"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BackpackItem.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BackpackItem.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BackpackItem
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d47d7715765adb973b7f7abb454a53a38af050a4959d7a40ef1ae4deca5accf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BackpackItem

BackpackItem is an abstract class for backpack items such as HopperBins and
Tools.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Model
- **Tags:** NotCreatable
- **Descendants:** HopperBin, Tool

## Description

BackpackItem is an abstract class for backpack items such as HopperBins and
Tools.

## Properties

### BackpackItem.TextureContent

The texture icon that is displayed for a tool in the player's backpack.
Only supports asset URIs.

The texture icon that is displayed for a tool in the player's backpack.

This property should be set to the content ID of an image uploaded to the
Roblox website. Only asset URIs are supported for this property.

If this property is left blank, the [`Class.Backpack`](Backpack.md) GUI will display the
name of the tool instead.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### BackpackItem.TextureId

The texture icon that is displayed for a tool in the player's backpack.

The texture icon that is displayed for a tool in the player's backpack.

This property should be set to the content ID of an image uploaded to the
Roblox website.

If this property is left blank, the [`Class.Backpack`](Backpack.md) GUI will display the
name of the tool instead.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
