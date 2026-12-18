---
title: "SharedTableRegistry"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SharedTableRegistry.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SharedTableRegistry.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SharedTableRegistry
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94fda31f8a5ebc6455b18d4e8caf55f2f285fdf4ba9e831f864810ab801b1c67
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SharedTableRegistry

Provides a global registry of named [`Datatype.SharedTable`](../datatypes/SharedTable.md) objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Provides a global registry of named [`Datatype.SharedTable`](../datatypes/SharedTable.md) objects. It can be
used to store [`Datatype.SharedTable`](../datatypes/SharedTable.md) objects that are used by multiple
scripts.

## Methods

### SharedTableRegistry:GetSharedTable

Gets the registered [`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name.

Gets the registered [`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name. If no
[`Datatype.SharedTable`](../datatypes/SharedTable.md) with that name exists, a new [`Datatype.SharedTable`](../datatypes/SharedTable.md)
is created with that name and is returned.

- **Code samples:** SharedTableRegistry-GetSharedTable
- **security:** None
- **thread_safety:** Safe
- **capabilities:** ScriptGlobals

**Parameters**

- `name` (`string`) — The name of the registered [`Datatype.SharedTable`](../datatypes/SharedTable.md).

**Returns**

- `SharedTable` — The registered [`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name, or a newly created and registered [`Datatype.SharedTable`](../datatypes/SharedTable.md) if no [`Datatype.SharedTable`](../datatypes/SharedTable.md) was previously registered under that name.

### SharedTableRegistry:SetSharedTable

Registers the provided [`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name.

Registers the provided [`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name. If
the provided [`Datatype.SharedTable`](../datatypes/SharedTable.md) is `nil`, any existing
[`Datatype.SharedTable`](../datatypes/SharedTable.md) with the specified name is unregistered.

- **Code samples:** SharedTableRegistry-SetSharedTable
- **security:** None
- **thread_safety:** Safe
- **capabilities:** ScriptGlobals

**Parameters**

- `name` (`string`) — The name of the registered [`Datatype.SharedTable`](../datatypes/SharedTable.md).
- `st` (`SharedTable?`) — The [`Datatype.SharedTable`](../datatypes/SharedTable.md) object to register, or `nil` to unregister any previously registered [`Datatype.SharedTable`](../datatypes/SharedTable.md) object.

**Returns**

- `()`
