---
title: "TrussPart"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TrussPart.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TrussPart.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TrussPart
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 14d146728e9cf3eb8e76cddc587ad67ea48c82979d154fc5f9cbd21e2678398f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrussPart

Similar to a [`Class.Part`](Part.md) but with a different visual
[`Style`](TrussPart.md) and the important distinction that default
characters are able to climb it.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePart

## Description

A `TrussPart` is similar to a [`Class.Part`](Part.md) but with a different visual
[`Style`](TrussPart.md) and the important distinction that default
characters are able to climb it.

This part type has significantly more restrictive size limitations than other
parts; it must be `2*2*n` studs where `n` is a multiple of `2` with a maximum
of `512`.

Additionally, this part type does not support styling through the addition of
[`Decals`](Decal.md) or [`Textures`](Texture.md). If you wish to create a
textured and "climbable" [`Class.BasePart`](BasePart.md) but also utilize the climbing
behavior of `TrussPart`, consider setting the
[`Transparency`](BasePart.md) of the `TrussPart` to `1` to make
it invisible, set [`CanCollide`](BasePart.md) on the
[`Class.BasePart`](BasePart.md) to `false`, and then align the climbable surface of the
mesh/model with that of the `TrussPart`.

## Properties

### TrussPart.Style

Sets what the truss looks like.

Sets what the truss looks like, from the following options:

- [`Enum.Style.AlternatingSupports`](../enums/Style.md)
- [`Enum.Style.BridgeStyleSupports`](../enums/Style.md)
- [`Enum.Style.NoSupports`](../enums/Style.md)

- **Type:** `Style`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
