---
title: "EasingStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/EasingStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/EasingStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/EasingStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 956f57ef72c9b01e0541f8f018903e2e40adb8046b698575410935bb918f4322
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EasingStyle

Enum used with [`TweenInfo.new`](../datatypes/TweenInfo.md) to control the motion of a
[`Class.Tween`](../classes/Tween.md).

- **Kind:** enum

## Description

These enum values are passed to [`TweenInfo.new()`](../datatypes/TweenInfo.md) to
control the motion of a [`Class.Tween`](../classes/Tween.md). The following graphs reflect easing
styles for [`Enum.EasingDirection.In`](EasingDirection.md). For graphs
reflecting [`Enum.EasingDirection.Out`](EasingDirection.md) and
[`Enum.EasingDirection.InOut`](EasingDirection.md), see
[UI&nbsp;Animations](../../../ui/animation.md#style).

*[image not included: Graphs of EasingStyle variations with an 'In' EasingDirection.]*

## Items

- **Linear** (value 0) — Moves at a constant speed.
- **Sine** (value 1) — Speed is determined by a sine wave for a gentle easing motion.
- **Back** (value 2) — Slightly overshoots the target, then backs into place.
- **Quad** (value 3) — Similar to `Sine` but with a slightly sharper curve based on quadratic interpolation.
- **Quart** (value 4) — Similar to `Cubic` but with an even sharper curve based on quartic interpolation.
- **Quint** (value 5) — Similar to `Quart` but with an even sharper curve based on quintic interpolation.
- **Bounce** (value 6) — Bounces backwards multiple times after reaching the target, before eventually settling.
- **Elastic** (value 7) — Moves as if attached to a rubber band, overshooting the target several times.
- **Exponential** (value 8) — The sharpest curve based on exponential interpolation.
- **Circular** (value 9) — Follows a circular arc, such that acceleration is more sudden and deceleration more gradual versus `Quint` or `Exponential`.
- **Cubic** (value 10) — Similar to `Quad` but with a slightly sharper curve based on cubic interpolation.
