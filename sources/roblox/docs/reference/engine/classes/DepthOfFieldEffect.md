---
title: "DepthOfFieldEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DepthOfFieldEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DepthOfFieldEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DepthOfFieldEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b008107bdb123e7ef2b009ea784b9498b912a245c9099627194d41e22ab24e0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DepthOfFieldEffect

Simulates a camera lens by blurring parts of a scene not in focus.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

The **DepthOfFieldEffect** simulates a camera lens by blurring parts of a
scene not in focus. Distant objects can be blurred or this effect can be used
to focus on specific parts of a scene, like an item in an in-game shop.

Like other post-processing effects, **DepthOfFieldEffect** will only work
while [`Enabled`](PostEffect.md) and when parented to [`Class.Lighting`](Lighting.md)
or [`Class.Workspace.CurrentCamera`](Workspace.md). Also, it may render differently on low-end
devices or depending on your Studio settings (see the **Quality Level**
settings in **Rendering** &rarr; **Performance**).

For more details on this effect and others, see
[Post-Processing Effects](../../../environment/post-processing-effects.md).

*[image not included]*

## Properties

### DepthOfFieldEffect.FarIntensity

Intensity of the far field blur.

Intensity of the far field blur, moving out in distance from the
[`FocusDistance`](DepthOfFieldEffect.md) point plus
[`InFocusRadius`](DepthOfFieldEffect.md) value.

*[image not included]*

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### DepthOfFieldEffect.FocusDistance

Distance away from the camera where objects are in focus.

Controls the distance away from the camera (in studs) where objects are in
focus.

*[image not included]*

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### DepthOfFieldEffect.InFocusRadius

Controls the distance away from the
[`FocusDistance`](DepthOfFieldEffect.md) where no blur is
applied.

Controls the distance away from the
[`FocusDistance`](DepthOfFieldEffect.md) (on both sides)
where no blur is applied. Measured in studs.

*[image not included]*

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### DepthOfFieldEffect.NearIntensity

Intensity of the near field blur.

Intensity of the near field blur, between the camera and the
[`FocusDistance`](DepthOfFieldEffect.md) point minus
[`InFocusRadius`](DepthOfFieldEffect.md) value.

*[image not included]*

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
