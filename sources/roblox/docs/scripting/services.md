---
title: Services
description: Services provide pre-built functionality in the Roblox Engine.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/scripting/services.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/scripting/services.md
vault_page_url: https://create.roblox.com/docs/en-us/scripting/services
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d12404804b6ba809f97716bb38405d1a882c4ea97e7645e33e44f2aa0113246c
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Services

In [Reuse code](module.md), you might have noticed frequent use of the `game:GetService()` method. Roblox services let you access the built-in features of the engine, like selling in-game items, enabling chat, playing sounds, animating objects, and managing instances.

In fact, services are the first step in **the most fundamental, common pattern of Roblox development**:

1. Get services.
1. Require module scripts.
1. Add local functions.
1. Add the [events](events/index.md) that trigger those functions.

For example, you might want to save players' positions in the world when they exit your game:

```lua
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local SaveManager = require(ReplicatedStorage:WaitForChild("SaveManager"))

-- Local function that calls a reusable function in the module script.
local function saveProgress(character)
	-- Get the position of the player's character.
	local position = character:FindFirstChild("HumanoidRootPart").Position
	-- Use the saveData function in the module script, which writes to the
	-- DataStoreService.
	SaveManager.saveData(character, position)
end

-- Another local function that calls saveProgress() when a character is removed
-- from the game (in this case, when the player leaves).
local function onPlayerAdded(player)
	player.CharacterRemoving:Connect(saveProgress)
end

-- Calls onPlayerAdded when a player first connects to the game.
Players.PlayerAdded:Connect(onPlayerAdded)
```

Some key details include:

- Because you should only retrieve a service once per script, the convention is to give the variable the same name as the service. This convention applies to module scripts, as well.
- You retrieve services with the global variable [`game`](../reference/engine/classes/DataModel.md), a reference to the root of the data model.
- Roblox doesn't make guarantees around loading order (and [instance streaming](../workspace/streaming/index.md) further complicates what is and isn't loaded at any given time), so the use of [`Class.Instance:WaitForChild()`](../reference/engine/classes/Instance.md) is an important safety measure.

Rather than comparing [standard libraries](/reference/engine/libraries), [global functions and variables](/reference/engine/globals), or third-party libraries, a big part of Roblox development is identifying which of the many, many services can help you add the desired functionality to your games. In the example above, instead of using a standard I/O library to write to disk, you use [cloud services](#cloud-services) to store data.

## Container services

Container services can contain and influence other objects. These container
services reside at the root of the data model and are visible in Studio's
Explorer window. Collectively, these container services
form a structured hierarchy for the data model, so the Roblox Engine can
properly interpret and render your place. The following table includes some common container services.

Service | Description
:--- | :---
[`Class.Workspace`](../reference/engine/classes/Workspace.md) | Contains all objects that render in the 3D world, such as parts and terrain.
[`Class.Lighting`](../reference/engine/classes/Lighting.md) | Contains objects for setting universal lighting effects, such as [`Class.Atmosphere`](../reference/engine/classes/Atmosphere.md) and [`Class.Sky`](../reference/engine/classes/Sky.md).
[`Class.ReplicatedStorage`](../reference/engine/classes/ReplicatedStorage.md) and [`Class.ReplicatedFirst`](../reference/engine/classes/ReplicatedFirst.md) | Contain content and logic that replicates between the server and client.

To further examine the data model, you can use these methods:

- [`game:FindService()`](../reference/engine/classes/DataModel.md) searches for the instance of the specified service.
- [`game:GetChildren()`](../reference/engine/classes/DataModel.md) returns an array of all root children of the data model, which are the top-level container services.
- [`game:GetDescendants()`](../reference/engine/classes/DataModel.md) returns an array of all the descendants of the data model, including all container services and their children.

For more information on container services, see the [data
model](/projects/data-model#object-organization) documentation.

## Scripting services

Scripting services provide standard functionality in the Roblox Engine that you
call within scripts. The following table includes some common scripting services.

Service | Description
:--- | :---
[`Class.TweenService`](../reference/engine/classes/TweenService.md) | Used to interpolate numeric properties of other instances from a start to end value, with options for easing direction and style, repeat, and delay.
[`Class.MarketplaceService`](../reference/engine/classes/MarketplaceService.md) | The service responsible for in-game transactions, such as prompting the player to purchase a developer product, subscription, pass, Roblox Premium, etc.
[`Class.RunService`](../reference/engine/classes/RunService.md) | Contains methods and events for frame-by-frame time management, as well as for checking the context (server, client, Studio mode) in which the game is running. Useful for running any process or update on every runtime frame.
[`Class.SoundService`](../reference/engine/classes/SoundService.md) | Controls various global aspects of how audio plays in a game, such as the doppler scale and volumetric audio. Can also contain sound groups to control the volume and dynamic effects properties of multiple audio signals at once.
[`Class.CollectionService`](../reference/engine/classes/CollectionService.md) | Manages groups (collections) of instances with tags that replicate from the server to the client, letting you more easily assign and work with groups of related instances.

## Cloud services

Roblox also has special cloud services for handling tasks and processes
that occur in the Roblox cloud. The following table includes some common cloud services.

Service | Description
:--- | :---
[`Class.DataStoreService`](../reference/engine/classes/DataStoreService.md) | For storing persistent data across sessions.
[`Class.MemoryStoreService`](../reference/engine/classes/MemoryStoreService.md) | For storing frequent and ephemeral data that change rapidly.
[`Class.MessagingService`](../reference/engine/classes/MessagingService.md) | For communicating between multiple servers during live sessions.

Cloud services also have corresponding web APIs; they're accessible from external scripts or tools. For more information, see [Open Cloud](../cloud/guides/index.md).
