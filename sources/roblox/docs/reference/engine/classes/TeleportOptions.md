---
title: "TeleportOptions"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TeleportOptions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TeleportOptions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TeleportOptions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc80dfd449f0ddc637b3762a519b40f86b0d7f9c9c1e3e0834232fa876d79a18
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportOptions

Optional input arguments to the [`Class.TeleportService:TeleportAsync()`](TeleportService.md)
function.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

This class is an optional parameter to the
[`Class.TeleportService:TeleportAsync()`](TeleportService.md) function that allows developers to
provide arguments for the teleport call.

Only one of the following private server routing fields may be set at a time.
Setting more than one causes an error:

- [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md)
- [`Class.TeleportOptions.VipServerId`](TeleportOptions.md)
- [`Class.TeleportOptions.ReservedServerAccessCode`](TeleportOptions.md)
- [`Class.TeleportOptions.ShouldReserveServer`](TeleportOptions.md)
- [`Class.TeleportOptions.ServerInstanceId`](TeleportOptions.md)

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

## Properties

### TeleportOptions.ForcePublicServer

Guarantees the teleport destination will be a public server, preventing a
player from automatically being placed in their private (VIP) server.

For a single-player teleport with no server routing option, the engine may
infer that the player should return to a VIP server they originally
joined. Set this property to `true` to skip that inference and send the
player to a public server. It defaults to `false` and applies only to this
teleport; it does not clear the player's VIP context for later teleports.

Like the routing fields below, this property is mutually exclusive:
setting it next to [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md),
[`Class.TeleportOptions.VipServerId`](TeleportOptions.md),
[`Class.TeleportOptions.ReservedServerAccessCode`](TeleportOptions.md),
[`Class.TeleportOptions.ShouldReserveServer`](TeleportOptions.md), or
[`Class.TeleportOptions.ServerInstanceId`](TeleportOptions.md) causes an error.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

### TeleportOptions.ReservedServerId

The reserved server ID that indicates the reserved server to teleport to.

This property specifies a developer-supplied identifier for a reserved
server. Set it to any random GUID to target a new, random reserved server.
A random GUID can be generated with
[`HttpService:GenerateGUID(false)`](HttpService.md). Pass
the [`Class.TeleportOptions`](TeleportOptions.md) instance to
[`Class.TeleportService:TeleportAsync()`](TeleportService.md).

The first teleport using some new ID creates the reserved server. Reusing
the same ID routes subsequent teleports to that same reserved server.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

### TeleportOptions.VipServerId

The VIP server ID that indicates the VIP server to teleport to.

This property specifies the identifier for a VIP server (known as private
servers to players). Set it to the [`Class.DataModel.PrivateServerId`](DataModel.md) of
the target VIP server and pass the [`Class.TeleportOptions`](TeleportOptions.md) instance to
[`Class.TeleportService:TeleportAsync()`](TeleportService.md).

This property is distinct from [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md),
which targets reserved servers.

A VIP server ID is scoped to the experience that owns the VIP server. You
may use it with the place ID of any place in that experience, not just the
root place, but using it with a place ID from a different experience is
rejected.

When no private-server routing field is set, the engine chooses the
destination server: the join can be public, or a VIP server the player has
recent context for.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

### TeleportOptions.ReservedServerAccessCode

The reserved server access code that indicates the reserved server that
the teleport should be to.

This property is deprecated and no longer supported. It remains available
for backward compatibility but should not be used for new work.

It indicates the reserved server access code for the reserved server that
the user(s) should be teleported to. The access code is obtained either
from [`Class.TeleportService:ReserveServerAsync()`](TeleportService.md) or from
[`Class.TeleportAsyncResult.ReservedServerAccessCode`](TeleportAsyncResult.md).

