---
title: "TeleportService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TeleportService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TeleportService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TeleportService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c398522f3db9ae0ef9e19a35f85b301025070a4b7c46cead34d6d70ac0dccfb1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportService

Enables transporting [`Players`](Player.md) between places and servers. For
more information on how to teleport players between servers, see
[Teleport between places](../../../projects/teleport.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

**TeleportService** is responsible for transporting [`Players`](Player.md)
between different places and servers.

For more information on how to teleport players between servers, see
[Teleport between places](../../../projects/teleport.md).

## Properties

### TeleportService.CustomizedTeleportUI

No longer functional.

This property used to control whether or not a [`Class.Message`](Message.md) would be
shown by default. The default message has been removed, so this no longer
does anything.

- **Type:** `boolean`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This item is deprecated since the default message it controls has been
removed. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Teleport

## Methods

### TeleportService:GetArrivingTeleportGui

Returns the _customLoadingScreen_ the
[`LocalPlayer`](Players.md) arrived into the place with.

This function returns the _customLoadingScreen_ the
[`LocalPlayer`](Players.md) arrived into the place with.

Note, the _customLoadingScreen_ will not be used if the destination place
is in a different game.

###### Loading Screen

During a teleport, while the destination place is loading, the
_customLoadingScreen_ is parented to the [`Class.CoreGui`](CoreGui.md). Once the place
has loaded the [`loading screen`](ScreenGui.md) is
[`parented`](Instance.md) to _nil_.

If you wish to preserve the _customLoadingScreen_ and perform your own
transitions, you will need to parent it to the local player's
[`Class.PlayerGui`](PlayerGui.md). For an example of this, see the code sample below.

- **Code samples:** handling-a-teleport-loading-gui
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Returns**

- `Instance` — The _customLoadingScreen_ the [`LocalPlayer`](Players.md) arrived into the place with.

### TeleportService:GetLocalPlayerTeleportData

Returns the _teleportData_ the [`Class.Players.LocalPlayer`](Players.md) arrived into
the place with.

This function returns the teleport data the [`Class.Players.LocalPlayer`](Players.md)
arrived with. It can only be called from the client.

Exploiters can spoof teleport data. Send secure data such as player
currency through a server-side service such as [`Class.DataStoreService`](DataStoreService.md) to
prevent tampering.

- **Code samples:** getting-LocalPlayer-teleport-data
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Returns**

- `Variant` — The teleport data the [`Class.Players.LocalPlayer`](Players.md) arrived into the place with.

### TeleportService:GetPlayerPlaceInstanceAsync

Returns the [`PlaceId`](DataModel.md) and
[`JobId`](DataModel.md) of the server the user with the given
[`UserId`](Player.md) is in provided it is in the same game as the
current place.

This function returns the [`PlaceId`](DataModel.md) and
[`JobId`](DataModel.md) of the server the user with the given
[`UserId`](Player.md) is in, provided it is in the same game as the
current place.

Then, [`Class.TeleportService:TeleportToPlaceInstance()`](TeleportService.md) can be called with
this information to allow a user to join the target user's server.

Upon a successful lookup, the function returns the following values:

<table>
	<thead>
		<tr>
			<th>#</th>
			<th>Name</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td><b>1</b></td>
   			<td> currentInstance</td>
			<td>bool</td>
			<td>A bool indicating if the user was found in the current instance</td>
		</tr>
		<tr>
			<td><b>2</b></td>
   			<td>error</td>
			<td>string</td>
			<td>An error message in the event of the lookup failing</td>
		</tr>
		<tr>
			<td><b>3</b></td>
   			<td>placeId</td>
			<td>int64</td>
			<td>The PlaceId of the server the user is in</td>
		</tr>
		<tr>
			<td><b>4</b></td>
   			<td>instanceId</td>
			<td>string</td>
			<td>The JobId of the server the user is in</td>
		</tr>
	</tbody>
</table>

If there is a problem during lookup, such as the user being offline, an
error is thrown. It is recommended that you wrap calls to this function in
`pcall`.

###### Limitations

You should be aware of the following limitations when using this function:

- This function can only be called by the server.
- This function may fail to return the correct information if the user is
  teleporting.
- It is possible for this function to throw an error, hence developers
  should wrap it in a [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) (see example below)
- As this function returns the JobId of the server and not the access code
  returned by [`Class.TeleportService:ReserveServerAsync()`](TeleportService.md), the ID
  returned is not appropriate for use with reserved servers.

###### Studio Limitation

Note that this function does not work during playtesting in Roblox Studio;
to use it, you must publish the experience and play it in the Roblox
application.

- **Tags:** Yields
- **Code samples:** following-a-player-in-a-universe
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the [`Class.Player`](Player.md).

**Returns**

- `Tuple` — See the table above.

### TeleportService:GetTeleportSetting

Retrieves a teleport setting saved using
[`Class.TeleportService:SetTeleportSetting()`](TeleportService.md) using the given key.

This function retrieves a teleport setting saved using
[`Class.TeleportService:SetTeleportSetting()`](TeleportService.md) using the given key.

This method is intended for use on the client only and should not be used
on the server.

Teleport settings are preserved across teleportations within the same
game. This means data can be saved using
[`Class.TeleportService:SetTeleportSetting()`](TeleportService.md) in one place and retrieved
using GetTeleportSetting in another place the user has been teleported to.

For example, in a game that allowed crouching you could save whether the
user is currently crouching prior to teleporting as a teleport setting.
This could then be retrieved in the destination place after the
teleportation:

```lua
local TeleportService = game:GetService("TeleportService")

local isCrouching = TeleportService:GetTeleportSetting("isCrouching")
```

If no teleport setting exists under the given key, this function will
return _nil_.

###### Differences from GlobalDataStores

Although they share some similarities, there are some key differences
between teleport settings and datastores:

- [`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) stores the data on Roblox servers
  whereas SetTeleportSetting stores the data locally
- Data stored in a [`Class.GlobalDataStore`](GlobalDataStore.md) is preserved after the user
  leaves the game universe whereas teleport settings are not
- [`GlobalDataStores`](GlobalDataStore.md) can only be accessed on the
  server, whereas teleport settings can only be accessed on the client
- [`GlobalDataStores`](GlobalDataStore.md) have usage limits, whereas
  teleport settings do not

In general teleport settings should be used to preserve client side
information within a single play session across different places in a
game. [`GlobalDataStores`](GlobalDataStore.md) should be used to save
important player data that needs to be accessed across player sessions.

###### Teleport settings and security

As teleport settings are stored locally, it is possible they can be
manipulated by malicious users. This risk can be mitigated by employing
server side validation.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `setting` (`string`) — The key the value was stored under using [`Class.TeleportService:SetTeleportSetting()`](TeleportService.md).

**Returns**

- `Variant` — The value stored under the given key.

### TeleportService:PromptExperienceDetailsAsync

Prompts a [`Class.Player`](Player.md) with information about the specified experience.
The player can choose to teleport to the target experience through the
prompt.

Prompts the specified [`Class.Player`](Player.md) with information of the specified
experience. The prompt includes the experience name, creator name,
maturity rating, etc. The prompt also includes a **Join** button which the
player can use to be teleported to the target experience. If the player is
ineligible to join the target experience, the button will be disabled.

Any teleport failures after the player clicks the **Join** button will
also fire [`Class.TeleportService.TeleportInitFailed`](TeleportService.md) providing a reason
for the failure.

###### Limitations

- For security purposes, teleporting a user from your experience to
  another experience owned by others fails by default. See
  [here](../../../projects/teleport.md#enable-cross-experience-teleportation)
  for steps to enable cross-experience teleportation.
- This function currently can only be called from the client with
  [`Class.Players.LocalPlayer`](Players.md) as the `player` parameter.
- The join button will always be disabled during Studio playtesting; to
  test aspects of your experience using it, you must publish the
  experience and play it in the Roblox application.

- **Tags:** Yields
- **Code samples:** present-experience-details-page
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) to be presented the prompt.
- `universeId` (`int64`) — [`Class.DataModel.UniverseId`](DataModel.md) of the experience to be presented to the [`Class.Player`](Player.md).

**Returns**

- `PromptExperienceDetailsResult` — [`Enum.PromptExperienceDetailsResult`](../enums/PromptExperienceDetailsResult.md)

### TeleportService:ReserveServer

Returns an access code that can be used to teleport players to a reserved
server, along with the [`Class.DataModel.PrivateServerId`](DataModel.md) for it.

This function is deprecated and no longer supported. It remains available
for backward compatibility but should not be used for new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) with
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) instead. Generate a GUID with
[`Class.HttpService:GenerateGUID()`](HttpService.md) and pass it as
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md).
- **Code samples:** TeleportService-ReserveServer1, teleportservice-teleport-to-a-reserved-server-via-chat
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `placeId` (`int64`) — The [`Class.DataModel.PlaceId`](DataModel.md) of the place the reserved server is being created for.

**Returns**

- `Tuple` — The server access code required by [`Class.TeleportService:TeleportToPrivateServer()`](TeleportService.md) and the [`Class.DataModel.PrivateServerId`](DataModel.md) for the reserved server.

### TeleportService:ReserveServerAsync

Returns an access code that can be used to teleport players to a reserved
server, along with the [`Class.DataModel.PrivateServerId`](DataModel.md) for it.

This function is deprecated and no longer supported. It remains available
for backward compatibility but should not be used for new work. It can
only be called on the server.

For new work, generate a GUID with [`Class.HttpService:GenerateGUID()`](HttpService.md), set
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md), and call
[`Class.TeleportService:TeleportAsync()`](TeleportService.md).

You can see if the current server is a reserved server by using the
following code:

```lua
local isReserved = game.PrivateServerId ~= "" and game.PrivateServerOwnerId == 0
```

The [`Class.DataModel.PrivateServerId`](DataModel.md) is constant across all server
instances associated with the server access code, the
[`Class.DataModel.JobId`](DataModel.md) is not.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

###### Cross-Platform Play

Players on Xbox and PlayStation with cross‑play disabled will arrive in a
different server than players with cross‑play enabled. This can cause
multiple game servers with the same
[`PrivateServerId`](DataModel.md) to exist. You can use
[`Class.DataModel.MatchmakingType`](DataModel.md) to differentiate these game servers.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) with
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) instead. Generate a GUID with
[`Class.HttpService:GenerateGUID()`](HttpService.md) and pass it as
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md).
- **Code samples:** TeleportService-ReserveServer1, teleportservice-teleport-to-a-reserved-server-via-chat
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `placeId` (`int64`) — The [`Class.DataModel.PlaceId`](DataModel.md) of the place the reserved server is being created for.

**Returns**

- `Tuple` — The server access code required by [`Class.TeleportService:TeleportToPrivateServer()`](TeleportService.md) and the [`Class.DataModel.PrivateServerId`](DataModel.md) for the reserved server.

### TeleportService:SetTeleportGui

Sets the custom [`teleport GUI`](ScreenGui.md) that will be shown to the
local user during teleportation, prior to the teleport being invoked.

This function sets the custom [`teleport GUI`](ScreenGui.md) that will be
shown to the local user during teleportation, prior to the teleport being
invoked.

Note, the [`teleport GUI`](ScreenGui.md) will not be used if the
destination place is in a different game. It will also not persist across
multiple teleports and will need to be set prior to each one.

This function should only be used on the client. If the teleportation
function is called from the server (as is the case with
[`Class.TeleportService:TeleportAsync()`](TeleportService.md)) then this function should be
called on the client prior to this. One way of doing this is listening to
a [`Class.RemoteEvent`](RemoteEvent.md) that fires several seconds before teleportation.

###### Loading screen

During a teleport, while the destination place is loading, the
_customLoadingScreen_ is parented to the [`Class.CoreGui`](CoreGui.md). Once the place
has loaded the [`loading screen`](ScreenGui.md) is
[`parented`](Instance.md) to _nil_.

This [`Class.ScreenGui`](ScreenGui.md) can be fetched at the destination place using
[`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md), allowing you to parent
it to the [`Class.PlayerGui`](PlayerGui.md) and perform your own transitions.

You are advised to also [`parent`](Instance.md) the
[`Class.ScreenGui`](ScreenGui.md) to the [`Class.PlayerGui`](PlayerGui.md) in the start place while the
teleport is initiating.

###### External references

The teleport GUI and all of its descendants are carried to the destination
place, but any property that references an [`Class.Instance`](Instance.md) **outside**
the GUI's own tree is cleared during the teleport. For example, a
[`Class.Sound`](Sound.md) inside the GUI whose [`SoundGroup`](Sound.md)
points to a [`Class.SoundGroup`](SoundGroup.md) under [`Class.SoundService`](SoundService.md) will arrive with
that reference set to `nil`, because the target lives outside the GUI and
cannot safely cross the boundary between servers.

References that point to other instances **within** the GUI tree are
preserved. If your loading screen depends on an external instance,
recreate that instance inside the GUI tree.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

- **Code samples:** teleporting-the-local-player
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `gui` (`Instance`) — The loading [`Class.ScreenGui`](ScreenGui.md) that is to be displayed during teleportation.

**Returns**

- `()`

### TeleportService:SetTeleportSetting

Stores a value under a given key that persists across all teleportations
in the same game.

This function stores a value under a given key that persists across all
teleportations in the same game.

This method is intended for use on the client only and should not be used
on the server.

The stored value can later be retrieved using
[`Class.TeleportService:GetTeleportSetting()`](TeleportService.md). This will work in the
current place and any subsequent places the [`Class.Players.LocalPlayer`](Players.md)
teleports to, provided they are in the same game.

For example, in a game that allowed crouching you could save whether the
user is currently crouching prior to teleporting as a teleport setting:

```lua
local TeleportService = game:GetService("TeleportService")

local isCrouching = false
TeleportService:SetTeleportSetting("isCrouching", isCrouching)
```

The stored value may only contain value types. It cannot contain
[`Instances`](Instance.md) or other types that reference engine state, as
these cannot safely cross the boundary between servers.

Allowed values:

- Primitives: a `bool`, a `number`, or a `string`
- Value types such as [`Datatype.Vector3`](../datatypes/Vector3.md), [`Datatype.CFrame`](../datatypes/CFrame.md),
  [`Datatype.Color3`](../datatypes/Color3.md), [`Datatype.UDim2`](../datatypes/UDim2.md), [`Datatype.NumberSequence`](../datatypes/NumberSequence.md),
  [`Datatype.ColorSequence`](../datatypes/ColorSequence.md), `Enum` items, and similar
- A table without mixed keys (all strings or all integers) containing only
  the allowed types above

Not allowed (these will be removed before the teleport completes):

- [`Class.Instance`](Instance.md) and instance references
- [`Connections`](../datatypes/RBXScriptConnection.md), [`Datatype.RBXScriptSignal`](../datatypes/RBXScriptSignal.md),
  and functions
- `SharedTable`
- Types that reference engine or [`Class.DataModel`](DataModel.md) state, such as
  [`Class.InputObject`](InputObject.md), [`Datatype.RaycastParams`](../datatypes/RaycastParams.md), and
  [`Datatype.RaycastResult`](../datatypes/RaycastResult.md)

If a stored setting contains a disallowed type, that value is removed and
an error is written to the developer console. Convert instance references
to plain values (for example, a numeric ID or a string path).

If data is already stored under the given key, the previous value will be
overwritten by the new value.

###### Differences from GlobalDataStores

Although they share some similarities, there are some key differences
between teleport settings and datastores:

- [`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) stores the data on Roblox servers
  whereas SetTeleportSetting stores the data locally
- Data stored in a [`Class.GlobalDataStore`](GlobalDataStore.md) is preserved after the user
  leaves the game universe whereas teleport settings are not
- [`GlobalDataStores`](GlobalDataStore.md) can only be accessed on the
  server, whereas teleport settings can only be accessed on the client
- [`GlobalDataStores`](GlobalDataStore.md) have usage limits, whereas
  teleport settings do not

In general teleport settings should be used to preserve client side
information within a single play session across different places in a
game. [`GlobalDataStores`](GlobalDataStore.md) should be used to save
important player data that needs to be accessed across player sessions.

###### Teleport settings and security

As teleport settings are stored locally, it is possible they can be
manipulated by malicious users. This risk can be mitigated by employing
server side validation.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Teleport

**Parameters**

- `setting` (`string`) — The key to store the _value_ under. This key can be used to retrieve the value using [`Class.TeleportService:GetTeleportSetting()`](TeleportService.md).
- `value` (`Variant`) — The value to store.

**Returns**

- `()`

### TeleportService:Teleport

Teleports a [`Class.Player`](Player.md) to the place associated with the given
`placeId`.

This method should not be used for new work; the numerous teleport
functions have been combined into a single method,
[`TeleportAsync()`](TeleportService.md), which should be
used instead.

- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) for
server-side teleports. For client-side teleports, use a
[`Class.RemoteEvent`](RemoteEvent.md) to signal the server to call `TeleportAsync()`. For a
migration guide, see
[Teleport between places](../../../projects/teleport.md#migrate-to-secure-teleports).
- **Code samples:** teleporting-the-local-player, teleporting-from-the-server
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The ID of the place to teleport to.
- `player` (`Instance`, default `nil`) — The [`Class.Player`](Player.md) to teleport, if this function is being called from the client this defaults to the [`Class.Players.LocalPlayer`](Players.md).
- `teleportData` (`Variant`) — Optional data to be passed to the destination place. Can be retrieved using [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).
- `customLoadingScreen` (`Instance`, default `nil`) — Optional custom loading screen to be placed in the [`Class.CoreGui`](CoreGui.md) at the destination place. Can be retrieved using [`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md).

**Returns**

- `()`

### TeleportService:TeleportAsync

The all-encompassing method to teleport a player or group of players from
one server to another.

This function serves as the all-encompassing method to teleport a player
or group of players from one server to another. It can be used to:

- Teleport players to a different place.
- Teleport players to a specific server.
- Teleport players to a reserved server.

For a single-player teleport with no server routing option, the engine can
infer that the player should return to a VIP server if the player
originally joined in a VIP server. If that inferred VIP join fails for an
eligible reason, the engine can fall back to a public server. Set
[`Class.TeleportOptions.ForcePublicServer`](TeleportOptions.md) to skip this inference for the
current teleport.

###### Server-Only

This method can only be called from the server. If you need to initiate a
teleport from the client, use a [`Class.RemoteEvent`](RemoteEvent.md) to signal the server,
then call [`Class.TeleportService:TeleportAsync()`](TeleportService.md) from a server
[`Class.Script`](Script.md). Client-side teleports using
[`Class.TeleportService:Teleport()`](TeleportService.md) is not recommended for new work. See
[Teleport between places](../../../projects/teleport.md) for more
information.

###### Group Teleport Limitations

- Groups of players can only be teleported within a single experience.
- No more than 50 players can be teleported with a single
  [`Class.TeleportService:TeleportAsync()`](TeleportService.md) call.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

###### Potential Errors

This is a list of potential reasons a teleport may fail, ranging from
invalid teleports to network issues.

<table>
    <thead>
        <tr>
            <th>Error</th>
           	<th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Invalid placeId</td>
            <td>The provided place ID is below 0.</td>
        </tr>
        <tr>
            <td>Players empty</td>
            <td>The provided list of players to teleport is empty.</td>
        </tr>
        <tr>
            <td>List of players instances is incorrect</td>
            <td>Any of the provided players is not a Player object.</td>
        </tr>
        <tr>
            <td>TeleportOptions not of correct type</td>
            <td>The provided teleportOption is not a TeleportOptions object.</td>
        </tr>
        <tr>
            <td>TeleportAsync called from Client</td>
            <td>The client called TeleportAsync, which can only be called from the server.</td>
        </tr>
        <tr>
            <td>Incompatible Parameters</td>
            <td>
              Conflicting teleport options were used and TeleportService doesn't know where to send the player.<br><br>
              Only one of the following private-server routing fields may be set at a time:<br>
               * ReservedServerId<br>
               * VipServerId<br>
               * ReservedServerAccessCode<br>
               * ShouldReserveServer<br>
               * ServerInstanceId
            </td>
        </tr>
    </tbody>
</table>

For more information on how to teleport players between servers and
receive user data from a teleport, see
[Teleport between places](../../../projects/teleport.md#sending-user-data-along-with-teleports).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The place ID the player(s) should be teleported to.
- `players` (`List<Player>`) — An array of the player(s) to teleport.
- `teleportOptions` (`Instance`, default `nil`) — An optional [`Class.TeleportOptions`](TeleportOptions.md) object containing additional arguments to the [`Class.TeleportService:TeleportAsync()`](TeleportService.md) call. If this is not passed, no result will be returned.

**Returns**

- `Instance` — If a [`Class.TeleportOptions`](TeleportOptions.md) parameter is passed with a VIP or reserved server destination, this will be a [`Class.TeleportAsyncResult`](TeleportAsyncResult.md) object that provides information about the final teleport destination.

### TeleportService:TeleportPartyAsync

Teleports a group of [`Players`](Player.md) to the same server of the
place with the given [`PlaceId`](DataModel.md), returning the
[`JobId`](DataModel.md) of the server instance they were teleported
to.

This method should not be used for new work; the numerous teleport
functions have been combined into a single method,
[`TeleportAsync()`](TeleportService.md), which should be
used instead.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) instead. For a
migration guide, see
[Teleport between places](../../../projects/teleport.md#migrate-to-secure-teleports).
- **Code samples:** teleport-all-players-in-the-server
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The ID of the place to teleport to.
- `players` (`Instances`) — An array containing the [`Players`](Player.md) to teleport.
- `teleportData` (`Variant`) — Optional data to be passed to the destination place. Can be retrieved using [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).
- `customLoadingScreen` (`Instance`, default `nil`) — Optional custom loading screen to be placed in the [`Class.CoreGui`](CoreGui.md) at the destination place. Can be retrieved using [`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md).

**Returns**

- `string` — The [`Class.DataModel.JobId`](DataModel.md) of the server instance the [`Players`](Player.md) were teleported to.

### TeleportService:TeleportToPlaceInstance

Teleports a [`Class.Player`](Player.md) to the server instance associated with the
given _placeId_ and _instanceId_.

This method should not be used for new work; the numerous teleport
functions have been combined into a single method,
[`TeleportAsync()`](TeleportService.md), which should be
used instead.

- **Tags:** Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) instead. For a
migration guide, see
[Teleport between places](../../../projects/teleport.md#migrate-to-secure-teleports).
- **Code samples:** following-a-player-in-a-universe
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The ID of the place to teleport to.
- `instanceId` (`string`) — The [`Class.DataModel.JobId`](DataModel.md) of the server instance to teleport to.
- `player` (`Instance`, default `nil`) — The [`Class.Player`](Player.md) to teleport, if this function is being called from the client this defaults to the [`Class.Players.LocalPlayer`](Players.md).
- `spawnName` (`string`) — Optional name of the [`Class.SpawnLocation`](SpawnLocation.md) to spawn at.
- `teleportData` (`Variant`) — Optional data to be passed to the destination place. Can be retrieved using [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).
- `customLoadingScreen` (`Instance`, default `nil`) — Optional custom loading screen to be placed in the [`Class.CoreGui`](CoreGui.md) at the destination place. Can be retrieved using [`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md).

**Returns**

- `()`

### TeleportService:TeleportToPrivateServer

Teleport a group of [`Players`](Player.md) to a reserved server created
using [`Class.TeleportService:ReserveServerAsync()`](TeleportService.md).

This method is deprecated and no longer supported. It remains available
for backward compatibility but should not be used for new work. Use
[`TeleportAsync()`](TeleportService.md) with
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) instead.

- **Tags:** Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) with
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) instead. Generate a GUID with
[`Class.HttpService:GenerateGUID()`](HttpService.md) and pass it as
[`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md).
- **Code samples:** teleportservice-teleport-to-a-reserved-server-via-chat, TeleportService-ReserveServer1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The ID of the place to teleport to.
- `reservedServerAccessCode` (`string`) — The reserved server access code returned by [`Class.TeleportService:ReserveServerAsync()`](TeleportService.md).
- `players` (`Instances`) — An array of [`Players`](Player.md) to teleport.
- `spawnName` (`string`) — Optional name of the [`Class.SpawnLocation`](SpawnLocation.md) to spawn at.
- `teleportData` (`Variant`) — Optional data to be passed to the destination place. Can be retrieved using [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).
- `customLoadingScreen` (`Instance`, default `nil`) — Optional custom loading screen to be placed in the [`Class.CoreGui`](CoreGui.md) at the destination place. Can be retrieved using [`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md).

