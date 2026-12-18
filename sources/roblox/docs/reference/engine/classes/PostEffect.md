---
title: "PostEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PostEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PostEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PostEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f3d5ee32e582857a45ea23969360a845d94de12ad2ddb793688f8e33cddce62
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PostEffect

Abstract base class for post-processing effects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** BloomEffect, BlurEffect, ColorCorrectionEffect, ColorGradingEffect, DepthOfFieldEffect, SunRaysEffect

## Description

PostEffect is an abstract base class for post-processing effects, such as
[`Class.BloomEffect`](BloomEffect.md) and [`Class.ColorCorrectionEffect`](ColorCorrectionEffect.md). They change how the
world looks **after** it has been rendered. They do not affect
[`GuiObjects`](GuiObject.md). Objects of this kind should be parented to the
[`Class.Lighting`](Lighting.md) or the [`Class.Workspace.CurrentCamera`](Workspace.md) in order to work.

It should also be noted that some post-processing effects will work
differently or **not at all** when Roblox is set to a low
[`QualityLevel`](RenderSettings.md) (or
[`EditQualityLevel`](RenderSettings.md) in Studio). On some
low-end devices, faster rendering algorithms may be used. By default, these
quality settings are set to Automatic, so if you aren't seeing post-processing
effects you should check Roblox's settings under the "Rendering" section. It
may be necessary to override the automatic behavior temporarily in order to
preview post-processing effects.

## Properties

### PostEffect.Enabled

Toggles whether or not the PostEffect is enabled.

Toggles whether or not the PostEffect is enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
