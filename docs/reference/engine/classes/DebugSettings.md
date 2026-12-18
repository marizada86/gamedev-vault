---
title: "DebugSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DebugSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DebugSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DebugSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 524f2eeaf1f7188989e22985e6ef89601f54e8774880c9ccfb0409c3d9ebdb21
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DebugSettings

Collection of various developer-facing diagnostics information.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated, NotBrowsable

## Description

The DebugSettings allows you to view diagnostics information regarding Roblox.
It is labeled as **Diagnostics** in the Roblox Studio Settings menu.

## Properties

### DebugSettings.DataModel

Describes whether a [`Class.DataModel`](DataModel.md) is actively in memory, as an integer
(where 1 = true, and 0 = false).

Describes whether a [`Class.DataModel`](DataModel.md) is actively in memory, as an integer
(where 1 = true, and 0 = false).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":false,"can_save":true}`

### DebugSettings.InstanceCount

The number of instances active in the simulation.

The number of instances active in the simulation.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":false,"can_save":true}`

### DebugSettings.IsScriptStackTracingEnabled

Whether or not a stacktrace is displayed in the output for an error.

Whether or not a stacktrace is displayed in the output for an error.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Errors
- **serialization:** `{"can_load":true,"can_save":true}`

### DebugSettings.JobCount

Returns the number of internal DataModel jobs actively being processed.

Returns the number of internal DataModel jobs actively being processed.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":false,"can_save":true}`

### DebugSettings.PlayerCount

The number of players currently in the active game-instance.

The number of players currently in the active game-instance.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":false,"can_save":true}`

### DebugSettings.ReportSoundWarnings

Whether or not sound warnings should be reported.

Whether or not sound warnings should be reported.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Errors
- **serialization:** `{"can_load":true,"can_save":true}`

### DebugSettings.RobloxVersion

The current client version of Roblox. Can also be retrieved by using the
version() function.

The current client version of Roblox. Can also be retrieved by using the
version() function.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Profile
- **serialization:** `{"can_load":false,"can_save":true}`

### DebugSettings.TickCountPreciseOverride

Sets the internal sampling method used to measure elapsed time with
consistency across platforms.

Sets the internal sampling method used to measure elapsed time with
consistency across platforms.

- **Type:** `TickCountSampleMethod`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Benchmarking
- **serialization:** `{"can_load":true,"can_save":true}`
