---
title: "WrapDeformer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WrapDeformer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WrapDeformer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WrapDeformer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 32d19b2590b30c9c63c9a1a2a9dd34818e9feffff0ff932299f1215280b7800a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapDeformer

Allows for the real-time deformation of a [`Class.MeshPart`](MeshPart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseWrap

## Description

The [`Class.WrapDeformer`](WrapDeformer.md) object provides a low-resolution cage mesh that pairs
with a [`Class.WrapTarget`](WrapTarget.md) sibling to deform a parent [`Class.MeshPart`](MeshPart.md). The
[`Class.MeshPart`](MeshPart.md) geometry is deformed according to the displacement between
pairs of [`Class.WrapTarget`](WrapTarget.md) cage mesh vertices and [`Class.WrapDeformer`](WrapDeformer.md) cage
mesh vertices. Cage mesh vertices are paired based on UV equivalence.

[`Class.WrapDeformer`](WrapDeformer.md) may be used with avatars or on distinct
[`MeshParts`](MeshPart.md), as long as [`Class.WrapTarget`](WrapTarget.md) children are present
for the parent [`MeshParts`](MeshPart.md). [`Class.WrapDeformer`](WrapDeformer.md) is similar to
[`Class.WrapLayer`](WrapLayer.md) but doesn't require layered clothing and can directly deform
[`MeshParts`](MeshPart.md) for publishing.

## Methods

### WrapDeformer:CreateEditableMeshAsync

Returns an [`Class.EditableMesh`](EditableMesh.md) (currently unskinned) equivalent to the
deformed parent mesh.

Constructs and returns an [`Class.EditableMesh`](EditableMesh.md) corresponding to the
deformed parent mesh geometry. This method respects all updates made to
the deformation inputs prior to the request. It also sets the returned
result's [`FixedSize`](EditableMesh.md) to `true`.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `EditableMesh` — An [`Class.EditableMesh`](EditableMesh.md) matching the deformed parent mesh geometry, with its [`FixedSize`](EditableMesh.md) set to `true`.

### WrapDeformer:GetDeformedCFrameAsync

Returns a [`Datatype.CFrame`](../datatypes/CFrame.md) deformed comparably to the [`Class.MeshPart`](MeshPart.md).

Returns a [`Datatype.CFrame`](../datatypes/CFrame.md) deformed by the same deformation field used
for the geometry of the parent [`Class.MeshPart`](MeshPart.md). This method is useful for
the placement of accessories.

The input and output [`Datatype.CFrame`](../datatypes/CFrame.md) are both in the space of the parent
[`Class.MeshPart`](MeshPart.md); only position (not rotation) will be deformed. This
method respects all updates made to the deformation inputs prior to the
request.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `originalCFrame` (`CFrame`) — The [`Datatype.CFrame`](../datatypes/CFrame.md), expressed in the local space of the parent [`Class.MeshPart`](MeshPart.md), whose position is deformed.

**Returns**

- `CFrame` — A [`Datatype.CFrame`](../datatypes/CFrame.md) in the parent [`Class.MeshPart`](MeshPart.md) space with its position displaced by the same deformation field applied to the parent mesh; rotation is unchanged.

### WrapDeformer:SetCageMeshContent

Sets the cage mesh used to deform against a sibling [`Class.WrapTarget`](WrapTarget.md)
cage mesh.

Sets the cage mesh used to deform the parent [`Class.MeshPart`](MeshPart.md) in
conjunction with a sibling [`Class.WrapTarget`](WrapTarget.md) cage mesh. The `content`
parameter should represent a Roblox mesh asset ID or an
[`Class.EditableMesh`](EditableMesh.md) reference in your [`Class.DataModel`](DataModel.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `content` (`Content`) — A Roblox mesh asset ID or an [`Class.EditableMesh`](EditableMesh.md) reference specifying the cage mesh to deform against the sibling [`Class.WrapTarget`](WrapTarget.md).
- `cageOrigin` (`CFrame?`) — An optional [`Datatype.CFrame`](../datatypes/CFrame.md), in the parent [`Class.MeshPart`](MeshPart.md) space, that sets the cage's [`CageOrigin`](BaseWrap.md). When omitted, the existing [`CageOrigin`](BaseWrap.md) is left unchanged.

**Returns**

- `()`
