---
title: "CharacterMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CharacterMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CharacterMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CharacterMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 42d14f62525ff19c994361cbf4138e32c683d1c735b5d92a49b7d6daeca630f2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CharacterMesh

Modifies the appearance of an R6 body part.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CharacterAppearance

## Description

This property modifies the appearance of an R6 body part. It has no effect in
R15 characters.

## Properties

### CharacterMesh.BaseTextureContent

The base texture applied to the mesh, as a [`Datatype.Content`](../datatypes/Content.md) value.

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of
[`Class.CharacterMesh.BaseTextureId`](CharacterMesh.md), holding the base texture applied to
the R6 body part's mesh. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris). Can be
overridden by Shirts, Pants, T-Shirts, and
[`Class.CharacterMesh.OverlayTextureContent`](CharacterMesh.md). Defaults to empty
[`Datatype.Content`](../datatypes/Content.md).

Underlying storage for legacy [`Class.CharacterMesh.BaseTextureId`](CharacterMesh.md): the two
stay in sync. Like the rest of [`Class.CharacterMesh`](CharacterMesh.md), it only affects R6
characters.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.BaseTextureId

The texture of a CharacterMesh. It can be overridden by Shirts, Pants,
T-Shirts, and the [`Class.CharacterMesh.OverlayTextureId`](CharacterMesh.md) property.

The texture of a CharacterMesh. It can be overridden by Shirts, Pants,
T-Shirts, and the [`Class.CharacterMesh.OverlayTextureId`](CharacterMesh.md) property.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.BodyPart

The part of the Character's body that is affected.

The part of the Character's body that is affected.

- **Type:** `BodyPart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.MeshContent

The mesh applied to the body part given by [`Class.CharacterMesh.BodyPart`](CharacterMesh.md),
as a [`Datatype.Content`](../datatypes/Content.md) value.

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of [`Class.CharacterMesh.MeshId`](CharacterMesh.md).
Loads a mesh and applies it to the body part given by
[`Class.CharacterMesh.BodyPart`](CharacterMesh.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris). Defaults to
empty [`Datatype.Content`](../datatypes/Content.md).

Underlying storage for legacy [`Class.CharacterMesh.MeshId`](CharacterMesh.md): the two stay
in sync. Like the rest of [`Class.CharacterMesh`](CharacterMesh.md), it only affects R6
characters.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.MeshId

Used to load a mesh file, and apply it to the given BodyPart.

Used to load a mesh file, and apply it to the given BodyPart.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.OverlayTextureContent

The overlay texture that covers Shirts, Pants, T-Shirts, and the base
texture, as a [`Datatype.Content`](../datatypes/Content.md) value.

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of
[`Class.CharacterMesh.OverlayTextureId`](CharacterMesh.md). The overlay covers Shirts, Pants,
T-Shirts, and [`Class.CharacterMesh.BaseTextureContent`](CharacterMesh.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris). Defaults to
empty [`Datatype.Content`](../datatypes/Content.md).

Setting either `OverlayTextureContent` or
[`Class.CharacterMesh.OverlayTextureId`](CharacterMesh.md) updates the other; both reflect the
same texture. Like the rest of [`Class.CharacterMesh`](CharacterMesh.md), it only affects R6
characters.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### CharacterMesh.OverlayTextureId

The assetId of the overlay texture. The overlay covers Shirts, Pants,
T-Shirts, and the [`Class.CharacterMesh.BaseTextureId`](CharacterMesh.md).

The assetId of the overlay texture. The overlay covers Shirts, Pants,
T-Shirts, and the [`Class.CharacterMesh.BaseTextureId`](CharacterMesh.md).

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
