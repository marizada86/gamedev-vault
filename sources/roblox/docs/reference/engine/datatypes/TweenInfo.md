---
title: "TweenInfo"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/TweenInfo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/TweenInfo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/TweenInfo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c2c65a43e78cdf9792fbf9f065c2c1f33dcefe22dd3a1b66787e9e9e81ba00f7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TweenInfo

Stores parameters for [`Tweens`](../classes/Tween.md).

- **Kind:** datatype

## Description

The [`Datatype.TweenInfo`](TweenInfo.md) data type stores parameters for
[`Class.TweenService:Create()`](../classes/TweenService.md) to specify the behavior of the tween. The
properties of a [`Datatype.TweenInfo`](TweenInfo.md) cannot be written to after its creation.

## Constructors

### TweenInfo.new

Creates a new [`Datatype.TweenInfo`](TweenInfo.md) from the provided parameters.

Creates a new [`Datatype.TweenInfo`](TweenInfo.md) from the provided parameters. This
constructor raises an error if `easingStyle` is [`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md)
or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md).

**Parameters**

- `time` (`number`, default `1`) — Duration for the tween, in seconds.
- `easingStyle` (`EasingStyle`, default [`Enum.EasingStyle.Quad`](../enums/EasingStyle.md)) — Easing style for the tween.
- `easingDirection` (`EasingDirection`, default [`Enum.EasingDirection.Out`](../enums/EasingDirection.md)) — The direction in which the tween executes.
- `repeatCount` (`number`, default `0`) — Number of times the tween should repeat. `-1` repeats indefinitely.
- `reverses` (`bool`, default `false`) — Whether the tween should reverse to the starting values once it reaches its targets.
- `delayTime` (`number`, default `0`) — Time of delay until the tween begins, in seconds.

## Properties

### TweenInfo.EasingDirection

The direction in which the tween executes.

The direction in which the tween executes.

- **Type:** `EasingDirection`

### TweenInfo.Time

Duration of the tween, in seconds.

Duration of the tween, in seconds.

- **Type:** `number`

### TweenInfo.DelayTime

Time of delay until the tween begins, in seconds.

Time of delay until the tween begins, in seconds.

- **Type:** `number`

### TweenInfo.RepeatCount

Number of times the tween repeats.

Number of times the tween repeats. `-1` indicates indefinite repetition.

- **Type:** `number`

### TweenInfo.EasingStyle

The style in which the tween executes.

The style in which the tween executes.

- **Type:** `EasingStyle`

### TweenInfo.Reverses

Whether or not the tween interpolates in reverse tween once the initial
tween completes.

Whether or not the tween interpolates in reverse tween once the initial
tween completes.

- **Type:** `bool`
