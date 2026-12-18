---
title: "InterpolationThrottlingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InterpolationThrottlingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InterpolationThrottlingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InterpolationThrottlingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 468b7d923f525e146b846d1bcda12aa2154665a9c76a94737e6de60b1b152e1e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InterpolationThrottlingMode

Controls whether the engine reduces the physics interpolation update rate for
distant assemblies when the client is under load. Used by the deprecated
[`Class.Workspace.InterpolationThrottling`](../classes/Workspace.md) property.

- **Kind:** enum

## Description

Controls whether the engine reduces the physics interpolation update rate for
distant assemblies when the client is under load. This enum is consumed by the
deprecated [`Class.Workspace.InterpolationThrottling`](../classes/Workspace.md) property, which is no
longer exposed in Studio or recommended for use in new experiences.

## Items

- **Default** (value 0) — The engine automatically throttles physics interpolation for distant assemblies when client frame time is high.
- **Disabled** (value 1) — Physics interpolation throttling is unconditionally disabled; all assemblies interpolate at the full rate regardless of client load.
- **Enabled** (value 2) — Physics interpolation throttling is unconditionally enabled; distant assemblies have their interpolation update rate reduced even when the client is not under load.
