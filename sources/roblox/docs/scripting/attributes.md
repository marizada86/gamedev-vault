---
title: Properties and attributes
description: How to use scripts to manipulate object properties and attributes.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/scripting/attributes.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/scripting/attributes.md
vault_page_url: https://create.roblox.com/docs/en-us/scripting/attributes
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 83aa721967502cad289aa96e2a36df952ed46732af3a18f31465103fc8e61f84
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Properties and attributes

Making games interactive often means manipulating object properties and attributes:

- Properties are part of the object class. For example, the [`Class.BasePart.Anchored`](../reference/engine/classes/BasePart.md) property controls physics for the part. In a track and field game, you might want to anchor a discus or javelin the instant it lands so that players have a visual indicator of how far it traveled.

- Attributes are essentially custom properties that you define. For example, the [Plant](../resources/plant-reference-project.md) reference project uses attributes to set the purchase price for seeds and the maximum plant size that a pot can hold.

## Replication order

Before you begin retrieving and manipulating objects, you must have an understanding of replication order.

The Roblox Engine doesn't guarantee the order in which objects (and changes to objects) are replicated from the server to the client, which makes the [`Class.Instance:WaitForChild()`](../reference/engine/classes/Instance.md) method essential for accessing objects in client scripts, particularly objects in the [`Class.Workspace`](../reference/engine/classes/Workspace.md).

