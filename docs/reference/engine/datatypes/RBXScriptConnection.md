---
title: "RBXScriptConnection"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/RBXScriptConnection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/RBXScriptConnection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/RBXScriptConnection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8457826cc9f3397f44e0f803399ff50aaaedd649e4ea13f2d19445b586868a3b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RBXScriptConnection

A connection between an [`Datatype.RBXScriptSignal`](RBXScriptSignal.md) and a function.

- **Kind:** datatype

## Description

The `RBXScriptConnection` data type is a special object returned by the
[`Connect()`](RBXScriptSignal.md) method of an event
([`Datatype.RBXScriptSignal`](RBXScriptSignal.md)). This is used primarily to disconnect a listener
from an [`Datatype.RBXScriptSignal`](RBXScriptSignal.md).

```lua
local part = Instance.new("Part")
-- Store reference to the RBXScriptConnection so it can be disconnected later
local connection : RBXScriptConnection = part.Touched:Connect(function(otherPart)
    print("Hello world!")
end)
-- Disconnect when the connection is no longer needed
connection:Disconnect()
```

## Properties

### RBXScriptConnection.Connected

The state of the RBXScriptConnection.

Describes whether or not the connection is still alive. This becomes
`false` if [`Disconnect()`](RBXScriptConnection.md) is
called.

- **Type:** `bool`

## Methods

### RBXScriptConnection:Disconnect

Disconnects the connection from the event.

Disconnects the connection from the event.

**Returns**

- `()`
