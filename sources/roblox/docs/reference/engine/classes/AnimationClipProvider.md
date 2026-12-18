---
title: "AnimationClipProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationClipProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationClipProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationClipProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 376ee9465361f50acbc2556a9985e2ddd2475c108238e2752c60f5c1f90d6a95
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationClipProvider

Provides functions to load and preview [`AnimationClips`](AnimationClip.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Provides functions to load and preview [`AnimationClips`](AnimationClip.md).
It includes a number of functions that are useful when working with an
[`Class.Animation`](Animation.md).

The [`Class.AnimationClipProvider`](AnimationClipProvider.md) replaces the deprecated
[`Class.KeyframeSequenceProvider`](KeyframeSequenceProvider.md) that was used to download `KeyframeSequences`
by content ID.

The AnimationClipProvider has a number of uses.

- Download the [`Class.AnimationClip`](AnimationClip.md) associated with an animation content ID
  from the Roblox website, regardless of the underlying type of
  [`Class.AnimationClip`](AnimationClip.md) ([`Class.KeyframeSequence`](KeyframeSequence.md) or [`Class.CurveAnimation`](CurveAnimation.md)).
- Generate a temporary ID to locally preview an animation.
- Fetch the content IDs of animations owned by a particular user.

## Methods

### AnimationClipProvider:AddAnimatedImageClipAsync

Creates an animation clip at runtime from frames in `content`, or
overrides an existing clip with the same `clipName`. The `content` asset
itself isn't modified. The created clip isn't saved or replicated, so it
only exists in the current session, and only on the client or server that
created it.

After the clip is created, it's listed alongside the clips in `content`,
and an [`Class.AnimationPlayer`](AnimationPlayer.md) can select it by name through its `"Clip"`
parameter.

Each entry in `frames` is a table with the following fields:

- `FrameName` — The name of the frame within the
  [`AnimatedImage`](../enums/AssetType.md) content.
- `Duration` — The duration, in seconds, to display this frame.

```lua
local AnimationClipProvider = game:GetService("AnimationClipProvider")

local clip = AnimationClipProvider:GetAnimatedImageClipFramesAsync(content, "ExistingClip")

local clipFrames = {
	{ FrameName = clip[1].FrameName, Duration = 0.4 },
	{ FrameName = clip[2].FrameName, Duration = 0.2 },
	{ FrameName = clip[3].FrameName, Duration = 0.4 },
	{ FrameName = clip[2].FrameName, Duration = 0.2 },
}

AnimationClipProvider:AddAnimatedImageClipAsync(content, "CustomClip", clipFrames)
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `content` (`Content`) — The [`AnimatedImage`](../enums/AssetType.md) content whose frames the clip uses.
- `clipName` (`string`) — The name of the clip to create or override.
- `frames` (`{ { FrameName: string, Duration: number } }`) — An array of frame definitions, each with a `FrameName` and `Duration` (in seconds).

**Returns**

- `()`

### AnimationClipProvider:GetAnimatedImageClipFramesAsync

Returns the frames that make up a specific clip within `content`,
identified by `clipName`. Use
[`GetAnimatedImageClipsAsync()`](AnimationClipProvider.md)
to discover the clip names available on a piece of content.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `content` (`Content`) — The [`AnimatedImage`](../enums/AssetType.md) content to query.
- `clipName` (`string`) — The name of the clip to retrieve.

**Returns**

- `{ { FrameName: string, Duration: number } }` — An array of frame definitions, each with a `FrameName` and `Duration` (in seconds).

### AnimationClipProvider:GetAnimatedImageClipsAsync

Returns the names of every clip defined in `content`. Pass one of the
returned names to
[`GetAnimatedImageClipFramesAsync()`](AnimationClipProvider.md)
to get that clip's frames.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `content` (`Content`) — The [`AnimatedImage`](../enums/AssetType.md) content to query.

**Returns**

- `List<string>` — An array of clip names defined on `content`.

### AnimationClipProvider:GetAnimatedImageClipsChangedSignal

Returns an `Class.EventInstance` that fires whenever the set of clips
available for `content` changes. This happens when `content` finishes
loading, and when a call to
[`AddAnimatedImageClipAsync()`](AnimationClipProvider.md)
creates or overrides a clip for `content`. The event passes an array with
the names of all clips now available for `content`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `content` (`Content`) — The [`AnimatedImage`](../enums/AssetType.md) content to observe.

**Returns**

- `RBXScriptSignal` — An `Class.EventInstance` that fires when the clips available for `content` change.

### AnimationClipProvider:GetAnimatedImageFrameIndexAtTimeAsync

Returns the index of the frame that would be displayed at a given time
position within a clip. This is useful for determining playback state
without advancing an [`Class.AnimationPlayer`](AnimationPlayer.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `content` (`Content`) — The [`AnimatedImage`](../enums/AssetType.md) content to query.
- `clipName` (`string`) — The name of the clip to evaluate.
- `timePosition` (`double`) — The playback position, in seconds, within the clip.

**Returns**

- `int` — The index of the frame that would be displayed at `timePosition` within the clip.

### AnimationClipProvider:GetAnimationClip

Returns a [`Class.AnimationClip`](AnimationClip.md) from a given asset URL.

Returns a [`Class.AnimationClip`](AnimationClip.md) from a given asset URL.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and can lead to the game freezing until the
animation is loaded. Developers are recommended to use
`GetAnimationClipAsync` instead.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`ContentId`) — The content ID of the animation.

**Returns**

- `AnimationClip` — The [`Class.AnimationClip`](AnimationClip.md) found.

### AnimationClipProvider:GetAnimationClipAsync

Returns a [`Class.AnimationClip`](AnimationClip.md) based on the specified assetId
asynchronously.

Fetches an [`Class.AnimationClip`](AnimationClip.md) based on the specified assetId. The
assetId must correspond to an animation asset in Roblox. The function will
yield until the [`Class.AnimationClip`](AnimationClip.md) is loaded from the website and
should be wrapped in a `pcall`.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`ContentId`) — The content ID of the animation.

**Returns**

- `AnimationClip` — The [`Class.AnimationClip`](AnimationClip.md) found.

### AnimationClipProvider:GetAnimationClipById

Returns a [`Class.AnimationClip`](AnimationClip.md) from the supplied assetId.

Returns a [`Class.AnimationClip`](AnimationClip.md) from the supplied assetId. Can optionally
cache to reduce unnecessary loading freezes.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and can lead to the game freezing until the
animation is loaded. Developers are recommended to use
`GetAnimationClipAsync` instead.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`int64`) — The content ID of the animation.
- `useCache` (`boolean`) — True if a cached version can be returned.

**Returns**

- `AnimationClip` — The [`Class.AnimationClip`](AnimationClip.md) found.

### AnimationClipProvider:GetAnimations

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user. It yields until the
first page of results is loaded from the website. The `userId` must be a
positive number; otherwise the call errors.

This function is deprecated. Use
[`GetAnimationsAsync`](AnimationClipProvider.md)
instead, which behaves identically.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `userId` (`User`) — The user ID of the user.

**Returns**

- `Instance` — An [`Class.InventoryPages`](InventoryPages.md) of animations.

### AnimationClipProvider:GetAnimationsAsync

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

This function returns an [`Class.InventoryPages`](InventoryPages.md) object which can be used
to iterate over animations owned by a specific user.

This function has a number of potential uses, such as allowing users to
browse and import animations into a custom animation plugin.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `userId` (`User`) — The user ID of the user.

**Returns**

- `Instance` — An [`Class.InventoryPages`](InventoryPages.md) of animations.

### AnimationClipProvider:GetClipEvaluatorAsync

Returns a `ClipEvaluator` for the [`Class.AnimationClip`](AnimationClip.md) at the given
content ID, loaded asynchronously.

Fetches the [`Class.AnimationClip`](AnimationClip.md) at the specified `assetId` and returns a
`ClipEvaluator` that wraps it. A `ClipEvaluator` samples the clip at an
arbitrary time to produce an animation pose, so you can read animation
data directly instead of playing it back through an [`Class.Animator`](Animator.md).

The `assetId` must be an animation asset on Roblox. Yields until the clip
is loaded and should be wrapped in a `pcall`. Loads through the same path
as
[`GetAnimationClipAsync`](AnimationClipProvider.md),
at the local player animation priority.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `assetId` (`ContentId`) — The content ID of the animation to load.

**Returns**

- `ClipEvaluator` — A `ClipEvaluator` that can sample the loaded [`Class.AnimationClip`](AnimationClip.md).

### AnimationClipProvider:RegisterActiveAnimationClip

Generates a temporary asset ID from a [`Class.AnimationClip`](AnimationClip.md) that can be
used for localized testing of an animation.

Generates a temporary asset ID from a [`Class.AnimationClip`](AnimationClip.md) that can be
used for localized testing of an animation. This performs the same
function as
[`RegisterAnimationClip()`](AnimationClipProvider.md)
but generates an `active://` URL instead of a hash. The generated ID can
be used as an [`AnimationId`](Animation.md) property for
testing.

The asset ID generated by this function is temporary and cannot be used
outside of Studio. Developers wishing to generate an asset ID that can be
used online should upload the [`Class.AnimationClip`](AnimationClip.md) to Roblox.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `animationClip` (`AnimationClip`) — The [`Class.AnimationClip`](AnimationClip.md) to be used.

**Returns**

- `ContentId` — A temporary asset ID generated for localized animation playback.

### AnimationClipProvider:RegisterAnimationClip

Generates a temporary asset ID from a [`Class.AnimationClip`](AnimationClip.md) that can be
used for localized testing of an animation. Generates a hash.

Generates a temporary asset ID from a [`Class.AnimationClip`](AnimationClip.md) that can be
used for localized testing of an animation.

This function performs the same function to
[`RegisterActiveAnimationClip`](AnimationClipProvider.md)
yet generates a hash instead of an `active://` URL.

The ID generated can be used for the [`Class.Animation.AnimationId`](Animation.md)
property to test animations.

The asset ID generated by this function is temporary and cannot be used
outside of Studio. Developers wishing to generate an asset ID that can be
used online should upload the [`Class.AnimationClip`](AnimationClip.md) to Roblox.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `animationClip` (`AnimationClip`) — The [`Class.AnimationClip`](AnimationClip.md) to be used.

**Returns**

- `ContentId` — A temporary asset ID generated for localized animation playback.
