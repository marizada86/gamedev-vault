---
title: "SecurityCapabilities"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/SecurityCapabilities.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/SecurityCapabilities.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/SecurityCapabilities
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5238c8fce92326ada32535a4dc69472b8f5d9f46c58cba507e72f4120351651e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SecurityCapabilities

A set of [`Enum.SecurityCapability`](../enums/SecurityCapability.md) items. See
[script capabilities](../../../scripting/capabilities.md).

- **Kind:** datatype

## Description

An immutable set of [`Enum.SecurityCapability`](../enums/SecurityCapability.md) values that controls which
engine APIs and actions a script inside a sandboxed container can access.
Assign a `SecurityCapabilities` value to an instance's
[`Capabilities`](../classes/Instance.md) property to restrict the scripts
beneath it.

Capability enforcement takes effect when
[`Class.Workspace.SandboxedInstanceMode`](../classes/Workspace.md) is set to
[`Enum.SandboxedInstanceMode.Experimental`](../enums/SandboxedInstanceMode.md).

## Constructors

### SecurityCapabilities.new

Returns a new set of capabilities from zero or more
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items.

Returns a new set of capabilities from zero or more
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items.

```lua
local capabilities = SecurityCapabilities.new(Enum.SecurityCapability.Players,
    Enum.SecurityCapability.Animation,
    Enum.SecurityCapability.Basic)

local newScript = Instance.new("Script")
newScript.Capabilities = capabilities
```

**Parameters**

- `...` (`SecurityCapability`) — Zero or more [`Enum.SecurityCapability`](../enums/SecurityCapability.md) values to include in the new set.

### SecurityCapabilities.fromCurrent

Returns a new set of capabilities from the capabilities of the calling
function.

Returns a new set of capabilities from the capabilities of the calling
function.

## Methods

### SecurityCapabilities:Add

Returns a new set of capabilities with zero or more additions.

Returns a new set of capabilities with zero or more additions. If you add
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items that are already present, they are not
duplicated.

**Parameters**

- `...` (`SecurityCapability`) — Zero or more [`Enum.SecurityCapability`](../enums/SecurityCapability.md) values to add to the set.

**Returns**

- `SecurityCapabilities` — A new set containing the union of the original capabilities and the specified additions.

### SecurityCapabilities:Add

Returns a new set of capabilities with the provided set added.

Returns a new set of capabilities with the provided set added. If you add
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items that are already present, they are not
duplicated.

**Parameters**

- `capabilities` (`SecurityCapabilities`) — A `SecurityCapabilities` set whose items are added to the original.

**Returns**

- `SecurityCapabilities` — A new set containing the union of both sets.

### SecurityCapabilities:Remove

Returns a new set of capabilities with zero or more deletions.

Returns a new set of capabilities with zero or more deletions.
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items not present in the original set are
ignored.

**Parameters**

- `...` (`SecurityCapability`) — Zero or more [`Enum.SecurityCapability`](../enums/SecurityCapability.md) values to remove from the set.

**Returns**

- `SecurityCapabilities` — A new set with the specified capabilities removed.

### SecurityCapabilities:Remove

Returns a new set of capabilities with the provided set deleted.

Returns a new set of capabilities with the provided set deleted.
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items not present in the original set are
ignored.

**Parameters**

- `capabilities` (`SecurityCapabilities`) — A `SecurityCapabilities` set whose items are removed from the original.

**Returns**

- `SecurityCapabilities` — A new set with the items from the provided set removed.

### SecurityCapabilities:Contains

Returns whether a set of capabilities contains the specified
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items.

Returns whether a set of capabilities contains the specified
[`Enum.SecurityCapability`](../enums/SecurityCapability.md) items. The set must contain **all** provided
items to return true.

**Parameters**

- `...` (`SecurityCapability`) — Zero or more [`Enum.SecurityCapability`](../enums/SecurityCapability.md) values to check for membership in the set.

**Returns**

- `boolean` — `true` if the set contains all of the specified capabilities; `false` otherwise.

### SecurityCapabilities:Contains

Returns whether a set of capabilities contains another set of
capabilities.

Returns whether a set of capabilities contains another set of
capabilities. The set must contain **all** items in the provided set to
return true.

**Parameters**

- `capabilities` (`SecurityCapabilities`) — A `SecurityCapabilities` set to check for membership in the original set.

**Returns**

- `boolean` — `true` if the set contains all capabilities in the provided set; `false` otherwise.
