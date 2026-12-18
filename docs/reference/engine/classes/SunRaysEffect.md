---
title: "SunRaysEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SunRaysEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SunRaysEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SunRaysEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ef0ea19827930c25b1b183f81bccef6bf329ae2cafc8800ab787437910faabb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SunRaysEffect

Renders dynamic rays from the sun.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

The **SunRaysEffect** renders a halo of light around sun. The halo is
shaped/blocked by world objects between the [`Class.Workspace.CurrentCamera`](Workspace.md)
and the sun.

Like other post-processing effects, **SunRaysEffect** will only work while
[`Enabled`](PostEffect.md) and when parented to [`Class.Lighting`](Lighting.md) or
[`Class.Workspace.CurrentCamera`](Workspace.md). Also, it may not render on low-end devices,
and it may render differently depending on your Studio settings (see the
**Quality Level** settings in **Rendering** &rarr; **Performance**).

For more details on this effect and others, see
[Post-Processing Effects](../../../environment/post-processing-effects.md).

## Properties

### SunRaysEffect.Intensity

Determines the opacity of the sun rays.

Intensity determines the opacity of the sun rays. Values closer to 0 are
less visible, while values closer to 1 become more visible.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### SunRaysEffect.Spread

Determines how wide the sun rays will spread out.

Spread determines how wide the sun rays will spread across the sky. Its
value should be set between 0 and 1 as values outside that range have
undefined behavior.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
