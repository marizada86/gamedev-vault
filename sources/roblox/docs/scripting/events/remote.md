---
title: Remote events and callbacks
description: Remote network events and callbacks allow for back-and-forth communication across the client-server boundary.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/scripting/events/remote.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/scripting/events/remote.md
vault_page_url: https://create.roblox.com/docs/en-us/scripting/events/remote
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a6cc9a6c17bacedbba91fac0ce811186651f49b9e9a1b6b21bfae97d5d01caea
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Remote events and callbacks

Roblox games are multiplayer by default, so all games inherently communicate between the server and the players' connected clients. In the simplest case, as players move their characters, certain [`Class.Humanoid`](../../reference/engine/classes/Humanoid.md) properties, such as states, are communicated to the server, which passes this information to other connected clients.

Remote events and callbacks let you communicate **across** the client-server boundary:

- [`RemoteEvents`](../../reference/engine/classes/RemoteEvent.md) enable one-way communication (sending a request and **not** yielding for a response).
- [`UnreliableRemoteEvents`](../../reference/engine/classes/UnreliableRemoteEvent.md) enable one-way communication for data that changes continuously or isn't critical to the game's state. These events trade ordering and reliability for improved network performance.
- [`RemoteFunctions`](../../reference/engine/classes/RemoteFunction.md) enable two-way communication (sending a request and yielding until a response is received from the recipient).

Unlike [bindable events](bindable.md), which have more limited utility, the use cases for remote events and functions are too numerous to list:

