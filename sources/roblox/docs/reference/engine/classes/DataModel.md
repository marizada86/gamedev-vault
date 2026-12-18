---
title: "DataModel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataModel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataModel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataModel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f59b75a78fd4abcd3fbc04dbf7b757d763da935b8107512d15adde479657cfb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataModel

The root of Roblox's parent-child hierarchy. Its direct children are services,
such as [`Class.Workspace`](Workspace.md) and [`Class.Lighting`](Lighting.md), that act as the fundamental
components of a Roblox game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ServiceProvider
- **Tags:** NotCreatable
- **Code samples:** DataModel1

## Description

The [Data Model](../../../projects/data-model.md) (commonly known as `game`
after the global variable used to access it) is the root of Roblox's
parent-child hierarchy. Its direct children are services, such as
[`Class.Workspace`](Workspace.md) and [`Class.Lighting`](Lighting.md), that act as the fundamental components
of a Roblox game.

## Properties

### DataModel.CreatorId

Describes the ID of the user or group that owns the place.

This property describes the ID of the user or group that owns the place.
If the [`Class.DataModel.CreatorType`](DataModel.md) property is `User` then `CreatorId`
will be the [`Class.Player.UserId`](Player.md) of the place's owner. If the
[`Class.DataModel.CreatorType`](DataModel.md) is `Group` then `CreatorId` will be the ID
of the group that owns the place.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** detect-when-the-place-owner-joins-the-game
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.CreatorType

Describes the [`Enum.CreatorType`](../enums/CreatorType.md) of the place, whether the place is owned
by a user or a group.

This property describes the [`Enum.CreatorType`](../enums/CreatorType.md) of the place, whether the
place is owned by a user or a group. If `User`, then the
[`Class.DataModel.CreatorId`](DataModel.md) property will describe the
[`UserId`](Player.md) of the account that owns the game. If
`Group`, then it will describe the group ID.

- **Type:** `CreatorType`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** detect-when-the-place-owner-joins-the-game
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.GameId

Describes the ID of the experience that the place running on the server
belongs to.

This property describes the ID of the experience that the place running on
the server belongs to.

###### See Also

- [`Class.DataModel.PlaceId`](DataModel.md), which describes the ID of the place running
  on the server
- [`Class.DataModel.JobId`](DataModel.md), which is a unique identifier for the server
  game instance running
- [`Class.TeleportService`](TeleportService.md), which is a service that can be used to
  transport [`Players`](Player.md) between games

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.GearGenreSetting

Not functional. Historically described the gear permissions of the place
as set on the Roblox website.

This property, along with [`Class.DataModel.Genre`](DataModel.md), no longer functions
correctly and attempting to read it may throw an error.

- **Type:** `GearGenreSetting`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated and is no longer functional. It should not be
used.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.Genre

Not functional. Historically described the [`Enum.Genre`](../enums/Genre.md) of the place as
set on the Roblox website.

This property is broken and should not be used.

This property historically described the [`Enum.Genre`](../enums/Genre.md) of the place as set
on the Roblox website.

This property, along with [`Class.DataModel.GearGenreSetting`](DataModel.md), no longer
functions correctly due to genres existing on the Roblox website that are
not reflected in the [`Enum.Genre`](../enums/Genre.md) enum. As a result, attempting to read
this property may throw an error.

- **Type:** `Genre`
- **Tags:** ReadOnly, NotReplicated
- **Deprecated:** This property is deprecated and is no longer functional. It should not be
used.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.JobId

A unique identifier for the running game server instance.

This property is a unique identifier for the running game server instance.
It is a universally unique identifier (UUID), meaning that no two servers,
past or present, will ever have the same ID.

Defaults to an empty string in Studio.

###### See Also

- [`Class.TeleportService:GetPlayerPlaceInstanceAsync()`](TeleportService.md) which can be used
  to retrieve the [`Class.DataModel.JobId`](DataModel.md) of a user's current server.
- [`Class.TeleportService:TeleportToPlaceInstance()`](TeleportService.md) which can be used to
  teleport a [`Class.Player`](Player.md) to a specific server.
