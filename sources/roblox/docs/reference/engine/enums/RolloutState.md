---
title: "RolloutState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RolloutState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RolloutState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RolloutState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 65fb2ed8ed378f46653787953cda7fd3e21e1cf6084df4c89a3ef0ea4f99298a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RolloutState

A three-phase rollout state used to opt in or out of engine features.

- **Kind:** enum

## Description

Several [`Class.Workspace`](../classes/Workspace.md) properties use `RolloutState` to support a
three-phase rollout pattern, where a feature is initially opt-in (`Default`
equals disabled), then opt-out (`Default` equals enabled), and finally always
on. `Default` always tracks the current engine-wide phase.

## Items

- **Default** (value 0) — Uses the engine-wide rollout default, which changes as the feature progresses through its rollout phases.
- **Disabled** (value 1) — Opts out of the feature regardless of the engine-wide rollout phase.
- **Enabled** (value 2) — Opts in to the feature regardless of the engine-wide rollout phase.
