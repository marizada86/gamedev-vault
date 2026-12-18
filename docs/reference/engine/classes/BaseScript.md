---
title: "BaseScript"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BaseScript.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BaseScript.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BaseScript
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a719d42e0a848de8a7766aef52d1de3e1929abe10c96e87b822c06915e7af59a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BaseScript

The base class for all script objects which run automatically.

- **Kind:** class
- **Memory category:** Script
- **Inherits:** LuaSourceContainer
- **Tags:** NotCreatable
- **Descendants:** Script

## Description

The base class for all script objects which run automatically.

## Properties

### BaseScript.Disabled

Determines whether a [`Class.BaseScript`](BaseScript.md) runs or not.

Determines whether a [`Class.BaseScript`](BaseScript.md) runs or not.

Setting this property to true while the script is running drops its
references to the script's thread; a thread that is yielded (or that
yields later) is never resumed and becomes eligible for garbage
collection. A thread that is actively executing continues to run until it
next yields or returns.

If this property is changed from true to false, a fresh run of the script
is started. This means that [`Disabled`](BaseScript.md) can be
toggled to restart a script.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### BaseScript.Enabled

Determines whether a [`Class.BaseScript`](BaseScript.md) runs or not.

Determines whether a [`Class.BaseScript`](BaseScript.md) runs or not. We recommend this
property over the similar but opposite
[`Disabled`](BaseScript.md).

Setting this property to false while the script is running drops its
references to the script's thread; a thread that is yielded (or that
yields later) is never resumed and becomes eligible for garbage
collection. A thread that is actively executing continues to run until it
next yields or returns.

If this property is changed from false to true, a fresh run of the script
is started. This means that [`Enabled`](BaseScript.md) can be
toggled to restart a script.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`

### BaseScript.LinkedSource

The content ID of an uploaded script. When set binds the uploaded code to
the script's [`Class.Script.Source`](Script.md).

The content ID of an uploaded script. When set binds the uploaded code to
the script's [`Class.Script.Source`](Script.md).

By default, this property is set to _'[Embedded]'_. This means the source
of the script is not linked to an upload script and is instead written in
the script.

```lua
script.LinkedSource = "http://www.roblox.com/asset/?id=1014476" -- link source
```

Developers should remove a linked source via the properties window, rather
than setting the property to _'[Embedded]'_.

For the LinkedSource property for [`ModuleScripts`](ModuleScript.md),
please see [`Class.ModuleScript.LinkedSource`](ModuleScript.md).

- **Type:** `ContentId`
- **Tags:** Deprecated
- **Deprecated:** This property is now replaced by
[packages](../../../projects/assets/packages.md) which has greater
functionality.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LoadUnownedAsset

### BaseScript.RunContext

Determines the context under which the script runs.

Determines the context under which the script runs. Only available for
[`Scripts`](Script.md), not [`LocalScripts`](LocalScript.md).

When set to `Legacy`, [`Scripts`](Script.md) only run when parented to
certain containers. See
[Script types and locations](/scripting/locations.md).

If `RunContext` is assigned while the script is running, the engine drops
its references to that thread, and a fresh run of the script is started
under the new context (if possible). A thread that is actively executing
continues to run until it next yields or returns.

- **Type:** `RunContext`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