- [`Class.DataModel.PrivateServerId`](DataModel.md) describes the ID of the private server
  the game server instance belongs to.
- [`Class.HttpService:GenerateGUID()`](HttpService.md), a function that can be used to
  generate your own UUIDs.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** JobInfo
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.lighting

Refers to the game's [`Class.Lighting`](Lighting.md) service.

This property was once used to get the game's [`Class.Lighting`](Lighting.md) service.

- **Type:** `Instance`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by
[`game:GetService("Lighting")`](ServiceProvider.md), which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.MatchmakingType

Represents how players in the server are handled by matchmaking.

This property represents how players in the server are handled by
matchmaking. Players with different
[`MatchmakingTypes`](DataModel.md) cannot be in or
teleport to the same server.

Note that this property is only valid on the server [`Class.DataModel`](DataModel.md) and
it will be the [`Enum.MatchmakingType.Default`](../enums/MatchmakingType.md) value for all clients, so
only reference this property inside of a server‑side [`Class.Script`](Script.md).

- **Type:** `MatchmakingType`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### DataModel.PlaceId

Describes the ID of the place running on the server.

This property describes the ID of the place running on the server.

If the place has not been published to Roblox, this ID will correspond
with the template being used.

###### See Also

- [`Class.DataModel.GameId`](DataModel.md), which describes the ID of the experience that
  the current place belongs to
- [`Class.DataModel.JobId`](DataModel.md), which is a unique identifier for the server
  game instance running
- [`Class.TeleportService`](TeleportService.md), which is a service that can be used to
  transport [`Players`](Player.md) between places

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.PlaceVersion

Describes the version of the place the server is running on.

This property describes the version of the place the server is running on.

This version number corresponds with the version number shown under the
**Version History** section of the place's settings. It is not the current
version of the Roblox client. This property is 0 for all unpublished
experiences.

When a server instance is created for a place, it uses the place's current
version. If the place is later updated while this server is running, the
server will remain at its current version.

This property can be used to display a [`Class.ScreenGui`](ScreenGui.md) showing the
current version of the game to [`Players`](Player.md) to assist with
debugging.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** server-version-number-gui
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.PrivateServerId

Describes the private server ID of the server, if the server is a VIP
server or a reserved server. VIP servers and reserved servers are the two
types of private servers.

This property describes the private server ID of the server, if the server
is a private server.

If the server is not a private server, then this property will be an empty
string.

###### Private servers

Private servers refer to the following:

- [VIP servers](../../../production/monetization/private-servers.md),
  private servers that users can purchase from the games page.
- Reserved servers, private servers created by the developer using
  [`Class.TeleportService:TeleportAsync()`](TeleportService.md) with
  [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md).

###### PrivateServerId vs JobId

The PrivateServerId of a server is different from the
[`Class.DataModel.JobId`](DataModel.md). The [`JobId`](DataModel.md) is the unique
identifier of the current server instance.

Private servers (private or reserved servers) can have multiple server
instances associated with them over time. This is because, although only
one server instance can be running at once for a private server, new
server instances can open and close as players join and leave the game.
For example, no server instance is running when nobody is playing in the
server. The PrivateServerId will be consistent across all of these server
instances, and the [`Class.DataModel.JobId`](DataModel.md) will be unique for each one.

See also:

- [`Class.DataModel.PrivateServerOwnerId`](DataModel.md), a property describing the owner
  of a private server
- [`Class.TeleportService:TeleportAsync()`](TeleportService.md), a function which can create a
  reserved server when used with [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md)

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** detecting-private-servers
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### DataModel.PrivateServerOwnerId

Describes the [`UserId`](Player.md) of the [`Class.Player`](Player.md) that owns
the private server if the server is VIP.

This property describes the [`UserId`](Player.md) of the
[`Class.Player`](Player.md) that owns the
[VIP server](../../../production/monetization/private-servers.md) if the
server is a VIP server.

If the server is a standard or reserved server then this property will be
set to `0`.

This property could be used to identify if a [`Class.Player`](Player.md) is the owner
of the private server, for example:

