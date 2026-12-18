---
title: "DistanceAttenuationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DistanceAttenuationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DistanceAttenuationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DistanceAttenuationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cdb6ff6d3219ee34b452ea17fe45f5160cb1f15189168e46f8f95d72fc679a81
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DistanceAttenuationMode

Determines how an [`Class.AudioEmitter`](../classes/AudioEmitter.md) attenuates (fades out) as the distance
between the [`Class.AudioEmitter`](../classes/AudioEmitter.md) and an interacting [`Class.AudioListener`](../classes/AudioListener.md)
increases.

- **Kind:** enum

## Description

Determines how an [`Class.AudioEmitter`](../classes/AudioEmitter.md) attenuates (fades out) as the distance
between the [`Class.AudioEmitter`](../classes/AudioEmitter.md) and an interacting [`Class.AudioListener`](../classes/AudioListener.md)
increases. Most values refer to a preset rolloff curve that the
[`Class.AudioEmitter`](../classes/AudioEmitter.md) will apply over the range given by
[`DistanceAttenuationBounds`](../classes/AudioEmitter.md). When
set to [`Enum.DistanceAttenuationMode.Custom`](DistanceAttenuationMode.md), the emitter instead uses a
developer-supplied curve given by
[`Class.AudioEmitter:SetDistanceAttenuation()`](../classes/AudioEmitter.md).

## Items

- **Custom** (value 0) — Uses the developer-supplied [`DistanceAttenuation`](../classes/AudioEmitter.md) curve for gain rolloff.
- **InverseTapered** (value 1) — Volume attenuates according to a hybrid model which follows the [`Enum.DistanceAttenuationMode.Inverse`](DistanceAttenuationMode.md) model when close to the lower bound of [`Class.AudioEmitter.DistanceAttenuationBounds`](../classes/AudioEmitter.md) and the [`Enum.DistanceAttenuationMode.LinearSquared`](DistanceAttenuationMode.md) model when close to the upper bound of [`Class.AudioEmitter.DistanceAttenuationBounds`](../classes/AudioEmitter.md). This is done by taking the lesser of these two curves, such that the curve mostly follows an inverse relationship but tapers to silence at the maximum distance.
- **Linear** (value 2) — Volume attenuates between the bounds of [`Class.AudioEmitter.DistanceAttenuationBounds`](../classes/AudioEmitter.md) with a linear relationship. This is done by computing (`maxDistance` - `distance`) / (`maxDistance` - `minDistance`), where distance is the `Class.Vector3.Magnitude` between the [`Class.AudioEmitter`](../classes/AudioEmitter.md)'s position and the [`Class.AudioListener`](../classes/AudioListener.md)'s position.
- **LinearSquared** (value 3) — Volume attenuates between the bounds of [`Class.AudioEmitter.DistanceAttenuationBounds`](../classes/AudioEmitter.md) with a linear-squared relationship. This is done by squaring the formula used to determine the volume when using [`Enum.DistanceAttenuationMode.Linear`](DistanceAttenuationMode.md), which creates a parabolic curve with a steeper fade.
- **Inverse** (value 4) — Volume attenuates from the lower bound of [`Class.AudioEmitter.DistanceAttenuationBounds`](../classes/AudioEmitter.md) in an inverse manner, mirroring how sounds attenuate in the real world. This is done by computing (`minDistance`/`distance`), where `distance` is the `Class.Vector2.Magnitude` between the [`Class.AudioEmitter`](../classes/AudioEmitter.md)'s position and the [`Class.AudioListener`](../classes/AudioListener.md)'s position.