- **Gameplay** - Basic gameplay, such as a player reaching the end of a level, can require a remote event. A client script notifies the server, and server scripts reset the player's position.
- **Server verification** - If a player tries to drink a potion, do they actually _have_ that potion? To ensure fairness, the server has to be the source of truth for a game. A client script can use a remote event to notify the server that the player is drinking a potion, and then server scripts can decide whether the player actually has that potion and whether to confer any benefits.
- **User interface updates** - As the game's state changes, server scripts can use remote events to notify clients of changes to scores, objectives, etc.
- **In-game Marketplace purchases** - For an example implementation that uses remote functions, see [Prompt subscription purchases](../../production/monetization/subscriptions.md#prompt-subscription-purchases).

## Quick reference

The following tables serve as a quick reference for how to use [`RemoteEvents`](../../reference/engine/classes/RemoteEvent.md) and [`RemoteFunctions`](../../reference/engine/classes/RemoteFunction.md) to communicate between the client and server.

<Tabs>
<TabItem label="Remote events">
<table>
<thead>
  <tr><td colspan="2">[Client &rarr; Server](#client-server)</td></tr>
</thead>
<tbody>
  <tr>
    <td width="12%">Client</td>
    <td>`RemoteEvent:FireServer(args)`</td>
  </tr>
  <tr>
    <td>Server</td>
    <td>`RemoteEvent.OnServerEvent:Connect(function(player, args))`</td>
  </tr>
</tbody>
<thead>
  <tr><td colspan="2">[Server &rarr; Client](#server-client)</td></tr>
</thead>
<tbody>
  <tr>
    <td width="12%">Server</td>
    <td>`RemoteEvent:FireClient(player, args)`</td>
  </tr>
  <tr>
    <td>Client</td>
    <td>`RemoteEvent.OnClientEvent:Connect(function(args))`</td>
  </tr>
</tbody>
<thead>
  <tr><td colspan="2">[Server &rarr; All Clients](#server-all-clients)</td></tr>
</thead>
<tbody>
  <tr>
    <td width="12%">Server</td>
    <td>`RemoteEvent:FireAllClients(args)`</td>
  </tr>
  <tr>
    <td>Client</td>
    <td>`RemoteEvent.OnClientEvent:Connect(function(args))`</td>
  </tr>
</tbody>
</table>
</TabItem>
<TabItem label="Remote functions">
<table>
<thead>
  <tr><td colspan="2">[Client &rarr; Server &rarr; Client](#client-server-client)</td></tr>
</thead>
<tbody>
  <tr>
    <td width="12%">Client</td>
    <td>`serverResponse = RemoteFunction:InvokeServer(args)`</td>
  </tr>
  <tr>
    <td>Server</td>
    <td>`RemoteFunction.OnServerInvoke = function(player, args)`</td>
  </tr>
</tbody>
<thead>
  <tr><td colspan="2">[Server &rarr; Client &rarr; Server](#server-client-server)</td></tr>
</thead>
<tbody>
  <tr>
    <td colspan="2">See [risks](#server-client-server).</td>
  </tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Remote events

A [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) object facilitates asynchronous, one-way communication across the client-server boundary without yielding for a response.

To create a new [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) via the [Explorer](../../studio/explorer.md) window in Studio:

1. Hover over the container into which you want to insert the [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md). In order to ensure both server and client access, it must be in a place where both sides can see it, such as [`Class.ReplicatedStorage`](../../reference/engine/classes/ReplicatedStorage.md), although in some cases it's appropriate to store it in [`Class.Workspace`](../../reference/engine/classes/Workspace.md) or inside a [`Class.Tool`](../../reference/engine/classes/Tool.md).
1. Click the **&CirclePlus;** button that appears to the right of the container's name and insert a **RemoteEvent** instance.
1. Rename the instance to describe its purpose.

Once you've created a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md), it can facilitate one-way communication from [client to server](#client-server), from [server to client](#server-client), or from the [server to all clients](#server-all-clients).

<GridContainer numColumns="3">
  <figure>
	  <center>
    *[image not included]*
    <figcaption>Client &rarr; Server</figcaption>
		</center>
  </figure>
  <figure>
    <center>
    *[image not included]*
    <figcaption>Server &rarr; Client</figcaption>
		</center>
  </figure>
	<figure>
    <center>
    *[image not included]*
    <figcaption>Server &rarr; All Clients</figcaption>
		</center>
  </figure>
</GridContainer>

<Alert severity="info">
Clients cannot communicate directly with other clients, although you can effectively dispatch an event from one client to another by using the [`Class.RemoteEvent:FireServer()`](../../reference/engine/classes/RemoteEvent.md) method, then calling [`FireClient()`](../../reference/engine/classes/RemoteEvent.md) or [`FireAllClients()`](../../reference/engine/classes/RemoteEvent.md) in the event handler for [`OnServerEvent`](../../reference/engine/classes/RemoteEvent.md).
</Alert>

### Client&nbsp;→ server

You can use a [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) to trigger an event on the [server](../../projects/client-server.md) by calling the [`FireServer()`](../../reference/engine/classes/RemoteEvent.md) method on a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md). If you pass arguments to [`FireServer()`](../../reference/engine/classes/RemoteEvent.md), they pass to the event handler on the server with certain [limitations](#argument-limitations). Note that the first parameter of the event handler on the server is always the [`Class.Player`](../../reference/engine/classes/Player.md) object of the client that calls it, and additional parameters follow.

<table size="small">
  <tr>
    <td width="12%">Client</td>
    <td>`RemoteEvent:FireServer(args)`</td>
  </tr>
  <tr>
    <td>Server</td>
    <td>`RemoteEvent.OnServerEvent:Connect(function(player, args))`</td>
  </tr>
</table>

<Alert severity="warning">
The server can't trust anything a client sends through [`FireServer()`](../../reference/engine/classes/RemoteEvent.md) or [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md), because exploiters can call them with any arguments. The server scripts in the following sample and in [client&nbsp;→ server&nbsp;→ client](#client-server-client) only check argument types. Real code should also check values, such as ranges, distances, permissions, and [NaN or infinite numbers](../security/client-server-boundary.md#the-danger-of-nan). See [Validating remote inputs](../security/client-server-boundary.md#validating-remote-inputs).
</Alert>

The following [`Class.Script`](../../reference/engine/classes/Script.md) connects an event handler to [`OnServerEvent`](../../reference/engine/classes/RemoteEvent.md) that creates a new [`Class.Part`](../../reference/engine/classes/Part.md) on the server. The accompanying [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) then calls [`FireServer()`](../../reference/engine/classes/RemoteEvent.md) on the [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) instance with the desired [`Color`](../../reference/engine/classes/BasePart.md) and [`Position`](../../reference/engine/classes/BasePart.md) for the part.

```lua title="Event Connection - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onCreatePart(player, partColor, partPosition)
	-- Clients can send any values, so check the types before using them
	if typeof(partColor) ~= "Color3" or typeof(partPosition) ~= "Vector3" then
		return
	end
	print(player.Name .. " fired the RemoteEvent")
	local newPart = Instance.new("Part")
	newPart.Color = partColor
	newPart.Position = partPosition
	newPart.Parent = Workspace
end

-- Connect function to event
remoteEvent.OnServerEvent:Connect(onCreatePart)
```

```lua title="Event Firing - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Fire the remote event and pass additional arguments
remoteEvent:FireServer(Color3.fromRGB(255, 0, 0), Vector3.new(0, 25, -20))
```

### Server&nbsp;→ client

You can use a [`Class.Script`](../../reference/engine/classes/Script.md) to trigger an event on a [client](../../projects/client-server.md) by calling the [`FireClient()`](../../reference/engine/classes/RemoteEvent.md) method on a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md). The first argument for [`FireClient()`](../../reference/engine/classes/RemoteEvent.md) is the [`Class.Player`](../../reference/engine/classes/Player.md) object of the client that you want to respond to the event, and additional arguments pass to the client with certain [limitations](#argument-limitations). Note that the event handler doesn't need to include the [`Class.Player`](../../reference/engine/classes/Player.md) object as its first argument because you can determine the player on the client with [`Class.Players.LocalPlayer`](../../reference/engine/classes/Players.md).

<table size="small">
  <tr>
    <td width="12%">Server</td>
    <td>`RemoteEvent:FireClient(player, args)`</td>
  </tr>
  <tr>
    <td>Client</td>
    <td>`RemoteEvent.OnClientEvent:Connect(function(args))`</td>
  </tr>
</table>

The following [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) connects an event handler to the [`OnClientEvent`](../../reference/engine/classes/RemoteEvent.md) event. The accompanying [`Class.Script`](../../reference/engine/classes/Script.md) then listens for incoming players to the server and calls [`FireClient()`](../../reference/engine/classes/RemoteEvent.md) for each with arbitrary data.

```lua title="Event Connection - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local player = Players.LocalPlayer

local function onNotifyPlayer(maxPlayers, respawnTime)
   print("[Client] Event received by player", player.Name)
   print(maxPlayers, respawnTime)
end

-- Connect function to event
remoteEvent.OnClientEvent:Connect(onNotifyPlayer)
```

```lua title="Event Firing - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Listen for incoming players and dispatch remote event to each
local function onPlayerAdded(player)
   print("[Server] Firing event to player", player.Name)
   remoteEvent:FireClient(player, Players.MaxPlayers, Players.RespawnTime)
end
Players.PlayerAdded:Connect(onPlayerAdded)
```

### Server&nbsp;→ all clients

You can use a [`Class.Script`](../../reference/engine/classes/Script.md) to trigger an event on all clients by calling the [`FireAllClients()`](../../reference/engine/classes/RemoteEvent.md) method on a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md). Unlike [`FireClient()`](../../reference/engine/classes/RemoteEvent.md), the [`FireAllClients()`](../../reference/engine/classes/RemoteEvent.md) method doesn't require a [`Class.Player`](../../reference/engine/classes/Player.md) object because it fires the [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) to all clients.

<table size="small">
  <tr>
    <td width="12%">Server</td>
    <td>`RemoteEvent:FireAllClients(args)`</td>
  </tr>
  <tr>
    <td>Client</td>
    <td>`RemoteEvent.OnClientEvent:Connect(function(args))`</td>
  </tr>
</table>

The following [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) connects an event handler to the [`OnClientEvent`](../../reference/engine/classes/RemoteEvent.md) event which outputs a remaining countdown time. The accompanying [`Class.Script`](../../reference/engine/classes/Script.md) then calls [`FireAllClients()`](../../reference/engine/classes/RemoteEvent.md) in a loop every second to fire the [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) for all clients.

```lua title="Event Connection - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onTimerUpdate(seconds)
	print(seconds)
end

-- Connect function to event
remoteEvent.OnClientEvent:Connect(onTimerUpdate)
```

```lua title="Event Firing - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Get reference to remote event instance
local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local countdown = 5

-- Fire the RemoteEvent every second until time expires
for timeRemaining = -1, countdown do
	remoteEvent:FireAllClients(countdown - timeRemaining)
	task.wait(1)
end
```

## Remote callbacks

A [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) object facilitates synchronous, two-way communication across the client-server boundary. The sender of a remote function will yield until it receives a response from the recipient.

To create a new [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) via the [Explorer](../../studio/explorer.md) window in Studio:

1. Hover over the container into which you want to insert the [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md). In order to ensure both server and client access, it must be in a place where both sides can see it, such as [`Class.ReplicatedStorage`](../../reference/engine/classes/ReplicatedStorage.md), although in some cases it's appropriate to store it in [`Class.Workspace`](../../reference/engine/classes/Workspace.md) or inside a [`Class.Tool`](../../reference/engine/classes/Tool.md).
1. Click the **&CirclePlus;** button that appears to the right of the container's name and insert a **RemoteFunction** instance.
1. Rename the instance to describe its purpose.

Once you've created a [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md), it can facilitate two-way communication between [client and server](#client-server-client) or between [server and client](#server-client-server).

<GridContainer numColumns="3">
  <figure>
	  <center>
    *[image not included]*
    <figcaption>Client &rarr; Server &rarr; Client</figcaption>
		</center>
  </figure>
  <figure>
    <center>
    *[image not included]*
    <figcaption>Server &rarr; Client &rarr; Server</figcaption>
		</center>
  </figure>
</GridContainer>

### Client&nbsp;→ server&nbsp;→ client

You can use a [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) to call a function on the [server](../../projects/client-server.md) by calling the [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md) method on a [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md). Unlike a [remote event](#remote-events), the [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) that invokes the [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) yields until the callback returns. Arguments that you pass to [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md) pass to the [`OnServerInvoke`](../../reference/engine/classes/RemoteFunction.md) callback of the [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) with certain [limitations](#argument-limitations). Note that if you define multiple callbacks to the same [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md), only the last definition executes.

<table size="small">
  <tr>
    <td width="10%">Client</td>
    <td>`RemoteFunction:InvokeServer(args)`</td>
  </tr>
  <tr>
    <td>Server</td>
    <td>`RemoteFunction.OnServerInvoke = function(player, args)`</td>
  </tr>
</table>

<Alert severity="warning">
As with [remote events](#client-server), the server can't trust the arguments a client passes to [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md). The following sample only checks their types. See [Validating remote inputs](../security/client-server-boundary.md#validating-remote-inputs).
</Alert>

The following [`Class.Script`](../../reference/engine/classes/Script.md) defines the callback function via [`OnServerInvoke`](../../reference/engine/classes/RemoteFunction.md) and returns the requested [`Class.Part`](../../reference/engine/classes/Part.md) through its `return` value. The accompanying [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) then calls [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md) with extra arguments defining the requested part color and position.

```lua title="Callback Connection - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

-- Get reference to remote function instance
local remoteFunction = ReplicatedStorage:FindFirstChildOfClass("RemoteFunction")

-- Callback function
local function createPart(player, partColor, partPosition)
	-- Clients can send any values, so check the types before using them
	if typeof(partColor) ~= "Color3" or typeof(partPosition) ~= "Vector3" then
		return nil
	end
	print(player.Name .. " requested a new part")
	local newPart = Instance.new("Part")
	newPart.Color = partColor
	newPart.Position = partPosition
	newPart.Parent = Workspace
	return newPart
end

-- Set function as remote function's callback
remoteFunction.OnServerInvoke = createPart
```

```lua title="Event Invocation - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Get reference to remote function instance
local remoteFunction = ReplicatedStorage:FindFirstChildOfClass("RemoteFunction")

-- Pass a color and position when invoking the callback
local newPart = remoteFunction:InvokeServer(Color3.fromRGB(255, 0, 0), Vector3.new(0, 25, -20))

-- Output the returned part reference
if newPart then
	print("The server created the requested part:", newPart)
else
	warn("No part reference was returned")
end
```

### Server&nbsp;→ client&nbsp;→ server

You can use a [`Class.Script`](../../reference/engine/classes/Script.md) to call a function on the client by calling the [`InvokeClient()`](../../reference/engine/classes/RemoteFunction.md) method on a [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md), but it has serious risks as follows:

- If the client throws an error, the server throws the error too.
- If the client disconnects while it's being invoked, [`InvokeClient()`](../../reference/engine/classes/RemoteFunction.md) throws an error.
- If the client doesn't return a value, the server yields forever.

For actions that don't require two-way communications, such as updating a GUI, use a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) and communicate from [server to client](#server-client).

## Delivery guarantees

Each remote type makes different promises about whether a message arrives and in what order. These promises only apply to a single connection in a single direction, meaning from the server to one specific client, or from one specific client to the server.

### RemoteEvents

[`RemoteEvents`](../../reference/engine/classes/RemoteEvent.md) are reliable and ordered:

- If a message is lost in transit, Roblox retransmits it until it arrives, as long as the recipient stays connected.
- Messages arrive in the order you fire them, **including across different [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) instances**. For example, if the server fires event **A**, then **B**, then **A** again to the same client, that client receives **A**, **B**, **A**. This applies whether you use [`FireClient()`](../../reference/engine/classes/RemoteEvent.md) or [`FireAllClients()`](../../reference/engine/classes/RemoteEvent.md).
- If a client fires events faster than the [throttling](#throttling-and-size-limits) limit, the server processes the excess events later instead of dropping them, and they keep their order.

A reliable, ordered message can still fail to reach your code in the following cases:

- **No handler is connected.** If nothing is connected to [`OnServerEvent`](../../reference/engine/classes/RemoteEvent.md) or [`OnClientEvent`](../../reference/engine/classes/RemoteEvent.md) when a message arrives, Roblox queues it and delivers it, in order, as soon as a handler connects. The queue is limited in both count and memory. Once it's full, Roblox discards further messages and logs a `Remote event invocation` error to the [Output](../../studio/output.md) window.
- **The recipient disconnects.** Messages that haven't been delivered when a client leaves are lost.

Ordering applies to when each handler **starts**, not when it finishes. If a handler yields, such as by calling [`Library.task.wait()`](../../reference/engine/libraries/task.md) or [`WaitForChild()`](../../reference/engine/classes/Instance.md), Roblox can start handling the next message before the earlier handler resumes.

### RemoteFunctions

[`RemoteFunctions`](../../reference/engine/classes/RemoteFunction.md) send invocations and responses reliably, so Roblox retransmits lost messages as long as both sides stay connected. Because [`InvokeServer()`](../../reference/engine/classes/RemoteFunction.md) and [`InvokeClient()`](../../reference/engine/classes/RemoteFunction.md) yield until a response arrives, a single thread can't have more than one invocation in flight. Separate threads can invoke at the same time, though, and if a callback yields, responses can come back in a different order than the invocations were sent.

If no callback is assigned to [`OnServerInvoke`](../../reference/engine/classes/RemoteFunction.md) or [`OnClientInvoke`](../../reference/engine/classes/RemoteFunction.md), Roblox queues invocations until one is. This queue has the same kind of limits as the [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) queue.

<Alert severity="warning">
Roblox doesn't guarantee the relative order of [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) invocations and [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) messages. They often arrive in the order you send them, but they're queued separately while no handler is connected, and a yielding callback can delay a response. If your code depends on strict ordering, send all related messages through the same remote type or include your own sequence number.
</Alert>

### UnreliableRemoteEvents

[`UnreliableRemoteEvents`](../../reference/engine/classes/UnreliableRemoteEvent.md) guarantee neither delivery nor order. They also have no ordering relationship with [`RemoteEvents`](../../reference/engine/classes/RemoteEvent.md) or [`RemoteFunctions`](../../reference/engine/classes/RemoteFunction.md). Roblox might drop a message in any of the following cases, without resending it:

- The message is lost in transit.
- The network is congested and the message waits too long to send.
- The payload is larger than 1,000 bytes.
- The client fires faster than the [throttling](#throttling-and-size-limits) limit. Unlike a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md), the server drops the excess messages instead of delaying them.
- Nothing is connected to [`OnServerEvent`](../../reference/engine/classes/UnreliableRemoteEvent.md) or [`OnClientEvent`](../../reference/engine/classes/UnreliableRemoteEvent.md) when the message arrives. Unlike a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md), Roblox discards the message immediately instead of queuing it.

Roblox also doesn't wait for an earlier message to arrive before processing a later one, so messages can arrive out of order. If order matters, include a timestamp or sequence number in each message and ignore messages older than the latest one you've handled.

### Throttling and size limits

Client-to-server messages are subject to a rate limit that each remote type shares across all of its instances. For current limits, see the **Throttling** section of [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) and the payload limits in [`Class.UnreliableRemoteEvent`](../../reference/engine/classes/UnreliableRemoteEvent.md).

## Argument limitations

When you fire a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) or invoke a [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md), it forwards any arguments that you pass with the event or to the callback function. Any type of Roblox object such as an [`Datatype.Enum`](../../reference/engine/datatypes/Enum.md), [`Class.Instance`](../../reference/engine/classes/Instance.md), or others can be passed, as well as Luau types such as numbers, strings, and booleans, although you should carefully explore the following limitations.

### Non-string indices

If any **indices** of a passed table are non-string types such as an [`Class.Instance`](../../reference/engine/classes/Instance.md), [userdata](../../luau/userdata.md), or [function](../../luau/functions.md), Roblox automatically converts those indices to strings.

```lua title="Event Connection - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onEventFire(passedTable)
	for k, v in passedTable do
		print(typeof(k))  --> string
	end
end

-- Connect function to event
remoteEvent.OnClientEvent:Connect(onEventFire)
```

```lua title="Event Firing - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Listen for incoming players and dispatch remote event to each
local function onPlayerAdded(player)
	remoteEvent:FireClient(player,
		{
			[Workspace.Baseplate] = true
		}
	)
end
Players.PlayerAdded:Connect(onPlayerAdded)
```

### Passed functions

Functions included as arguments for a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) or [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) will **not** be replicated across the [client-server](../../projects/client-server.md) boundary, making it impossible to pass functions remotely. Instead, the resulting argument on the receiving side will be `nil`.

```lua title="Event Connection - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onClientEvent(func)
	print(func)  --> nil
end

remoteEvent.OnClientEvent:Connect(onClientEvent)
```

```lua title="Event Firing - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function testFunction()
	print("Hello world!")
end

-- Fire remote event with function as an argument
remoteEvent:FireAllClients(testFunction)
```

### Table indexing

If you pass a table of data, do not pass a mixed table of numeric and string keys. Instead, pass a table that consists **entirely** of key-value pairs (dictionary) or **entirely** of numeric indices.

<Alert severity="warning">
Whether passing a dictionary table **or** a numerically indexed table, avoid `nil` values for any index.
</Alert>

```lua title="Event Connection - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onEventFire(player, passedTable)
	for k, v in passedTable do
		print(k .. " = " .. v)
		--> 1 = Sword
		--> 2 = Bow
		--> CharName = Diva Dragonslayer
		--> CharClass = Rogue
	end
end

-- Connect function to event
remoteEvent.OnServerEvent:Connect(onEventFire)
```

```lua title="Event Firing - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Numerically indexed table
local inventoryData = {
	"Sword", "Bow"
}
-- Dictionary table
local characterData = {
	CharName = "Diva Dragonslayer",
	CharClass = "Rogue"
}

remoteEvent:FireServer(inventoryData)
remoteEvent:FireServer(characterData)
```

### Table identities

Tables passed as arguments to remote events/callbacks are copied, meaning they will not be exactly equivalent to those provided when firing the event or invoking the callback. Nor will tables returned to the invoker be exactly equivalent to those provided. You can demonstrate this by running the following script on a [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) and observing how the table identities differ.

```lua title="Callback Connection - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteFunction = ReplicatedStorage:FindFirstChildOfClass("RemoteFunction")

-- Callback function
local function returnTable(player, passedTable)
	-- Output table identity on invocation
	print(tostring(passedTable))  --> table: 0x48eb7aead27563d9
	return passedTable
end

-- Set function as remote function's callback
remoteFunction.OnServerInvoke = returnTable
```

```lua title="Event Invocation - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteFunction = ReplicatedStorage:FindFirstChildOfClass("RemoteFunction")

local inventoryData = {
	"Sword", "Bow"
}
-- Output original table identity
print(tostring(inventoryData))  --> table: 0x059bcdbb2b576549

local invokeReturn = remoteFunction:InvokeServer(inventoryData)

-- Output table identity upon return
print(tostring(invokeReturn))  --> table: 0x9fcae7919563a0e9
```

### Metatables

If a table has a metatable, all of the metatable information is lost in the transfer. In the following code sample, the `NumWheels` property is part of the `Car` metatable. When the server receives the following table, the `truck` table has the `Name` property but **not** the `NumWheels` property.

```lua title="Event Connection - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local function onEvent(player, param)
	print(param)  --> {["Name"] = "MyTruck"}
end

-- Connect function to event
remoteEvent.OnServerEvent:Connect(onEvent)
```

```lua title="Event Firing - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

local Car = {}
Car.NumWheels = 4
Car.__index = Car

local truck = {}
truck.Name = "MyTruck"
setmetatable(truck, Car)

-- Fire event with table including a metatable
remoteEvent:FireServer(truck)
```

### Non-replicated instances

If a [`Class.RemoteEvent`](../../reference/engine/classes/RemoteEvent.md) or [`Class.RemoteFunction`](../../reference/engine/classes/RemoteFunction.md) passes a value that's only visible to the sender, Roblox doesn't replicate it across the client-server boundary and passes `nil` instead of the value. For example, if a [`Class.Script`](../../reference/engine/classes/Script.md) passes a descendant of [`Class.ServerStorage`](../../reference/engine/classes/ServerStorage.md), the client listening to the event will receive a `nil` value because that object isn't replicable for the client.

```lua title="Event Firing - Script"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local Players = game:GetService("Players")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Will be received as "nil" because client can't access ServerStorage
local storedPart = Instance.new("Part")
storedPart.Parent = ServerStorage

local function onPlayerAdded(player)
	remoteEvent:FireClient(player, storedPart)
end
Players.PlayerAdded:Connect(onPlayerAdded)
```

Similarly, if you create a part in a [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) and try to pass it to a [`Class.Script`](../../reference/engine/classes/Script.md), the server will see `nil` because the part isn't replicable for the server.

```lua title="Event Firing - LocalScript"
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local remoteEvent = ReplicatedStorage:FindFirstChildOfClass("RemoteEvent")

-- Will be received as "nil" because the server doesn't know about this part
local clientPart = Instance.new("Part")
clientPart.Parent = Workspace

remoteEvent:FireServer(clientPart)
```
