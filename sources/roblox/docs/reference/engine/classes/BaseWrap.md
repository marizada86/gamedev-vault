---
title: "BaseWrap"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BaseWrap.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BaseWrap.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BaseWrap
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b0cb0bb459a93dbba8e329cf2511df931a26060525427447124b78810f11e73e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BaseWrap

Abstract base class for [`Class.WrapTarget`](WrapTarget.md) and [`Class.WrapLayer`](WrapLayer.md) that stores
cage mesh data for layered clothing deformation.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** WrapDeformer, WrapLayer, WrapTarget

## Description

The base class for [`Class.WrapTarget`](WrapTarget.md) and [`Class.WrapLayer`](WrapLayer.md) objects. Note that
[`Class.MeshPart`](MeshPart.md) is the only valid parent type for [`Class.BaseWrap`](BaseWrap.md) and that
it behaves more like a component of [`Class.MeshPart`](MeshPart.md) than an independent
object.

## Properties

### BaseWrap.CageMeshContent

The cage mesh this wrap uses to deform geometry, stored as a
[`Datatype.Content`](../datatypes/Content.md) value.

The cage mesh this wrap uses to deform geometry, stored as a
[`Datatype.Content`](../datatypes/Content.md) value that can reference an uploaded mesh asset or an
in-memory [`Class.EditableMesh`](EditableMesh.md). Set automatically by the Importer. It is
the backing store for [`Class.BaseWrap.CageMeshId`](BaseWrap.md): that property reads the
mesh ID from this content, and setting either keeps both in sync and
raises a change on both.

Defaults to an empty [`Datatype.Content`](../datatypes/Content.md). Without a valid cage, the wrap
cannot contribute to layered clothing deformation for [`Class.WrapLayer`](WrapLayer.md) or
[`Class.WrapTarget`](WrapTarget.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.CageMeshId

Asset ID for cage mesh.

This property is set up automatically by the 3D Importer.

Asset ID for cage mesh.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.CageOrigin

Cage mesh offset relative to parent [`Class.MeshPart`](MeshPart.md).

This property is set up automatically by the 3D Importer.

Cage mesh offset relative to parent [`Class.MeshPart`](MeshPart.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.CageOriginWorld

Cage mesh offset in world space.

Cage mesh offset in world space.

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### BaseWrap.HSRAssetId

Asset ID for the hidden surface removal (HSR) data used by layered
clothing.

This property is not accessible through scripts but is viewable in the
Properties window for any [`Class.BaseWrap`](BaseWrap.md) object. It references
precomputed data that determines which mesh triangles are hidden when
clothing layers overlap.

- **Type:** `ContentId`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.HSRContent

The hidden surface removal data for this wrap, stored as a
[`Datatype.Content`](../datatypes/Content.md) value.

Hidden surface removal (HSR) data for this wrap, stored as a
[`Datatype.Content`](../datatypes/Content.md) value that references a precomputed mesh asset. It is
the backing store for [`Class.BaseWrap.HSRAssetId`](BaseWrap.md): that property reads the
asset ID from this content, and setting either keeps both in sync.

The content determines which mesh triangles are hidden when clothing
layers overlap so occluded geometry can be culled during layered clothing
deformation. Generated automatically when a [`Class.BaseWrap`](BaseWrap.md) is published;
you do not need to set it manually.

- **Type:** `Content`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.ImportOrigin

Describes where a global zero was while authoring the cage mesh in an
asset creation tool.

This property is set up automatically by the 3D Importer.

Describes where a global zero was while authoring the cage mesh in an
asset creation tool such as Blender or Maya. This property is not used by
the deformer but it is useful for tools/aligning scripts, for example
aligning two parts by matching their pivots as follows:

- **Type:** `CFrame`
- **Code samples:** BaseWrap-ImportOrigin
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BaseWrap.ImportOriginWorld

Describes where the origin (in world space) was while authoring the cage
mesh in an asset creation tool.

Describes where the origin (in world space) was while authoring the cage
mesh in an asset creation tool such as Blender or Maya.

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
