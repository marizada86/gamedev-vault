---
title: "AudioFilterType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioFilterType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioFilterType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioFilterType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d01f7a7cee4d84df0df66b06070fe6de8bf1dea1be1c4009afe7934842a407c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioFilterType

Filter types used for [`Class.AudioFilter`](../classes/AudioFilter.md) instances.

- **Kind:** enum

## Description

Families of curves that [`Class.AudioFilter`](../classes/AudioFilter.md) can use to process incoming audio.
Each filter type is applied at a specified
[`Frequency`](../classes/AudioFilter.md) and may be shaped by additional
[`Gain`](../classes/AudioFilter.md) or [`Q`](../classes/AudioFilter.md) parameters.

## Items

- **Peak** (value 0) — Filter that boosts or reduces sound near a specified [`Frequency`](../classes/AudioFilter.md).
- **LowShelf** (value 1) — Filter that boosts or reduces sound below a specified [`Frequency`](../classes/AudioFilter.md).
- **HighShelf** (value 2) — Filter that boosts or reduces sound above a specified [`Frequency`](../classes/AudioFilter.md).
- **Lowpass12dB** (value 3) — Filter that cuts sound above a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -12dB/octave.
- **Lowpass24dB** (value 4) — Filter that cuts sound above a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -24dB/octave.
- **Lowpass48dB** (value 5) — Filter that cuts sound above a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -48dB/octave.
- **Highpass12dB** (value 6) — Filter that cuts sound below a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -12dB/octave.
- **Highpass24dB** (value 7) — Filter that cuts sound below a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -24dB/octave.
- **Highpass48dB** (value 8) — Filter that cuts sound below a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -48dB/octave.
- **Bandpass** (value 9) — Filter that only allows sound near a specified [`Frequency`](../classes/AudioFilter.md) to be heard.
- **Notch** (value 10) — Filter that cuts sound near a specified [`Frequency`](../classes/AudioFilter.md).
- **Lowpass6dB** (value 11) — Filter that cuts sound above a specified [`Frequency`](../classes/AudioFilter.md), at a slope of -6dB/octave.
