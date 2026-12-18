---
title: "VisibilityCheckDispatcher"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VisibilityCheckDispatcher.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VisibilityCheckDispatcher.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VisibilityCheckDispatcher
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3285890cb96b9c456a88a2795707bb040146a1afe965466679cd54e18cbdb930
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VisibilityCheckDispatcher

Service that schedules and runs viewability checks for immersive ad instances
in a place.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Not accessible from scripts. [`Class.VisibilityCheckDispatcher`](VisibilityCheckDispatcher.md) measures the
viewability of on-screen ads, such as those rendered by [`Class.AdGui`](AdGui.md). On
every [`Class.RunService`](RunService.md) heartbeat, it selects pending ad instances and runs
the on-screen and occlusion checks that determine whether an ad impression
should be counted, then reports the results through [`Class.AdService`](AdService.md).

This service is created and managed by the engine.
