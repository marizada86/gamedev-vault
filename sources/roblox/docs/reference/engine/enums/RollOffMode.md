---
title: "RollOffMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RollOffMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RollOffMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RollOffMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a2e530c2bb1571f69242b970786b48e87ff7bc7d93c979d3c066fd33dbf52b74
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RollOffMode

How [`Sounds`](../classes/Sound.md) parented to a [`Class.BasePart`](../classes/BasePart.md) or [`Class.Attachment`](../classes/Attachment.md)
attenuate (fade out) as the distance between the listener and the parent
increases.

- **Kind:** enum

## Description

Enum which determines how [`Sounds`](../classes/Sound.md) parented to a [`Class.BasePart`](../classes/BasePart.md)
or [`Class.Attachment`](../classes/Attachment.md) attenuate (fade out) as the distance between the
listener and the parent increases.

## Items

- **Inverse** (value 0) — Volume attenuates from [`Class.Sound.RollOffMinDistance`](../classes/Sound.md) in an inverse manner, mirroring how sounds attenuate in the real world. This is done through [`Class.Sound.RollOffMinDistance`](../classes/Sound.md)/`distance`, where `distance` is the [`Datatype.Vector3.Magnitude`](../datatypes/Vector3.md) between the audio source and the audio listener.
- **Linear** (value 1) — Volume attenuates between [`Class.Sound.RollOffMinDistance`](../classes/Sound.md) and [`Class.Sound.RollOffMaxDistance`](../classes/Sound.md) with a linear relationship. This is done through ([`Class.Sound.RollOffMaxDistance`](../classes/Sound.md)/`distance`)/([`Class.Sound.RollOffMaxDistance`](../classes/Sound.md)-[`Class.Sound.RollOffMinDistance`](../classes/Sound.md)), where `distance` is the [`Datatype.Vector3.Magnitude`](../datatypes/Vector3.md) between the audio source and the audio listener.
- **LinearSquare** (value 2) — Volume attenuates between [`Class.Sound.RollOffMinDistance`](../classes/Sound.md) and [`Class.Sound.RollOffMaxDistance`](../classes/Sound.md) with a linear squared relationship. This is done through squaring `Linear`.
- **InverseTapered** (value 3) — A hybrid model which follows the `Inverse` model when close to [`Class.Sound.RollOffMinDistance`](../classes/Sound.md) and the `LinearSquare` model when close to [`Class.Sound.RollOffMaxDistance`](../classes/Sound.md). This is done by taking the lesser of `Inverse` and `LinearSquare`.
