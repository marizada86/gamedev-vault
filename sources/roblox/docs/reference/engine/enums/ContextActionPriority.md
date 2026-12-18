---
title: "ContextActionPriority"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ContextActionPriority.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ContextActionPriority.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ContextActionPriority
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c49b02ee41b2bc3d0b38fc73344d2c5051d8a5be030a83b4afacac23e84c4cf3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ContextActionPriority

Describes the priority of a context action.

- **Kind:** enum

## Description

`ContextActionPriority` specifies the relative priority of an action bound via
[`Class.ContextActionService:BindActionAtPriority()`](../classes/ContextActionService.md). When multiple actions are
bound to the same input, [`Class.ContextActionService`](../classes/ContextActionService.md) invokes them in
descending priority order — the action with the highest priority value runs
first and may sink the input before lower-priority actions receive it. The
three named levels map to the integer values `Low = 1000`, `Medium = 2000`,
and `High = 3000`; arbitrary integers are also accepted by
`BindActionAtPriority`. `Medium` is the default priority used by
[`Class.ContextActionService:BindAction()`](../classes/ContextActionService.md).

## Items

- **Low** (value 1000) — The lowest named priority level (value 1000); an action at this level is invoked after `High` and `Medium` actions bound to the same input.
- **Medium** (value 2000) — The default priority level (value 2000); used automatically by [`Class.ContextActionService:BindAction()`](../classes/ContextActionService.md) and falls between `High` and `Low` in processing order.
- **High** (value 3000) — The highest named priority level (value 3000); an action at this level is invoked before `Medium` and `Low` actions bound to the same input.
