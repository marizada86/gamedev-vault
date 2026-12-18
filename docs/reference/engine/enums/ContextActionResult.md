---
title: "ContextActionResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ContextActionResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ContextActionResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ContextActionResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0e4c3a023739ff5a01bed2f3116b81952f7e7d5fffc314b04d5f2a352bdad898
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ContextActionResult

Describes whether a contextual action should sink or pass input events.

- **Kind:** enum

## Description

`ContextActionResult` controls the behavior of multiple bound actions. It
gives the option of controlling whether or not a bound action should sink or
pass the input event, meaning other things (including other bound actions) can
process it.

## Items

- **Sink** (value 0) — If `functionToBind` from [`Class.ContextActionService:BindAction()`](../classes/ContextActionService.md) returns [`Enum.ContextActionResult.Sink`](ContextActionResult.md), the input event will stop at that function and no other bound actions under it will be processed. This is the default behavior if `functionToBind` does not return anything or yields in any way.
- **Pass** (value 1) — If `functionToBind` from [`Class.ContextActionService:BindAction()`](../classes/ContextActionService.md) returns [`Enum.ContextActionResult.Pass`](ContextActionResult.md), the input event is considered to have not been handled by `functionToBind` and will continue being passed to actions bound to the same input type.
