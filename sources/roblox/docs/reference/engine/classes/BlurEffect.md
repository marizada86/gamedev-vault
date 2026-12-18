---
title: "BlurEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BlurEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BlurEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BlurEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54de213779ccd00956366a1ea19f74231fe32d7940a2938e58fbd240dede9df1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BlurEffect

Applies a blur to the entire game world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

The **BlurEffect** applies a Gaussian blur to the entire rendered game world.
The strength of the blur is controlled by the [`Class.BlurEffect.Size`](BlurEffect.md). Only
one **BlurEffect** can be applied at once (the instance with the greatest
[`Size`](BlurEffect.md) takes priority).

Like other post-processing effects, **BlurEffect** will only work while
[`Enabled`](PostEffect.md) and when parented to [`Class.Lighting`](Lighting.md) or
[`Class.Workspace.CurrentCamera`](Workspace.md). Also, it may render differently on low-end
devices and/or depending on your Studio settings (see the **Quality Level**
settings in **Rendering** &rarr; **Performance**).

For more details on this effect and others, see
[Post-Processing Effects](../../../environment/post-processing-effects.md).

## Properties

### BlurEffect.Size

Determines the blur radius.

Size controls the blur radius, measured in pixels. The larger the size,
the blurrier the screen will become.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
