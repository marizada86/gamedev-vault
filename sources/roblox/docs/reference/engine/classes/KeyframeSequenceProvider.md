---
title: "KeyframeSequenceProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/KeyframeSequenceProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/KeyframeSequenceProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/KeyframeSequenceProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 23f143ae727d525d47f1488a0a1dd9b1380ff7b51cc121ff31c296d1612a7d70
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyframeSequenceProvider

Provides functions to load and preview [`Class.KeyframeSequence`](KeyframeSequence.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Deprecated:** This service is deprecated and does not support the newer
[`Class.AnimationClip`](AnimationClip.md). It's recommended to use [`Class.AnimationClipProvider`](AnimationClipProvider.md)
instead.
- **Code samples:** KeyframeSequenceProvider-RegisterKeyframeSequence

## Description

The **KeyframeSequenceProvider** service provides functions to load and
preview [`KeyframeSequences`](KeyframeSequence.md). It includes a number of
functions that are useful when working with [`Animations`](Animation.md).

A [`Class.KeyframeSequence`](KeyframeSequence.md) stores a series of [`Poses`](Pose.md) that encode
the hierarchy and motion of an animation. The animation data Roblox uses in
the playback of an animation, referenced by the [`Class.Animation.AnimationId`](Animation.md)
property, can be constructed from a [`Class.KeyframeSequence`](KeyframeSequence.md).
[`KeyframeSequences`](KeyframeSequence.md) are usually created by the Roblox
[Animation Editor](../../../animation/editor.md) but can be created through
other plugins or even manually.

## Methods

### KeyframeSequenceProvider:GetAnimations

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

- **Tags:** Yields, Deprecated
- **Code samples:** KeyframeSequenceProvider-GetAnimations
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `userId` (`User`) — The user ID of the user.

**Returns**

- `Instance` — An [`Class.InventoryPages`](InventoryPages.md) of animations.

### KeyframeSequenceProvider:GetAnimationsAsync

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

This function has a number of potential uses, such as allowing users to
browse and import animations into a custom animation plugin.

- **Tags:** Yields
- **Code samples:** KeyframeSequenceProvider-GetAnimations
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `userId` (`User`) — The user ID of the user.

**Returns**

- `Instance` — An [`Class.InventoryPages`](InventoryPages.md) of animations.

### KeyframeSequenceProvider:GetKeyframeSequence

Returns a [`Class.KeyframeSequence`](KeyframeSequence.md) from a given asset URL.

Returns a [`Class.KeyframeSequence`](KeyframeSequence.md) from a given asset URL.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and can lead to the game freezing until the
animation is loaded. Developers are recommended to use
[`Class.KeyframeSequenceProvider:GetKeyframeSequenceAsync()`](KeyframeSequenceProvider.md) instead.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`ContentId`) — The content ID of the animation.

**Returns**

- `Instance` — The [`Class.KeyframeSequence`](KeyframeSequence.md) found.

### KeyframeSequenceProvider:GetKeyframeSequenceAsync

Returns a KeyframeSequence based on the specified assetId asynchronously.

GetKeyframeSequenceAsync returns a [`Class.KeyframeSequence`](KeyframeSequence.md) based on the
specified assetId. The assetId must correspond to an animation. The
function will yield until the [`Class.KeyframeSequence`](KeyframeSequence.md) is loaded from the
website. Because this is a webcall it should wrapped in a pcall.

- **Tags:** Yields
- **Code samples:** KeyframeSequenceProvider-GetKeyframeSequenceAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`ContentId`) — The content ID of the animation.

**Returns**

- `Instance` — The [`Class.KeyframeSequence`](KeyframeSequence.md) found.

### KeyframeSequenceProvider:GetKeyframeSequenceById

Returns a [`Class.KeyframeSequence`](KeyframeSequence.md) from the supplied assetId.

Returns a [`Class.KeyframeSequence`](KeyframeSequence.md) from the supplied assetId. Can
optionally cache to reduce unnecessary loading freezes.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and can lead to the game freezing until the
animation is loaded. Developers are recommended to use
[`Class.KeyframeSequenceProvider:GetKeyframeSequenceAsync()`](KeyframeSequenceProvider.md) instead.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`int64`) — The content ID of the animation.
- `useCache` (`boolean`) — True if a cached version can be returned.

**Returns**

- `Instance` — The [`Class.KeyframeSequence`](KeyframeSequence.md) found.

### KeyframeSequenceProvider:RegisterActiveKeyframeSequence

Generates a temporary asset ID from a [`Class.KeyframeSequence`](KeyframeSequence.md) that can be
used for localized testing of an animation. Generates an _active://_ URL.

Generates a temporary asset ID from a [`Class.KeyframeSequence`](KeyframeSequence.md) that can be
used for localized testing of an animation.

This function performs the same function to
[`Class.KeyframeSequenceProvider:RegisterKeyframeSequence()`](KeyframeSequenceProvider.md) however this
function generates an _active://_ URL instead of a hash.

The ID generated can be used in an [`Class.Animation.AnimationId`](Animation.md) property
for testing.

The asset ID generated by this function is temporary and cannot be used
outside of Studio. Developers wishing to generate an asset ID that can be
used online should upload the [`Class.KeyframeSequence`](KeyframeSequence.md) to Roblox.

- **Code samples:** KeyframeSequenceProvider-RegisterKeyframeSequence
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `keyframeSequence` (`Instance`) — The [`Class.KeyframeSequence`](KeyframeSequence.md) to be used.

**Returns**

- `ContentId` — A temporary asset ID generated for localized animation playback.

### KeyframeSequenceProvider:RegisterKeyframeSequence

Generates a temporary asset ID from a [`Class.KeyframeSequence`](KeyframeSequence.md) that can be
used for localized testing of an animation. Generates a hash.

Generates a temporary asset ID from a [`Class.KeyframeSequence`](KeyframeSequence.md) that can be
used for localized testing of an animation.

This function performs the same function to
[`Class.KeyframeSequenceProvider:RegisterActiveKeyframeSequence()`](KeyframeSequenceProvider.md) however
this function generates a hash instead of an _active://_ URL.

The ID generated can be used for the [`Class.Animation.AnimationId`](Animation.md)
property to test animations.

The asset ID generated by this function is temporary and cannot be used
outside of Studio. Developers wishing to generate an asset ID that can be
used online should upload the [`Class.KeyframeSequence`](KeyframeSequence.md) to Roblox.

- **Code samples:** KeyframeSequenceProvider-RegisterKeyframeSequence1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `keyframeSequence` (`Instance`) — The [`Class.KeyframeSequence`](KeyframeSequence.md) to be used.

**Returns**

- `ContentId` — A temporary asset ID generated for localized animation playback.
