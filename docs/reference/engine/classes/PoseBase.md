---
title: "PoseBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PoseBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PoseBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PoseBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 317dadf2fd73b734309e8e68edc44c9b581853e37d882c4ff6e6e8ebe94deada
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PoseBase

Base class of all 'Pose Instance' objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** NumberPose, Pose

## Description

Base class of all 'Pose Instance' objects.

## Properties

### PoseBase.EasingDirection

The easing direction to use to reach the next Pose's value.

The easing direction to use to reach the next Pose's value.

- **Type:** `PoseEasingDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### PoseBase.EasingStyle

The easing style to use to reach the next Pose's value.

The easing style to use to reach the next Pose's value.

- **Type:** `PoseEasingStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### PoseBase.Weight

- **Type:** `float`
- **Deprecated:** This property is deprecated. Use the [`Class.AnimationTrack:AdjustWeight()`](AnimationTrack.md)
function when blending multiple animations.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
