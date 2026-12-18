---
title: "TrackerPromptEvent"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerPromptEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerPromptEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerPromptEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 946b94e5a3a4c6c06d5df982a33c36c95dae9f08c9b0113847aa5773e6611f5e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerPromptEvent

Indicates the type of prompt fired by the face tracker when a runtime
condition requires user attention.

- **Kind:** enum

## Description

Enumerates the categories of prompt events raised by `RTAnimationTracker` and
`FaceAnimatorService` via their `TrackerPrompt` events. Each value describes a
distinct condition that the face-tracking system wants to surface to
experience code so that the experience can react — for example, by displaying
UI guidance to the user.

## Items

- **LODCameraRecommendDisable** (value 0) — The LOD controller has determined that device performance is insufficient to sustain camera-based face tracking and recommends disabling camera input.
