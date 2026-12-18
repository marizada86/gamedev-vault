---
title: "Bone"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Bone.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Bone.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Bone
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9fe3c4fd8c1e5fd402313b384a2b43d262e9288f8c30bcfce0ccdd748274dc73
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Bone

Bones are non-rendered objects that drive the movement of one or more parts
for the purposes of animation, or creating clothing and characters.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Attachment

## Description

Bones are non-rendered objects that drive the movement of one or more parts
for the purposes of animation, or creating clothing and characters. Bones are
part of a [`Class.Model`](Model.md) or [`Class.MeshPart`](MeshPart.md) object's skeletal **rig** that you
typically access and animate through the
[Animation Editor](../../../animation/editor.md).

Rigs are created during the modeling process in third-party software such as
Blender or Maya. After importing the rigged model into Studio, you can add the
model directly to your experience, or save and share the model as an asset.
See [Rigging](../../../art/modeling/rigging.md) for more details on creating
and using rigged models.

Note that you can parent [`Bones`](Bone.md) under other [`Bones`](Bone.md) and
parts. When parenting a bone to another bone, the child bone's world position
will be relative to the parent bone's position, and the hierarchy of parented
[`Class.Bone`](Bone.md) objects can change the behavior of affected parts during posing
or animation.

###### Relationship with Motor6D

To support animations with older rigs using joints, such as [`Class.Motor6D`](Motor6D.md),
you can use the [`Class.Bone.Transform`](Bone.md) property in the same way as
[`Class.Motor6D.Transform`](Motor6D.md). Roblox uses the offset of the bones from the
default pose to drive an animation, and bones are not replicated or
serialized.

###### Bone.CFrame

Bones inherit the [`CFrame`](Attachment.md) property of
[`Attachments`](Attachment.md) which Roblox uses as the bone's reference
position. The inherited [`WorldCFrame`](Attachment.md) and other
world properties return the initial un-transformed position.

## Properties

### Bone.Transform

Determines the current animated offset of the bone in its local space.

**Transform** determines the current animated offset of the bone relative
to its [`CFrame`](Attachment.md). This property is set by Roblox
when animations on skinned meshes are played, although it can be
manipulated manually in a manner similar to [`Class.Motor6D.Transform`](Motor6D.md).

See also:

- [`Class.Motor6D.Transform`](Motor6D.md), a property which plays a similar role in
  character rig animation
- [`TransformedCFrame`](Bone.md) and
  [`TransformedWorldCFrame`](Bone.md), whose values
  are partially determined by this property

- **Type:** `CFrame`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic, Animation
- **simulationAccess:** true

### Bone.TransformedCFrame

Describes the combined [`CFrame`](Attachment.md) offset of the bone
and the current animation offset in the bone local space.

**TransformedCFrame** describes the combined
[`CFrame`](Attachment.md) offset of the bone and the current
animation offset ([`Transform`](Bone.md)) in the bone's local
space.

See also:

- [`Transform`](Bone.md), a property which partially determines
  this property's value
- [`Class.Bone.TransformedWorldCFrame`](Bone.md), a world-space variant of this
  property

- **Type:** `CFrame`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, Animation

### Bone.TransformedWorldCFrame

Describes the combined [`CFrame`](Attachment.md) offset of the bone
and the current animation offset in world space.

**TransformedWorldCFrame** describes the combined
[`CFrame`](Attachment.md) offset of the bone and the current
animation offset ([`Transform`](Bone.md)) in world space.

See also:

- [`Transform`](Bone.md), a property which partially determines
  this property's value
- [`Class.Bone.TransformedCFrame`](Bone.md), a local-space variant of this property

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Derived World Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, Animation