For new work, use [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) with a
developer-generated GUID instead. See
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **Tags:** Deprecated
- **Deprecated:** Use [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) with a developer-generated
GUID and [`Class.TeleportService:TeleportAsync()`](TeleportService.md) instead. For VIP servers,
use [`Class.TeleportOptions.VipServerId`](TeleportOptions.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

### TeleportOptions.ServerInstanceId

The [`Class.DataModel.JobId`](DataModel.md) of the server instance to teleport to.

This property indicates the [`Class.DataModel.JobId`](DataModel.md) of the server instance
the user(s) should be teleported to.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

### TeleportOptions.ShouldReserveServer

A flag to indicate if a reserved server should be allocated and the
players should then be teleported to this allocation.

When set to `true`, a reserved server is created and the player(s) are
teleported to the new server.

This property is deprecated and no longer supported. For new work,
generate a GUID with [`Class.HttpService:GenerateGUID(false)`](HttpService.md), set
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md), and call
[`Class.TeleportService:TeleportAsync()`](TeleportService.md).

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** Use [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) with a developer-generated
GUID and [`Class.TeleportService:TeleportAsync()`](TeleportService.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Teleport

## Methods

### TeleportOptions:GetTeleportData

Returns the teleport data stored in the [`Class.TeleportOptions`](TeleportOptions.md) instance
by [`Class.TeleportOptions:SetTeleportData()`](TeleportOptions.md).

This function returns the teleport data stored in the
[`Class.TeleportOptions`](TeleportOptions.md) instance by
[`Class.TeleportOptions:SetTeleportData()`](TeleportOptions.md).

Once a player has teleported, teleport data can be retrieved using the
[`Class.Player:GetJoinData()`](Player.md) and
[`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md) functions.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Returns**

- `Variant` — The teleport data previously stored by [`Class.TeleportOptions:SetTeleportData()`](TeleportOptions.md), or nil if no data was set.

### TeleportOptions:SetTeleportData

Setter function for data to be passed to the destination place.

This is a setter function for data to be passed to the destination place.
On the destination place, this data can be retrieved using
[`Class.Player:GetJoinData()`](Player.md) or
[`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).

For example, the following snippet would send the
[`Class.DataModel.PlaceId`](DataModel.md) and [`Class.DataModel.JobId`](DataModel.md) in a dictionary
passing the teleport data in a [`Class.TeleportOptions`](TeleportOptions.md) instance using
[`Class.TeleportOptions:SetTeleportData()`](TeleportOptions.md):

```lua
-- Server
local teleportOptions = Instance.new("TeleportOptions")
local teleportData = {
    placeId = game.PlaceId,
    jobId = game.JobId
}
teleportOptions:SetTeleportData(teleportData)
TeleportService:TeleportAsync(game.PlaceId, {player}, teleportOptions)
```

This data could then be retrieved upon arrival using the
GetLocalPlayerTeleportData() function as follows:

```lua
-- Client
local TeleportService = game:GetService("TeleportService")

local teleportData = TeleportService:GetLocalPlayerTeleportData()
if teleportData then
    local placeId = teleportData.placeId
    local jobId = teleportData.JobId
end
```

If no `teleportData` was set in the teleportation function this
GetLocalPlayerTeleportData() will return `nil`.

###### Allowed data types

Teleport data may only contain value types. It cannot contain
[`Instances`](Instance.md) or other types that reference engine state, as
these cannot safely cross the boundary between servers.

Allowed:

- Primitives: `bool`, `number`, and `string`
- Value types such as [`Datatype.Vector3`](../datatypes/Vector3.md), [`Datatype.CFrame`](../datatypes/CFrame.md),
  [`Datatype.Color3`](../datatypes/Color3.md), [`Datatype.UDim2`](../datatypes/UDim2.md), [`Datatype.NumberSequence`](../datatypes/NumberSequence.md),
  [`Datatype.ColorSequence`](../datatypes/ColorSequence.md), `Enum` items, and similar
- Tables and arrays (without mixed keys) containing only the allowed types
  above, nested up to a reasonable depth and size

Not allowed (these will be removed from the data before the teleport
completes):

- [`Class.Instance`](Instance.md) and instance references
- [`Connections`](../datatypes/RBXScriptConnection.md), [`Datatype.RBXScriptSignal`](../datatypes/RBXScriptSignal.md),
  and functions
- `SharedTable`
- Types that reference engine or [`Class.DataModel`](DataModel.md) state, such as
  [`Class.InputObject`](InputObject.md), [`Datatype.RaycastParams`](../datatypes/RaycastParams.md), and
  [`Datatype.RaycastResult`](../datatypes/RaycastResult.md)

If teleport data contains a disallowed type, that value is removed and an
error is written to the developer console. Convert instance references to
plain values (for example, a numeric ID or a string path).

For more information on how to send and receive user data along with
teleports, see, see
[Teleporting Between Places](../../../projects/teleport.md#sending-user-data-along-with-teleports).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `teleportData` (`Variant`) — Data to be passed to the destination place.

**Returns**

- `()`
