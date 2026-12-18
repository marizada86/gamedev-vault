---
title: "Animation"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Animation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Animation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Animation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5358adc95cc0a34a2166f4ac15ee9710a94d87fc481cb89782e4a24301166da3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Animation

References an animation asset which can be loaded by an
[`Class.AnimationController`](AnimationController.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance

## Description

An object that references an animation asset
([`AnimationId`](Animation.md)) which can be loaded by an
[`Class.AnimationController`](AnimationController.md).

###### Loading an Animation on Client or Server

In order for [`AnimationTracks`](AnimationTrack.md) to replicate correctly,
it's important to know when they should be loaded on the client or on the
server:

- If an [`Class.Animator`](Animator.md) is a descendant of a [`Class.Humanoid`](Humanoid.md) or
  [`Class.AnimationController`](AnimationController.md) in a player's [`Class.Player.Character`](Player.md),
  animations started on that player's client will be replicated to the server
  and other clients.

- If the [`Class.Animator`](Animator.md) is **not** a descendant of a player character, its
  animations must be loaded and started on the server to replicate.

The [`Class.Animator`](Animator.md) object must be initially created on the server and
replicated to clients for animation replication to work at all. If an
[`Class.Animator`](Animator.md) is created locally, then
[`AnimationTracks`](AnimationTrack.md) loaded with that [`Class.Animator`](Animator.md) will
not replicate.

See also [Animation Editor](../../../animation/editor.md) and
[Using Animations](../../../animation/using.md) to learn how to create and add
pre-built or custom animations to your game.

## Properties

### Animation.AnimationContent

A reference to the animation asset associated with this [`Class.Animation`](Animation.md).

The [`Datatype.Content`](../datatypes/Content.md)-typed reference to the animation asset for this
[`Class.Animation`](Animation.md). It is the underlying storage for
[`AnimationId`](Animation.md) and accepts animation asset
URIs; setting either property updates the other.

Requires `Animation` security and is not accessible from regular scripts.
For most use cases, use [`AnimationId`](Animation.md) instead,
which provides unrestricted access to the same animation reference as a
string content ID.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### Animation.AnimationId

Asset ID of the animation an [`Class.Animation`](Animation.md) object is referencing.

This property is the asset ID of the animation an [`Class.Animation`](Animation.md) object
is referencing. Once an animation has been created and uploaded to Roblox,
the ID can be copied from the
[Creator Dashboard](https://create.roblox.com/dashboard/creations?activeTab=Animation).

Note that the animation will need to be loaded onto an
[`Class.AnimationTrack`](AnimationTrack.md) in order to play it.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
