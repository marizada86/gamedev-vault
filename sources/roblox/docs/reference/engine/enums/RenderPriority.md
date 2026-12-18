---
title: "RenderPriority"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RenderPriority.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RenderPriority.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RenderPriority
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1604c8cfd24f0dcae8c47f63e15dadebab8d0ec4a6e7802cdd67eaa0c72c42be
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RenderPriority

A list of standard reserved values in BindToRenderStep.

- **Kind:** enum

## Description

A list of standard reserved values in BindToRenderStep.

See [`Class.RunService:BindToRenderStep()`](../classes/RunService.md) for the proper usage, as the enum
itself isn't used.

## Items

- **First** (value 0) — The lowest reserved priority level; callbacks run before all other standard priorities.
- **Input** (value 100) — Runs after `First`; intended for input-processing callbacks.
- **Camera** (value 200) — Runs after `Input`; intended for camera-update callbacks.
- **Character** (value 300) — Runs after `Camera`; intended for character-response callbacks.
- **Last** (value 2000) — The highest reserved priority level; callbacks run after all other standard priorities.
