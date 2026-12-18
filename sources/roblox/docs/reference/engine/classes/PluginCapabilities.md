---
title: "PluginCapabilities"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginCapabilities.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginCapabilities.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginCapabilities
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf8ba964a3cc4b464df498bf369b2bb0a03e0502312224027944ad6b9317177d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginCapabilities

Declares a plugin's capabilities (the data models it targets and the
permissions it requests) through a JSON manifest.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.PluginCapabilities`](PluginCapabilities.md) describes what a plugin is allowed to do. Its
[`Manifest`](PluginCapabilities.md) property holds a JSON string that
declares which data models the plugin targets (such as `Edit`, `Server`, and
`Client`) and the permissions the plugin requests. It's used by built-in and
standalone plugins to record their declared capabilities.

## Properties

### PluginCapabilities.Manifest

A JSON string declaring the plugin's target data models and requested
permissions.

A JSON-encoded string describing the plugin's declared capabilities. It
contains a `Metadata` object whose `TargetDataModels` array names the data
models the plugin runs against (`Edit`, `Server`, and `Client`), and a
`Permissions` object listing the permissions the plugin requests. Defaults
to
`{"Metadata":{"TargetDataModels": ["Edit", "Server", "Client"]},"Permissions":{}}`,
which targets all three data models and requests no additional
permissions.

- **Type:** `string`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
