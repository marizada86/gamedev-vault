---
title: "WrapLayer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WrapLayer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WrapLayer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WrapLayer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2a133d3915249e5c338f54224465819efa8ad13bf18449bd5c45130442d59587
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapLayer

The WrapLayer object defines a 3D accessory's inner and outer surfaces and
other properties related to layering accessories. These surfaces, or the Inner
Cage and Outer Cage, are similar to collision boxes, and describe the surfaces
of which other 3D accessories can be placed without clipping or breaking.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseWrap

## Description

The WrapLayer object defines a 3D accessory's inner and outer surfaces and
other properties related to layering accessories. These surfaces, or the Inner
Cage and Outer Cage, are similar to collision boxes, and describe the surfaces
of which other 3D accessories can be placed without clipping or breaking.

Internally, WrapLayer also uses the UV layout of the Inner and Outer cages to
match coordinates to another 3D object's cage. This powers the deformation of
objects around differently shaped avatars and underlying accessories.

## Properties

### WrapLayer.AutoSkin

Determines whether this WrapLayer automatically transfers skinning data
from the underlying body mesh to the clothing mesh.

Determines whether this WrapLayer automatically transfers skinning data
from the underlying body mesh to the clothing mesh. When set to
[`EnabledOverride`](../enums/WrapLayerAutoSkin.md), skinning is
applied regardless of whether the clothing mesh already has skinning data.
When set to [`EnabledPreserve`](../enums/WrapLayerAutoSkin.md),
skinning is only applied if the mesh does not already have skinning data.

This property requires [`Class.StarterPlayer.LoadCharacterLayeredClothing`](StarterPlayer.md)
to be set to `Enabled` (or `Default`) in order to function. When layered
clothing is disabled, the auto-skinning pipeline does not run and this
property has no effect.

For more information, see
[Automatic Skinning Transfer](../../../avatar/automatic-skinning-transfer.md).

- **Type:** `WrapLayerAutoSkin`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.BindOffset

[`Datatype.CFrame`](../datatypes/CFrame.md) is used to adjust a binding point for clothing item
mesh. Could be used to move and rotate clothing items. This property is
intended for fine-tuning only and it is heavily optional.

This property is intended for fine-tuning purposes and is highly optional.

[`Datatype.CFrame`](../datatypes/CFrame.md) to adjust a binding point for a clothing item mesh.
Allows for fine-tuning of clothing items (slight adjustment of
position/rotation to get a unique look) in contexts such as community-made
avatar editors.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tuning
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.Color

Sets color used for the debug rendering. See [`Class.WrapTarget.DebugMode`](WrapTarget.md).

Sets color used for the debug rendering. See [`Class.WrapTarget.DebugMode`](WrapTarget.md)

- **Type:** `Color3`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### WrapLayer.DebugMode

Allows switching between different debugging visualization modes for cage
meshes.

Allows switching between different debugging visualization modes for cage
meshes.

- **Type:** `WrapLayerDebugMode`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### WrapLayer.Enabled

Allows for disabling of the [`Class.WrapLayer`](WrapLayer.md) object as if it does not
exist.

Allows for disabling of the [`Class.WrapLayer`](WrapLayer.md) object as if it does not
exist.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.NonUniformScaleContent

A fitting map that, per vertex, allows the layer's fit to move and scale
along the avatar root's X, Y, and Z axes independently, without rotating.

A fitting map that, per vertex, allows the layer's fit to move and scale
along the avatar root's X, Y, and Z axes independently (non-uniform
scale), without rotating.

The map is a single-channel 8-bit image read in UV space; only the red
channel is used. For each garment vertex, the red value at that vertex's
UV coordinate, divided by 255, controls how much the vertex may deviate
from the layer's default fit toward this transform: `0` keeps the vertex
on its default fit, `255` allows full translation and per-axis scaling
along the avatar root's axes, and intermediate values blend between the
two. Where a vertex has nonzero values in more than one fitting map on the
same [`Class.WrapLayer`](WrapLayer.md)
([`RotateUniformScaleContent`](WrapLayer.md),
[`UniformScaleContent`](WrapLayer.md),
`NonUniformScaleContent`), only the map with the largest value at that
vertex applies, at its own value.

Defaults to an empty [`Datatype.Content`](../datatypes/Content.md), which applies no
non-uniform-scale constraint to the layer.

- **Type:** `Content`
- **Code samples:** WrapLayer-FittingMaps
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** FittingMaps
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.Order

Controls the composition order for layered clothing.

Controls the composition order for layered clothing. Clothing items with
higher order will appear on top of clothing items with lower order. If two
items have the same order, the deformer composition order is ambiguous and
depends on serialization order. Default value is 1.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.Puffiness

Controls how much underlying clothing items inflate the current clothing
item.

Controls how much underlying clothing items inflate the current clothing
item.

Valid range is -1 to 1. A value of -1 compresses the clothing, body, and
all underlying layers such that the clothing itself takes the shape of the
body. A value of 0 makes the clothing item fit as if it was the only piece
of clothing being worn, compressing all underlying layers. A value of 1
(default) never compresses anything and infinitely inflates over
underlying clothing items.

- **Type:** `float`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.ReferenceMeshContent

The reference mesh that defines the Inner Cage of the [`Class.WrapLayer`](WrapLayer.md),
stored as a [`Datatype.Content`](../datatypes/Content.md) value.

The reference mesh that defines the inner cage of a [`Class.WrapLayer`](WrapLayer.md),
stored as a [`Datatype.Content`](../datatypes/Content.md) value. Together with the outer cage from
[`CageMeshContent`](BaseWrap.md), the inner cage describes
the surfaces used to fit and deform the accessory around an avatar and
underlying accessories without clipping. A [`Class.WrapLayer`](WrapLayer.md) is only
considered valid once both its cage mesh and its reference mesh are set.