For example, if a server script changes a property of some instance in the Workspace and then calls [`Class.RemoteEvent:FireAllClients()`](../reference/engine/classes/RemoteEvent.md), the property change might replicate to the client before or after [`Class.RemoteEvent.OnClientEvent`](../reference/engine/classes/RemoteEvent.md) fires. Use the available methods and events to [detect changes](#detect-changes) rather than assuming a change has replicated. Changes of the same type, such as two attribute changes, generally **do** arrive in order.

When clients first launch a game, some aspects of replication and script execution are predictable:

1. The client loads the contents of [`Class.ReplicatedFirst`](../reference/engine/classes/ReplicatedFirst.md), such as a loading screen, assets, and scripts.
1. [`LocalScripts`](../reference/engine/classes/LocalScript.md) (and [`Scripts`](../reference/engine/classes/Script.md) with a [`RunContext`](../reference/engine/classes/Script.md) of [`Client`](../reference/engine/enums/RunContext.md)) in [`Class.ReplicatedFirst`](../reference/engine/classes/ReplicatedFirst.md) run. These scripts can safely get objects from [`Class.ReplicatedFirst`](../reference/engine/classes/ReplicatedFirst.md) without using [`Class.Instance:WaitForChild()`](../reference/engine/classes/Instance.md):

   ```lua
   -- Safe
   local ReplicatedFirst = game:GetService("ReplicatedFirst")
   local LoadingScreen = require(ReplicatedFirst.LoadingScreen)
   ```

   These scripts **can't** safely get objects from other [services](services.md), because they might not have loaded yet:

   ```lua
   -- Not safe
   local ReplicatedStorage = game:GetService("ReplicatedStorage")
   local PickupManager = require(ReplicatedStorage.PickupManager)
   ```

   You **can** use [`WaitForChild()`](../reference/engine/classes/Instance.md) in these scripts to get objects from other services, but doing so negates the benefits of using [`Class.ReplicatedFirst`](../reference/engine/classes/ReplicatedFirst.md).

1. The client continues loading the rest of the game.

1. When it finishes, the [`Loaded`](../reference/engine/classes/DataModel.md) event fires and [`IsLoaded()`](../reference/engine/classes/DataModel.md) returns true.

1. [`LocalScripts`](../reference/engine/classes/LocalScript.md) in `Players.[Player].PlayerScripts` (copied from [`Class.StarterPlayerScripts`](../reference/engine/classes/StarterPlayerScripts.md)) run, as well as client [`Scripts`](../reference/engine/classes/Script.md) in [`Class.ReplicatedStorage`](../reference/engine/classes/ReplicatedStorage.md). These scripts can safely get objects from [`Class.ReplicatedStorage`](../reference/engine/classes/ReplicatedStorage.md) without using [`WaitForChild()`](../reference/engine/classes/Instance.md).

1. The player's [`Character`](../reference/engine/classes/Player.md) model spawns in the game.

1. [`LocalScripts`](../reference/engine/classes/LocalScript.md) in `Workspace.[Character]` (copied from [`Class.StarterCharacterScripts`](../reference/engine/classes/StarterCharacterScripts.md)) run.

If your game uses [instance streaming](../workspace/streaming/index.md) ([`Class.Workspace.StreamingEnabled`](../reference/engine/classes/Workspace.md)), some or most objects might not have loaded into the workspace, so using [`WaitForChild()`](../reference/engine/classes/Instance.md) to access workspace objects becomes an even more important safety measure. In particular, see [stream in](../workspace/streaming/index.md#stream-in) and [per-model streaming controls](../workspace/streaming/index.md#model-streaming-controls) for additional information on loading and tuning streaming behavior.

## Get objects

The first step to modifying object properties and attributes is to get a reference to the object. The simplest solution is to make the script a child of the object in the **Explorer** and use `script.Parent` to reference the object.

*[image not included: A script parented to a model in the Explorer.]*

```lua
local sign = script.Parent
```

The more universal solution is to get the object from a [service](services.md) using methods like [`Class.Instance:FindFirstChild()`](../reference/engine/classes/Instance.md) or [`Class.Instance:WaitForChild()`](../reference/engine/classes/Instance.md).

*[image not included: A Model within a Folder in ReplicatedStorage.]*

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local signsFolder = ReplicatedStorage:WaitForChild("Signs")
local sign = signsFolder:WaitForChild("InteractiveSign")
```

## Modify properties

Properties are straightforward to access — just use a `.` after the object reference&nbsp;— although if you're working with a model, you might need to choose an individual part rather than the model itself.

*[image not included: A Model within ReplicatedStorage.]*

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local chair = ReplicatedStorage:WaitForChild("Chair")

chair.LeftArmRest.Size = Vector3.new(10, 1, 10)
```

## Create attributes

Although you can create attributes programmatically, the more common solution is to create them with default values in the Studio user interface. Then you can use scripts to modify their values in response to player actions.

*[image not included: A script within a folder in ReplicatedStorage.]*

For information on creating attributes in Studio, see [instance attributes](../studio/properties.md#instance-attributes).

## Set attributes

To modify an attribute's value, call [`Class.Instance:SetAttribute()`](../reference/engine/classes/Instance.md) with a name and value.

```lua title="Create or Modify Attribute"
local cabbage = script.Parent

cabbage:SetAttribute("Harvestable", true)
```

If the attribute doesn't already exist, this method creates it.

## Get attribute values

To get the value of one existing attribute, call [`Class.Instance:GetAttribute()`](../reference/engine/classes/Instance.md) on the instance.

```lua title="Get Attribute Value"
local cabbage = script.Parent

cabbage:SetAttribute("Harvestable", true)

local isHarvestable = cabbage:GetAttribute("Harvestable")
print(isHarvestable) --> true
```

Similarly, you can get all attributes by calling [`Class.Instance:GetAttributes()`](../reference/engine/classes/Instance.md). This method returns a dictionary of key-value pairs.

```lua title="Get All Attributes"
local cabbage = script.Parent

local cabbageAttributes = cabbage:GetAttributes()

print(cabbageAttributes.GrowthRate) --> 2

for k, v in cabbageAttributes do
	print(k, v)
end
```

## Delete attributes

To delete an attribute, set its value to `nil`.

```lua title="Delete Attribute"
local cabbage = script.Parent

cabbage:SetAttribute("GrowthRate", nil)
```

## Detect changes

There are several ways to listen for changes to properties and attributes:

- The [`Class.Instance.AttributeChanged`](../reference/engine/classes/Instance.md) event listens for changes to any attribute and passes the name of the changed attribute as a parameter.
- The [`Class.Instance:GetPropertyChangedSignal()`](../reference/engine/classes/Instance.md) method lets you listen for changes to one property and passes no parameters.
- The [`Class.Instance:GetAttributeChangedSignal()`](../reference/engine/classes/Instance.md) method lets you listen for changes to one attribute and passes no parameters.

Due to the minimal information that these events and methods pass as parameters, all of them are a good fit for anonymous functions, particularly [`Class.Instance:GetPropertyChangedSignal()`](../reference/engine/classes/Instance.md) and [`Class.Instance:GetAttributeChangedSignal()`](../reference/engine/classes/Instance.md). To learn more about anonymous functions and working with events, see [Events](events/index.md).

```lua title="Listen for Changes"
local cabbage = script.Parent

-- Local functions
local function onAnyPropertyChange(property)
	-- Ignore changes to attributes
	if property ~= "Attributes" then
		print(property) --> Name
		print(cabbage[property]) --> Cabbage1
	end
end

local function onAnyAttributeChange(attribute)
	print(attribute) --> Grow, GrowthRate
	print(cabbage:GetAttribute(attribute)) --> false, 3
end

-- Listen for changes and connect to local functions
cabbage.Changed:Connect(onAnyPropertyChange)
cabbage.AttributeChanged:Connect(onAnyAttributeChange)

-- Listen for changes and connect to anonymous functions
cabbage:GetPropertyChangedSignal("Name"):Connect(function()
	print(cabbage.Name) --> Cabbage1
end)
cabbage:GetAttributeChangedSignal("GrowthRate"):Connect(function()
	print(cabbage:GetAttribute("GrowthRate")) --> 3
end)

-- Fires Changed and GetPropertyChangedSignal()
cabbage.Name = "Cabbage1"

-- Fires Changed and AttributeChanged
cabbage:SetAttribute("Grow", false)

-- Fires Changed, AttributeChanged, and GetAttributeChangedSignal()
cabbage:SetAttribute("GrowthRate", 3)
```
