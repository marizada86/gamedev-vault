---
title: "StandalonePluginScripts"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StandalonePluginScripts.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StandalonePluginScripts.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StandalonePluginScripts
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1b3be4760dd005746908736c9f91b024fc3fd76882d9c13b937774edd3c85cf7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StandalonePluginScripts

A container for [`Scripts`](Script.md) that run only in the standalone plugin
[`Class.DataModel`](DataModel.md) at Roblox Studio startup.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**StandalonePluginScripts** is a container of [`Scripts`](Script.md) to be run
in a standalone plugin [`Class.DataModel`](DataModel.md) when Roblox Studio starts (it is not
useful outside the context of plugins). When a place to be edited is loaded in
Roblox Studio, scripts inside this container are not run.

###### Limited Functionality and Availability

Functionality of this class may be enabled or disabled without notice. Before
using it, verify that it works as expected before continuing with further
work.
