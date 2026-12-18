---
title: "PluginGuiService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginGuiService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginGuiService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginGuiService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f5100cc236870b9c811d36f5124fe113cee1c84b5923fc85d9b51bb1aff80427
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginGuiService

A service that stores [`Class.PluginGui`](PluginGui.md) objects to be displayed in Roblox
Studio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

PluginGuiService is a service that stores [`Class.PluginGui`](PluginGui.md) objects to be
displayed in Roblox Studio. It only allows PluginGuis to be direct children of
the service, and PluginGuis are not allowed to be parented anywhere besides
the service.