**Returns**

- `()`

### TeleportService:TeleportToSpawnByName

A variant of [`Class.TeleportService:Teleport()`](TeleportService.md) that causes the
[`Class.Player`](Player.md) to spawn at a [`Class.SpawnLocation`](SpawnLocation.md) of the given name at
the destination place.

This method should not be used for new work; the numerous teleport
functions have been combined into a single method,
[`TeleportAsync()`](TeleportService.md), which should be
used instead.

- **Tags:** Deprecated
- **Deprecated:** Use [`TeleportAsync()`](TeleportService.md) instead. For a
migration guide, see
[Teleport between places](../../../projects/teleport.md#migrate-to-secure-teleports).
- **Code samples:** TeleportService-TeleportToSpawnByName1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Teleport

**Parameters**

- `placeId` (`int64`) — The ID of the place to teleport to.
- `spawnName` (`string`) — The name of the [`Class.SpawnLocation`](SpawnLocation.md) to spawn at.
- `player` (`Instance`, default `nil`) — The [`Class.Player`](Player.md) to teleport, if this function is being called from the client this defaults to the [`Class.Players.LocalPlayer`](Players.md).
- `teleportData` (`Variant`) — Optional data to be passed to the destination place. Can be retrieved using [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).
- `customLoadingScreen` (`Instance`, default `nil`) — Optional custom loading screen to be placed in the [`Class.CoreGui`](CoreGui.md) at the destination place. Can be retrieved using [`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md).

**Returns**

- `()`

## Events

### TeleportService.LocalPlayerArrivedFromTeleport

Fires when the [`LocalPlayer`](Players.md) enters the place
following a teleport.

This function fires when the [`Class.Players.LocalPlayer`](Players.md) enters the place
following a teleport. The `teleportData` and `customLoadingScreen` are
provided as arguments.

When fetching _teleportData_ and the _customLoadingScreen_ you are advised
to use [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md) and
[`Class.TeleportService:GetArrivingTeleportGui()`](TeleportService.md) instead. This is because
these functions can be called immediately without having to wait for this
event to fire.

This event should be connected immediately in a [`Class.LocalScript`](LocalScript.md)
parented to [`Class.ReplicatedFirst`](ReplicatedFirst.md). Otherwise, when the connection is
made the event may have already fired.

###### Loading Screen

During a teleport, while the destination place is loading, the
_customLoadingScreen_ is parented to the [`Class.CoreGui`](CoreGui.md). Once the place
has loaded the [`loading screen`](ScreenGui.md) is
[`parented`](Instance.md) to _nil_.

If you wish to preserve the _customLoadingScreen_ and perform your own
transitions, you will need to parent it to the local player's
[`Class.PlayerGui`](PlayerGui.md). For example, using the following code inside a
[`Class.LocalScript`](LocalScript.md) in [`Class.ReplicatedFirst`](ReplicatedFirst.md):

```lua
local TeleportService = game:GetService("TeleportService")
local Players = game:GetService("Players")
local ReplicatedFirst = game:GetService("ReplicatedFirst")

TeleportService.LocalPlayerArrivedFromTeleport:Connect(function(customLoadingScreen, teleportData)
	local playerGui = Players.LocalPlayer:WaitForChild("PlayerGui")
	ReplicatedFirst:RemoveDefaultLoadingScreen()

	customLoadingScreen.Parent = playerGui
	-- animate screen here
	wait(5)
	-- destroy screen
	customLoadingScreen:Destroy()
end)
```

The _customLoadingScreen_ will not be used if the destination place is in
a different game.

###### Studio Limitation

See
[Test teleports](https://create.roblox.com/docs/projects/teleport#test-teleports-in-studio)
for information on using this function in Studio testing.

- **security:** None
- **capabilities:** Teleport

**Parameters**

- `loadingGui` (`Instance`) — The _customLoadingScreen_ the [`LocalPlayer`](Players.md) arrived into the place with.
- `dataTable` (`Variant`) — The _teleportData_ the [`LocalPlayer`](Players.md) arrived into the place with.

### TeleportService.TeleportInitFailed

Fires when a teleport fails to start, leaving the player in their current
server.

This event fires on both the client and the server when a request to
teleport from a function such as [`Class.TeleportService:TeleportAsync()`](TeleportService.md)
fails and the player does not leave the current server. It provides a
reason for the failure, as well as all of the information necessary to
retry the teleport. If a group teleport fails, the event will fire once
per player.

###### TeleportOptions

The [`Class.TeleportOptions`](TeleportOptions.md) object provided by this event is not identical
to the one passed to the original [`Class.TeleportService:TeleportAsync()`](TeleportService.md)
call. It is a new object populated with the necessary parameters to retry
the teleport and send the player to the exact same destination. This is
especially important for facilitating group teleports when they fail. If
[`Class.TeleportOptions.ForcePublicServer`](TeleportOptions.md) was set for a single-player
teleport, it remains set in the retry options. For a group teleport, once
a server has been chosen, the retry options use
[`Class.TeleportOptions.ServerInstanceId`](TeleportOptions.md) to send the player to that same
server instead. In this case, [`Class.TeleportOptions.ForcePublicServer`](TeleportOptions.md) is
not set, because the two options cannot be used together.

<table>
    <thead>
        <tr>
            <th>Original Teleport Type</th>
            <th>Teleport Data</th>
            <th>ReservedServerId</th>
            <th>VipServerId</th>
            <th>ReservedServerAccessCode</th>
            <th>ServerInstanceId</th>
            <th>ShouldReserveServer</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Individual player to place</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>None</td>
            <td>None</td>
            <td>false</td>
        </tr>
        <tr>
            <td>Player(s) to reserved server (ReservedServerId)</td>
            <td>Original value</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>None</td>
            <td>false</td>
        </tr>
        <tr>
            <td>Player(s) to VIP server (VipServerId)</td>
            <td>Original value</td>
            <td>None</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>false</td>
        </tr>
        <tr>
            <td>Player(s) to reserved server (legacy access code)</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>Original value, or the code generated if ShouldReserveServer was originally true</td>
            <td>None</td>
            <td>false</td>
        </tr>
        <tr>
            <td>Player(s) to specific server</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>None</td>
            <td>Original value</td>
            <td>false</td>
        </tr>
        <tr>
            <td>Players to place</td>
            <td>Original value</td>
            <td>None</td>
            <td>None</td>
            <td>None</td>
            <td>Same destination ID as the other players in the original teleport</td>
            <td>false</td>
        </tr>
    </tbody>
</table>

When the engine routes a plain teleport to a VIP server, VIP-specific join
failures such as a full or flooded server fall back to a public join and
this event does not fire. Only teleports with an explicit
[`Class.TeleportOptions.VipServerId`](TeleportOptions.md) surface a VIP join failure through
this event.

For more information on how to teleport players between servers, see
[Teleport between places](../../../projects/teleport.md).

- **security:** None
- **capabilities:** Teleport

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance that failed to teleport.
- `teleportResult` (`TeleportResult`) — The reason for the teleport failure.
- `errorMessage` (`string`) — The message provided to the player explaining the teleport failure.
- `placeId` (`int64`) — The original target place ID of the teleport.
- `teleportOptions` (`Instance`) — A [`Class.TeleportOptions`](TeleportOptions.md) object that can be passed back to [`Class.TeleportService:TeleportAsync()`](TeleportService.md) to retry the failed teleport.
