---
title: "KeyframeSequence"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/KeyframeSequence.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/KeyframeSequence.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/KeyframeSequence
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56dc6ecf47087e71229941f6e3407edf1a613bfc778a233108c913ade0a3f046
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyframeSequence

This object stores all of the [`Keyframes`](Keyframe.md) and other data for
the animation.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** AnimationClip
- **Code samples:** Get-KeyframeSequence-Length, KeyframeSequence-Instantiation

## Description

[`Class.KeyframeSequence`](KeyframeSequence.md) stores all the [`Keyframes`](Keyframe.md) for an
[`Class.Animation`](Animation.md), determines if the animation will
[`Loop`](KeyframeSequence.md), and determines its
[`Priority`](KeyframeSequence.md) against other animations. The last
[`Class.Keyframe`](Keyframe.md) in the sequence, meaning the [`Class.Keyframe`](Keyframe.md) with the
highest [`Time`](Keyframe.md) property, determines the length of an
animation.

Although [`Priority`](KeyframeSequence.md) and
[`Loop`](KeyframeSequence.md) save the priority and looped animation
settings for the sequence, note that [`Class.AnimationTrack`](AnimationTrack.md) properties can
eventually overwrite these properties at playback time.

If you want to preview an [`Class.Animation`](Animation.md) before uploading it to Roblox, you
can generate a temporary hash ID using
[`Class.KeyframeSequenceProvider:RegisterKeyframeSequence()`](KeyframeSequenceProvider.md) for localized
animation testing.

###### Obtaining Sequences

In some cases you may wish to download the [`Class.KeyframeSequence`](KeyframeSequence.md)
corresponding to an existing uploaded [`Class.Animation`](Animation.md). You can use
[`Class.AnimationClipProvider:GetAnimationClipAsync()`](AnimationClipProvider.md) to download an
animation.

## Properties

### KeyframeSequence.AuthoredHipHeight

Contains the hip height of the [`Class.Humanoid`](Humanoid.md) of the model that was used
to author this [`Class.KeyframeSequence`](KeyframeSequence.md).

Contains the hip height of the [`Class.Humanoid`](Humanoid.md) of the model that was used
to author this [`Class.KeyframeSequence`](KeyframeSequence.md). Default value is `1.35` since
that is the hip height set for a standard R15 character.

- **Type:** `float`
- **Tags:** Hidden
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### KeyframeSequence:AddKeyframe

Adds a [`Class.Keyframe`](Keyframe.md) to the [`Class.KeyframeSequence`](KeyframeSequence.md) by parenting it to
the [`Class.KeyframeSequence`](KeyframeSequence.md).

This method adds a [`Class.Keyframe`](Keyframe.md) to the [`Class.KeyframeSequence`](KeyframeSequence.md) by
parenting it to the [`Class.KeyframeSequence`](KeyframeSequence.md). It is functionally identical
to setting the keyframe's [`Class.Instance.Parent`](Instance.md) to the
[`Class.KeyframeSequence`](KeyframeSequence.md).

Note that this method will not error when called with an instance other
than a [`Class.Keyframe`](Keyframe.md) as the `keyframe` parameter and will parent it
successfully.

- **Code samples:** KeyframeSequence-Instantiation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `keyframe` (`Instance`) — The [`Class.Keyframe`](Keyframe.md) to be added.

**Returns**

- `()`

### KeyframeSequence:GetKeyframes

Returns an array that contains all [`Keyframes`](Keyframe.md) contained in
a [`Class.KeyframeSequence`](KeyframeSequence.md).

This method returns an array that contains all [`Keyframes`](Keyframe.md)
that have been added to a [`Class.KeyframeSequence`](KeyframeSequence.md).

- **Code samples:** Get-KeyframeSequence-Length
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `List<Keyframe>` — An array of [`Keyframes`](Keyframe.md).

### KeyframeSequence:RemoveKeyframe

This method removes a [`Class.Keyframe`](Keyframe.md) from the [`Class.KeyframeSequence`](KeyframeSequence.md)
by setting its parent to `nil`.

This method removes a [`Class.Keyframe`](Keyframe.md) from the [`Class.KeyframeSequence`](KeyframeSequence.md)
by setting its parent to `nil`. It is functionally identical to setting
the keyframe's parent to `nil`.

Note that while this sets the keyframe's parent to `nil`, it does not
destroy it. Provided another reference to the keyframe remains, it can be
re-parented later.

Also note that this method will not error when called with an
[`Class.Instance`](Instance.md) other than a [`Class.Keyframe`](Keyframe.md) as the keyframe parameter.

- **Code samples:** KeyframeSequence-RemoveKeyframe
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `keyframe` (`Instance`) — The [`Class.Keyframe`](Keyframe.md) to be removed.

**Returns**

- `()`
