---
title: "Clothing"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Clothing.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Clothing.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Clothing
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bce3b3d0057496a5e5744dea8730a25da8ba6c131bb29c98a8571046c86b0b8c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Clothing

Clothing is the base class for the [`Class.Shirt`](Shirt.md) and [`Class.Pants`](Pants.md) clothing
objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CharacterAppearance
- **Tags:** NotCreatable
- **Descendants:** Pants, Shirt

## Description

The base class for clothing objects.

## Properties

### Clothing.Color3

Determines the colorization to be applied to the [`Class.Clothing`](Clothing.md) texture.

This property determines the colorization to be applied to the
[`Class.Clothing`](Clothing.md) texture. The default colorization value is
[`Color3.new(1, 1, 1)`](../datatypes/Color3.md) (white), at which no colorization
occurs.

This property is useful for creating outfits that have many different
color variations but share the same basic look, possibly for a character
creator in a roleplaying game or generating a lot of different varied
NPCs.

See also [`Class.ShirtGraphic.Color3`](ShirtGraphic.md) which determines the colorization to
be applied to the [`Class.ShirtGraphic`](ShirtGraphic.md) texture.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
