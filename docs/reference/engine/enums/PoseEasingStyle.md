---
title: "PoseEasingStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PoseEasingStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PoseEasingStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PoseEasingStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 28f5518967b2166eb06dd3f6a7ccfb64333b974a83a2bf0b9998d3f744ec3d04
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PoseEasingStyle

Specifies the interpolation curve used when blending between keyframe
[`Poses`](../classes/Pose.md) in a [`Class.KeyframeSequence`](../classes/KeyframeSequence.md).

- **Kind:** enum

## Description

Controls how a [`Class.Pose`](../classes/Pose.md) transitions from one keyframe to the next in a
[`Class.KeyframeSequence`](../classes/KeyframeSequence.md). The value is set via the [`Class.Pose.EasingStyle`](../classes/Pose.md)
property, which defaults to [`Enum.PoseEasingStyle.Linear`](PoseEasingStyle.md). For asymmetric
styles such as [`Enum.PoseEasingStyle.Elastic`](PoseEasingStyle.md), [`Enum.PoseEasingStyle.Bounce`](PoseEasingStyle.md),
and [`Enum.PoseEasingStyle.CubicV2`](PoseEasingStyle.md), the direction of the curve is further
controlled by [`Enum.PoseEasingDirection`](PoseEasingDirection.md). [`Enum.PoseEasingStyle.Cubic`](PoseEasingStyle.md) is a
legacy alias with a known direction-reversal bug between the Animation Editor
and runtime; use [`Enum.PoseEasingStyle.CubicV2`](PoseEasingStyle.md) for all new work.

## Items

### Linear

Poses interpolate linearly between keyframes.

- **Value:** 0

### Constant

Poses do not interpolate but snap to the keyframe indicated by the
[`Enum.PoseEasingDirection`](PoseEasingDirection.md).

- **Value:** 1

### Elastic

Pose interpolation overshoots like an elastic curve.

- **Value:** 2

### Cubic

Deprecated - Use [`Enum.PoseEasingStyle.CubicV2`](PoseEasingStyle.md). Pose interpolation is a
cubic curve between keyframes based on the [`Enum.PoseEasingDirection`](PoseEasingDirection.md).

- **Value:** 3
- **Deprecated:** Use CubicV2 going forward, Cubic has a bug where the direction is reversed
between the editor and runtime.

### Bounce

Pose interpolation produces a bounce-like effect between keyframes.

- **Value:** 4

### CubicV2

Pose interpolation is a cubic curve between keyframes based on
[`Enum.PoseEasingDirection`](PoseEasingDirection.md).

- **Value:** 5
