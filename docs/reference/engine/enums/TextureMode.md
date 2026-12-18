---
title: "TextureMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextureMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextureMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextureMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 66ba73c17b5b5c2b3eb50a923bc34c2b1939596dcc0f9c2b82ccf61238576f7b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextureMode

Describes how the texture of a [`Class.Trail`](../classes/Trail.md) or [`Class.Beam`](../classes/Beam.md) behaves.

- **Kind:** enum

## Description

Describes how the texture of a [`Class.Trail`](../classes/Trail.md) or [`Class.Beam`](../classes/Beam.md) behaves.

## Items

- **Stretch** (value 0) — For a [`Class.Trail`](../classes/Trail.md), the texture will stretch out based on the lifetime of the trail, and shrink inwards if the trail's attachments stop moving. For a [`Class.Beam`](../classes/Beam.md), the texture will repeat [`TextureLength`](../classes/Beam.md) times across the beam's overall length. See [here](../../../effects/beams.md#texture-lengthmode) for details.
- **Wrap** (value 1) — For a [`Class.Trail`](../classes/Trail.md), the texture will be tiled as the length of the trail changes, but the textures will remain stationary relative to their attachments. For a [`Class.Beam`](../classes/Beam.md), the texture repetitions will equal the beam's overall length (in&nbsp;studs) divided by its [`TextureLength`](../classes/Beam.md). See [here](../../../effects/beams.md#texture-lengthmode) for details.
- **Static** (value 2) — For a [`Class.Trail`](../classes/Trail.md), the texture will be rolled out as the attachments move, and they will remain in place until their lifetime is met. This setting is ideal for trail textures that should appear "stamped" where rendered, such as paw prints or tire tracks. This value is not supported for [`Class.Beam`](../classes/Beam.md) and therefore behaves identically to **Wrap**.
