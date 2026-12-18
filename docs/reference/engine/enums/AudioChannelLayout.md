---
title: "AudioChannelLayout"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioChannelLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioChannelLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioChannelLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de9694d4b1078e4874e9547c44cf8a99bea1000335f17b9570e4a91ab229168b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioChannelLayout

Describes the channel layout of an audio stream.

- **Kind:** enum

## Description

The `AudioChannelLayout` enum describes the channel layout of an audio stream.
Audio streams contain one or more channels that are intended to be rendered
simultaneously with a particular arrangement of speakers. In general, more
channels impact performance but provide higher spatial quality.

## Items

- **Mono** (value 0) — Monaural audio streams contain only one **Center** channel. *[image not included: Diagram showing position of channels for Mono layout.]*
- **Stereo** (value 1) — Stereophonic audio streams consist of two channels: **Left** and **Right**. *[image not included: Diagram showing position of channels for Stereo layout.]*
- **Quad** (value 2) — Quadrophonic audio streams consist of four channels: **Left**, **Right**, **BackLeft**, and **BackRight**. Quadrophonic streams can encode forward/backward spatial information that stereo streams might struggle with. *[image not included: Diagram showing position of channels for Quad layout.]*
- **Surround_5** (value 3) — Surround sound audio streams consist of five channels: **Left**, **Right**, **Center**, **BackLeft**, and **BackRight**. Surround sound streams encode spatial information with better resolution front and center. *[image not included: Diagram showing position of channels for Surround 5 layout.]*
- **Surround_5_1** (value 4) — 5.1 surround sound consists of six channels: **Left**, **Right**, **Center**, **BackLeft**, **BackRight**, and a **Sub** (subsonic) low‑frequency channel. 5.1 surround sound benefits from low frequencies being less directional in order to encode higher resolution spatial information versus simple 5‑channel surround sound. *[image not included: Diagram showing position of channels for Surround 5.1 layout.]*
- **Surround_7_1** (value 5) — 7.1 surround sound consists of eight channels: **Left**, **Right**, **Center**, **SurroundLeft**, **SurroundRight**, **BackLeft**, **BackRight**, and a **Sub** (subsonic) low‑frequency channel. 7.1 surround sound is an improvement over 5.1 surround sound, offering better spatial resolution directly to the left and right as well. *[image not included: Diagram showing position of channels for Surround 7.1 layout.]*
- **Surround_7_1_4** (value 6) — 7.1.4 surround sound consists of twelve channels: **Left**, **Right**, **Center**, **SurroundLeft**, **SurroundRight**, **BackLeft**, **BackRight**, **Sub**, **TopLeft**, **TopRight**, **TopBackLeft**, and **TopBackRight**. 7.1.4 is the only currently supported channel layout that encodes height information. *[image not included: Diagram showing position of channels for Surround 7.1.4 layout.]*
