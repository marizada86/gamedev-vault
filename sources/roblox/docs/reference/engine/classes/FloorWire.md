---
title: "FloorWire"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FloorWire.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FloorWire.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FloorWire
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3dba47b2abfcc2beb4e05448224a9b51d0d9ce354c8e74bf2ddbc0592704eb9f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FloorWire

A FloorWire attempts to make a wire from two of its properties:
[`Class.FloorWire.From`](FloorWire.md) and [`Class.FloorWire.From`](FloorWire.md), which both need to be set
to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase3d
- **Tags:** Deprecated
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new work.

## Description

A FloorWire attempts to make a wire from two of its properties:
[`Class.FloorWire.From`](FloorWire.md) and [`Class.FloorWire.To`](FloorWire.md), which both need to be set to
a [`Class.BasePart`](BasePart.md). It sometimes goes through bricks but the majority of the
time it works fine. It starts at From's center and goes to To's center. Which
side of each one it goes into depends on the BaseParts's positions. It chooses
the fastest route.

## Properties

### FloorWire.CycleOffset

A decimal number between 0 and 1, through which you can control how far
all of the decals are along the wire.

A decimal number between 0 and 1, through which you can control how far
all of the decals are along the wire.

- **Type:** `float`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.From

The object that the FloorWire travels from.

The object that the FloorWire travels from.

- **Type:** `BasePart`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.StudsBetweenTextures

The number of studs between each FloorWire segment.

The number of studs between each FloorWire segment.

- **Type:** `float`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.Texture

Sets the texture to be displayed on the FloorWire.

Sets the texture to be displayed on the FloorWire.

- **Type:** `ContentId`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.TextureSize

Sets the size of the texture used with the FloorWire.

Sets the size of the texture used with the FloorWire.

- **Type:** `Vector2`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.To

The object that the FloorWire travels to.

The object that the FloorWire travels to.

- **Type:** `BasePart`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.Velocity

The speed that the textures flow along the wire.

The speed that the textures flow along the wire.

- **Type:** `float`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### FloorWire.WireRadius

The radius of the wire.

The radius of the wire.

- **Type:** `float`
- **Deprecated:** The FloorWire object has been deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