The reference mesh establishes the standard topology and UV coordinates
used for index matching. It is expected that for all catalog avatars this
points to one of the 15 standard reference meshes provided by Roblox, but
for some NPCs or a custom avatar system it might point to a different
mesh. This property is normally set up automatically by the Importer.

This [`Datatype.Content`](../datatypes/Content.md)-typed property is the successor to
[`Class.WrapLayer.ReferenceMeshId`](WrapLayer.md) and reads and writes the same underlying
storage. Defaults to an empty [`Datatype.Content`](../datatypes/Content.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.ReferenceMeshId

AssetID for reference mesh used to define Inner Cage of a 3D object.

AssetID for reference mesh used to define Inner Cage of a 3D object

Reference mesh is used to define standard topology and UV coordinates for
index matching. It is expected that for all catalog avatars, this will
point to one of 15 standard reference meshes provided by Roblox. But for
some NPCs or a custom avatar system, this might point to other meshes.

Note: this property is set up automatically by the FBX importer

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.ReferenceOrigin

Reference mesh offset relative to parent MeshPart (in the parent MeshPart
space)

Note: this property is set up automatically by the FBX importer.

Reference mesh offset relative to parent MeshPart (in the parent MeshPart
space)

Note: this property is set up automatically by the FBX importer

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.ReferenceOriginWorld

Reference mesh offset relative to parent MeshPart (in the world space)

Note: this property is set up automatically by the FBX importer.

Reference mesh offset relative to parent MeshPart (in the world space)

Note: this property is set up automatically by the FBX importer

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### WrapLayer.RotateUniformScaleContent

A fitting map that, per vertex, allows the layer's fit to move, rotate,
and uniformly scale.

A fitting map that, per vertex, allows the layer's fit to move, rotate,
and uniformly scale.

The map is a single-channel 8-bit image read in UV space; only the red
channel is used. For each garment vertex, the red value at that vertex's
UV coordinate, divided by 255, controls how much the vertex may deviate
from the layer's default fit toward this transform: `0` keeps the vertex
on its default fit, `255` allows full translation, rotation, and uniform
scaling, and intermediate values blend between the two. Where a vertex has
nonzero values in more than one fitting map on the same [`Class.WrapLayer`](WrapLayer.md)
(`RotateUniformScaleContent`,
[`UniformScaleContent`](WrapLayer.md),
[`NonUniformScaleContent`](WrapLayer.md)), only the
map with the largest value at that vertex applies, at its own value.

Defaults to an empty [`Datatype.Content`](../datatypes/Content.md), which applies no
rotate-and-uniform-scale constraint to the layer.

- **Type:** `Content`
- **Code samples:** WrapLayer-FittingMaps
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** FittingMaps
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.ShrinkFactor

Allows slight shrinking/expanding of the resulting render mesh, without
affecting any other layers.

This property is intended for fine-tuning purposes and is highly optional.

Allows slight shrinking/expanding of the resulting render mesh, without
affecting any other layers. This is useful in rare cases when the clothing
mesh does not precisely fit the underlying clothing layers (the cage is
usually slightly overestimated atop the real shape to avoid layer
interpenetration). Even slight overestimation has the tendency to
accumulate, especially when there are a lot of layers. While this is
usually not critical, some items like backpacks may be problematic.

Valid range is -1 to 1. A value of -1 will maximally expand while a value
of 1 will maximally shrink. A value of 0 (default) has no effect.

- **Type:** `float`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tuning
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.TargetShaping

Controls how strongly this layer's inner cage is held to the underlying
body or clothing it wraps, versus being allowed to reshape to fit this
layer.

Controls how strongly this layer's inner cage is held to the underlying
body or clothing it wraps, versus being allowed to reshape to fit this
layer.

Valid range is `0` to `1`. A value of `0` (default) holds the inner cage
to the underlying target most strongly. A value of `1` removes that
penalty entirely, allowing the inner cage to reshape freely to fit the
layer. Intermediate values blend between the two. This property only
affects layers that have at least one fitting map set
([`RotateUniformScaleContent`](WrapLayer.md),
[`UniformScaleContent`](WrapLayer.md),
[`NonUniformScaleContent`](WrapLayer.md)); it has
no effect on a layer with no fitting maps set.

- **Type:** `float`
- **Code samples:** WrapLayer-FittingMaps
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** FittingMaps
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapLayer.UniformScaleContent

A fitting map that, per vertex, allows the layer's fit to move and
uniformly scale, without rotating.

A fitting map that, per vertex, allows the layer's fit to move and
uniformly scale, without rotating.

The map is a single-channel 8-bit image read in UV space; only the red
channel is used. For each garment vertex, the red value at that vertex's
UV coordinate, divided by 255, controls how much the vertex may deviate
from the layer's default fit toward this transform: `0` keeps the vertex
on its default fit, `255` allows full translation and uniform scaling, and
intermediate values blend between the two. Where a vertex has nonzero
values in more than one fitting map on the same [`Class.WrapLayer`](WrapLayer.md)
([`RotateUniformScaleContent`](WrapLayer.md),
`UniformScaleContent`,
[`NonUniformScaleContent`](WrapLayer.md)), only the
map with the largest value at that vertex applies, at its own value.

Defaults to an empty [`Datatype.Content`](../datatypes/Content.md), which applies no uniform-scale
constraint to the layer.

- **Type:** `Content`
- **Code samples:** WrapLayer-FittingMaps
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** FittingMaps
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