```lua
local Players = game:GetService("Players")

-- is this a private server?
if game.PrivateServerId ~= "" and game.PrivateServerOwnerId ~= 0 then

    -- listen for new players being added
    Players.PlayerAdded:Connect(function(player)

        -- check if the player is the server owner
        if player.UserId == game.PrivateServerOwnerId then
            print("The private server owner has joined the game")
        end
    end)
end
```

See also:

- [`Class.DataModel.PrivateServerId`](DataModel.md), a property describing the unique ID
  of VIP and reserved servers

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** detecting-private-servers
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### DataModel.RunService

A reference to the [`Class.RunService`](RunService.md) service.

A reference to the [`Class.RunService`](RunService.md) service. Always points to
[`Class.RunService`](RunService.md) and is never `nil`. You can also retrieve it with
[`GetService()`](ServiceProvider.md), for example
`game:GetService("RunService")`.

- **Type:** `RunService`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.ServerRegion

The region code of the datacenter hosting the current game server.

This read-only property is a three-letter IATA airport code (such as
`IAD`, `LAX`, `LHR`, `NRT`, or `SYD`) identifying the datacenter region
hosting the current game server.

Defaults to an empty string in Studio and client contexts, or when the
server's region is unknown.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** JobInfo
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.VIPServerId

A string that could identify the current server as a private server.

This property was string that could identify the current server as a
private server.

- **Type:** `string`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property has been deprecated. Use [`Class.DataModel.PrivateServerId`](DataModel.md)
instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### DataModel.VIPServerOwnerId

The [`UserId`](Player.md) of the account who owns the private
server.

This property indicates the [`UserId`](Player.md) of the account
who owns the private server.

