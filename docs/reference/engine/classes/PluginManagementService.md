---
title: "PluginManagementService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginManagementService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginManagementService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginManagementService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4d151974f932d5d54d5c2259b4f40d521939582de80f415b9d503065e480ada8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginManagementService

Studio service that manages installed plugins; not intended for creator
scripts or plugins.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Not intended for creator scripts or plugins. A Studio-only, non-creatable,
non-replicated service that backs Studio's plugin-management UI: it can enable
or disable a plugin's automatic updates and look up the latest over-the-air
(OTA) version published for a given plugin.
