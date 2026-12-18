---
title: "AudioSampleFormat"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioSampleFormat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioSampleFormat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioSampleFormat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f47ec7341a4857d0ea3588ab1d28c8a0e247ec0427b46b5f56a472c30603c90e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioSampleFormat

Describes the numeric format used to represent individual audio samples.

- **Kind:** enum

## Description

The `AudioSampleFormat` enum describes the numeric format used to represent
individual audio samples in an audio stream buffer.

## Items

- **Int16** (value 0) — Samples are represented as 16-bit signed integers, ranging from `-32768` to `32767`.
- **Float32** (value 1) — Samples are represented as 32-bit floating-point numbers, typically ranging from `-1.0` to `1.0`.