- **Type:** `int64`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property has been deprecated. Use
[`Class.DataModel.PrivateServerOwnerId`](DataModel.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### DataModel.Workspace

A reference to the [`Class.Workspace`](Workspace.md) service.

This property is a reference to the [`Class.Workspace`](Workspace.md) service. It always
points to [`Class.Workspace`](Workspace.md) and will never be `nil`.

- **Type:** `Workspace`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DataModel.workspace

- **Type:** `Workspace`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.DataModel.Workspace`](DataModel.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### DataModel:BindToClose

Binds a function to be called before the server shuts down.

Binds a function to be called before the server shuts down. If the bound
function accepts a parameter, it passes [`Enum.CloseReason`](../enums/CloseReason.md) specifying the
reason for the server shutdown.

You can bind multiple functions by calling
[`BindToClose()`](DataModel.md) repeatedly. Bound functions
are called in parallel and run at the same time.

The experience server waits 30 seconds for all bound functions to stop
running before it shuts down. After 30 seconds, the server shuts down even
if functions are still running. Teleports are disabled during moderation
shutdowns.

To verify that the current session is not in Roblox Studio, use
[`Class.RunService:IsStudio()`](RunService.md). This prevents bound functions from
completing their run in offline testing sessions.

When you use [`Class.DataStoreService`](DataStoreService.md), you should also use `BindToClose`
to bind a function saving all unsaved data to
[`DataStores`](GlobalDataStore.md). This prevents data loss if the server
shuts down unexpectedly.

See also:

- [`Enum.CloseReason`](../enums/CloseReason.md) for reasons for the experience server shutdown.
- [`Class.PluginGui:BindToClose()`](PluginGui.md), which binds a function to a
  [`Class.PluginGui`](PluginGui.md) close button.

- **Code samples:** saving-player-data-before-shutting-down, DataModel-BindToClose1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `function` (`(Enum.CloseReason) -> ()`) — A function called before the experience server shuts down. If the bound function accepts a parameter, it passes [`Enum.CloseReason`](../enums/CloseReason.md) specifying the reason for the server shutdown.

**Returns**

- `()`

### DataModel:GetJobsInfo

Returns a table containing basic information about the jobs performed by
the task scheduler.

Returns a table containing basic information about the jobs performed by
the task scheduler.

In computing, a task scheduler is a system responsible for executing key
tasks at the appropriate intervals.

You can also find live task scheduler statistics in the Task Scheduler
window in Roblox Studio.

The first entry in the table returned is a reference dictionary containing
the statistics (or headings) available. It is in the following format:

```lua
{
    ["name"] = "name",
    ["averageDutyCycle"] = "averageDutyCycle",
    ["averageStepsPerSecond"] = "averageStepsPerSecond",
    ["averageStepTime"] = "averageStepTime",
    ["averageError"] = "averageError",
    ["isRunning"] = "isRunning",
}
```

The subsequent entries in the table returned are dictionaries containing
the above statistics for jobs performed by the task scheduler. For
example:

```lua
{
    ["name"] = "Heartbeat",
    ["averageDutyCycle"] = 0,
    ["averageStepsPerSecond"] = 0,
    ["averageStepTime"] = 0,
    ["averageError"] = 0,
    ["isRunning"] = false,
}
```

See also:

- [`Class.TaskScheduler`](TaskScheduler.md)

- **Code samples:** DataModel-GetJobsInfo1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Array` — A table containing information about the jobs performed by the task scheduler, see above for the format.

### DataModel:GetMessage

**_[OBSOLETE]:_** This function will always return a blank string.

This function will always return a blank string. It was originally used to
set the message displayed on screen while the game was loading.

This system was phased out a very long time ago, and recently the APIs for
setting this message were removed.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated since the system was phased out a very long time
ago, and recently the APIs for setting this message were removed.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `string`

### DataModel:GetObjects

Returns an array of [`Instances`](Instance.md) associated with the given
content URL.

This method returns an array of [`Instances`](Instance.md) associated with
the given content URL. It can be used to insert content from the Roblox
library. It's not possible to insert [`Sounds`](Sound.md) using this
method as they do not have an [`Class.Instance`](Instance.md) associated with them and
have only a content URL.

Unlike [`Class.InsertService:LoadAsset()`](InsertService.md), `DataModel:GetObjects()` does
not require an asset to be "trusted," meaning that an asset doesn't need
to be owned by the logged in user, or created by Roblox, to be inserted.
However, if the asset is not owned by the logged in user it must be freely
available.

Due to this function's security context it can only be used by plugins or
the command bar. For an alternative that can be used in
[`Scripts`](Script.md) and [`LocalScripts`](LocalScript.md), see
[`Class.InsertService:LoadAsset()`](InsertService.md).

- **Deprecated:** This item is deprecated. Do not use it for new work.
- **Code samples:** view-a-plugin-s-source-code, batch-convert-decal-web-urls-to-image-content-ids
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `url` (`ContentId`) — The given content URL.

**Returns**

- `Instances` — An array of [`Instances`](Instance.md) associated with the content URL.

### DataModel:GetRemoteBuildMode

This method is no longer useful and will always return false.

This method is no longer useful and will always return false. Use
[`Class.RunService:IsServer()`](RunService.md) to see if your code is running on the
server.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated. Use [`Class.RunService:IsServer()`](RunService.md) to see if your
code is running on the server.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `boolean`

### DataModel:IsGearTypeAllowed

Returns whether gear of the given [`Enum.GearType`](../enums/GearType.md) is permitted to be added
to [`Players'`](Player.md) [`StarterGears`](StarterGear.md).

Currently this function only returns the correct value on the client

This function returns whether gear of the given [`Enum.GearType`](../enums/GearType.md) is
permitted to be added to [`Players'`](Player.md)
[`StarterGears`](StarterGear.md). For example:

```lua
local meleeWeaponsAllowed = game:IsGearTypeAllowed(Enum.GearType.MeleeWeapons)
```

Whether gear of a specific [`Enum.GearType`](../enums/GearType.md) is permitted in the game is
determined in a place's settings page under 'Permissions'. Note, all of a
gear's associated [`GearTypes`](../enums/GearType.md) must be enabled for it to be
permitted in a place.

- **Tags:** Deprecated
- **Deprecated:** This property is deprecated and is no longer functional. It should not be
used.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `gearType` (`GearType`) — The given [`Enum.GearType`](../enums/GearType.md).

**Returns**

- `boolean` — Whether gear of the given [`Enum.GearType`](../enums/GearType.md) is permitted in the game.

### DataModel:IsLoaded

Returns true if the client has finished loading the game for the first
time.

When all initial [`Instances`](Instance.md) in the game have finished
replicating to the client, this function returns true.

Unless they are parented to [`Class.ReplicatedFirst`](ReplicatedFirst.md),
[`LocalScripts`](LocalScript.md) do not run until the game has loaded. The
following snippet, run from a [`Class.LocalScript`](LocalScript.md) in
[`Class.ReplicatedFirst`](ReplicatedFirst.md) yields until the game has loaded:

```lua
if not game:IsLoaded() then
    game.Loaded:Wait()
end
```

See also:

- [Replication order](../../../scripting/attributes.md#replication-order)
  for a more detailed summary of the loading process.
- [`Class.DataModel.Loaded`](DataModel.md), an event that fires when the game has loaded
- [`Class.Instance:WaitForChild()`](Instance.md), a function which can be used to wait
  for an individual [`Class.Instance`](Instance.md) to replicate without having to wait
  for the whole game to finish loading.

- **Code samples:** Custom-Loading-Screen
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `boolean` — Whether the client has finished loading the game for the first time.

### DataModel:SavePlace

Saves the current place.

This function was used by an ancient data persistence method to save the
current place.

Note:

- In order for this method to work the save place API has to be enabled
  for the current place.

- **Tags:** Yields, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `saveFilter` (`SaveFilter`, default `SaveAll`)

**Returns**

- `boolean`

### DataModel:SetPlaceId

Sets the [`Class.DataModel.PlaceId`](DataModel.md) of the current game instance.

This function sets the [`Class.DataModel.PlaceId`](DataModel.md) of the game instance to
the given `placeId`.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `placeId` (`int64`) — The ID to set the [`Class.DataModel.PlaceId`](DataModel.md) to.

**Returns**

- `()`

### DataModel:SetUniverseId

Sets the [`Class.DataModel.GameId`](DataModel.md) of the current game instance to the
given `universeId`.

This function sets the [`Class.DataModel.GameId`](DataModel.md) of the current game
instance to the given `universeId`. This is useful when testing local
.rbxl files that have not been published to Roblox.

To access the [`Class.DataStoreService`](DataStoreService.md) in an unpublished place, both
[`Class.DataModel:SetUniverseId()`](DataModel.md) and [`Class.DataModel:SetPlaceId()`](DataModel.md) must
be set.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `universeId` (`int64`) — The ID to set the [`Class.DataModel.GameId`](DataModel.md) to.

**Returns**

- `()`

## Events

### DataModel.AllowedGearTypeChanged

Fires when SetGearSettings is called with a different value for
`allowedGenres`.

This event fires when SetGearSettings is called with a different value for
`allowedGenres`.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated . Do not use it for new work.
- **security:** None

### DataModel.GraphicsQualityChangeRequest

Fires when the user prompts and increase or decrease in graphics quality
using the hotkeys.

Fires when the user prompts an increase or decrease in graphics quality
using the hotkeys.

This event fires under the following conditions:

- If the user presses <kbd>F10</kbd>, this event fires with a
  `betterQuality` argument of `true`.
- If the user presses <kbd>Shift</kbd><kbd>F10</kbd>, this event fires
  with a `betterQuality` argument of `false`.

This event does not provide the current graphics quality level or cover
all updates to the graphics quality. For example, changes made in the core
GUI escape menu are not registered.

You can retrieve a user's [`Enum.SavedQualitySetting`](../enums/SavedQualitySetting.md) using
[`Class.UserGameSettings`](UserGameSettings.md) with the following snippet:

```lua
UserSettings():GetService("UserGameSettings").SavedQualityLevel
```

If the user's graphics settings are set to automatic then the
[`Enum.SavedQualitySetting`](../enums/SavedQualitySetting.md) will be
[`Automatic`](../enums/SavedQualitySetting.md). There is currently no way
for developers to reliably get the current graphics quality level of a
user's machine.

- **Code samples:** DataModel-GraphicsQualityChangeRequest1
- **security:** None

**Parameters**

- `betterQuality` (`boolean`) — Whether the user has prompted an increase (_true_) or a decrease (_false_) in graphics quality.

### DataModel.ItemChanged

Fires when a property of any object in the [`Class.DataModel`](DataModel.md) is changed.

This event fires when a property of any object in the [`Class.DataModel`](DataModel.md) is
changed.

- **Tags:** Deprecated
- **Deprecated:** This function has been superseded by [`Class.Object.Changed`](Object.md), which should
be used in new work instead.
- **Code samples:** DataModel-ItemChanged1
- **security:** None

**Parameters**

- `object` (`Instance`)
- `descriptor` (`string`)

### DataModel.Loaded

Fires on the client when the game finishes loading for the first time.

This event fires on the client when all initial [`Instances`](Instance.md)
in the game have finished replicating to the client.

Unless they are parented to [`Class.ReplicatedFirst`](ReplicatedFirst.md),
[`LocalScripts`](LocalScript.md) do not run until the game has loaded. The
following snippet, run from a [`Class.LocalScript`](LocalScript.md) in
[`Class.ReplicatedFirst`](ReplicatedFirst.md) yields until the game has loaded:

```lua
if not game:IsLoaded() then
    game.Loaded:Wait()
end
```

See also:

- [Replication order](../../../scripting/attributes.md#replication-order)
  for a more detailed summary of the loading process.
- [`Class.DataModel.Loaded`](DataModel.md), an event that fires when the game has loaded
- [`Class.Instance:WaitForChild()`](Instance.md), a function which can be used to wait
  for an individual [`Class.Instance`](Instance.md) to replicate without having to wait
  for the whole game to finish loading.

- **security:** None

### DataModel.ServerLowMemoryWarning

Fires on the server when Roblox detects that the server is under memory
pressure.

Fires on the server when Roblox detects that the server is under memory
pressure. Use this event as a best-effort opportunity to reduce
nonessential memory use.

This event can fire more than once while the server remains under memory
pressure. Make handlers idempotent and avoid memory-intensive work. The
event does not guarantee that the server will shut down or that it can
avoid shutting down.

- **Code samples:** DataModel-ServerLowMemoryWarning1
- **security:** None

### DataModel.ServerRestartScheduled

Fires on the server when the server has been scheduled to restart.
Provides the scheduled restart time, source, and custom attributes.

Fires when the server has been scheduled to restart, for example when you
restart servers from the Creator Hub or
[Open Cloud](https://create.roblox.com/docs/cloud/reference/features/universes#Restarts_LaunchRestart)
to [release an experience update](../../../projects/update-games.md), or
when Roblox needs to restart servers for infrastructure maintenance.

You can use this event to inform players on the server of the impending
restart. You could then let them save their progress or teleport them to
updated servers at the most convenient time for your game.

- **Code samples:** DataModel-ServerRestartScheduled1
- **security:** None
- **capabilities:** ServerCommunication

**Parameters**

- `restartTime` (`DateTime`) — A [`Datatype.DateTime`](../datatypes/DateTime.md) indicating when the server is scheduled to shut down. The actual restart may happen slightly after this projected time, but not before.
- `source` (`CloseReason`) — An [`Enum.CloseReason`](../enums/CloseReason.md) describing what triggered the restart. The value will be [`Enum.CloseReason.DeveloperUpdate`](../enums/CloseReason.md) for experience updates, and [`Enum.CloseReason.RobloxMaintenance`](../enums/CloseReason.md) for server maintenance updates.
- `attributes` (`Dictionary`) — A dictionary of developer-supplied metadata associated with the restart. If no attributes are provided, then this will be an empty table.

## Callbacks

### DataModel.OnClose

Invoked before the game is shut down. When this callback returns, or the
timeout period is hit, the game finishes shutting down.

Invoked before the game is shut down. When this callback returns, or the
timeout period is hit, the game finishes shutting down.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated. It is recommended to use
[`Class.DataModel:BindToClose()`](DataModel.md) instead.
- **Code samples:** DataModel-OnClose1
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Tuple`
