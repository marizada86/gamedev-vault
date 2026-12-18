---
title: Data stores
description: How to implement data stores (DataStores) to store persistent data.
comments: The Creator Hub links to some of the anchors on this page, so if you move any of the headers, the team might need to update the links.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/cloud-services/data-stores/index.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/cloud-services/data-stores/index.md
vault_page_url: https://create.roblox.com/docs/en-us/cloud-services/data-stores
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c5c312754de3e43bda5a31acbfcdad2890e18d332b165ca24276c66e4e06437d
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Data stores

The [`Class.DataStoreService`](../../reference/engine/classes/DataStoreService.md) lets you store data that needs to persist between sessions, like items in a player's inventory or skill points. Data stores are consistent per game, so any place in a game can access and change the same data, including places on different servers.

If you want to add granular permission control to your data stores and access them outside of Studio or Roblox servers, you can use [Open Cloud APIs for data stores](/cloud/reference/features/storage).

To view and monitor all the data stores in a game through the Creator Hub, use the [Data Stores Manager](./data-stores-manager.md).

For temporary data that you need to update or access frequently, use [memory stores](./../memory-stores/index.md).

## Enable Studio access

By default, games tested in Studio can't access data stores, so you must first enable them. Accessing data stores in Studio can be dangerous for live games because Studio accesses the same data stores as the client application. To avoid overwriting production data, do not enable this setting for live games. Instead, enable it for a separate test version of the game.

To enable Studio access in a [published](../../production/publishing/publish-games-and-places.md) game:

1. Open Studio's **File** ⟩ **Experience Settings** window.
2. Navigate to **Security**.
3. Enable the **Enable Studio Access to API Services** toggle.
4. Click **Save**.

## Access data stores

To access a data store inside a game:

1. Add [`Class.DataStoreService`](../../reference/engine/classes/DataStoreService.md) to a server-side [`Script`](../../reference/engine/classes/Script.md).
2. Use the [`GetDataStore()`](../../reference/engine/classes/DataStoreService.md) function and specify the name of the data store you want to use. If the data store doesn't exist, Studio creates one when you save your game data for the first time.

```lua
local DataStoreService = game:GetService("DataStoreService")

local gameStore = DataStoreService:GetDataStore("PlayerGame")
```

<Alert severity="warning">
  The server can only access data stores through [`Scripts`](../../reference/engine/classes/Script.md). Attempting client-side access in a [`Class.LocalScript`](../../reference/engine/classes/LocalScript.md) causes an error.
</Alert>

## Create data

A data store is essentially a dictionary, similar to a Luau table. A unique **key** indexes each value in the data store, like a user's unique [`Class.Player.UserId`](../../reference/engine/classes/Player.md) or a named string for a game promo.

<table>
<thead>
  <tr>
    <th>**User data key**</th>
    <th>**Value**</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>`31250608`</td>
    <td>50</td>
  </tr>
  <tr>
    <td>`351675979`</td>
    <td>20</td>
  </tr>
  <tr>
    <td>`505306092`</td>
    <td>78000</td>
  </tr>
</tbody>
<thead>
  <tr>
    <th>**Promo data key**</th>
    <th>**Value**</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>`ActiveSpecialEvent`</td>
    <td>SummerParty2</td>
  </tr>
  <tr>
    <td>`ActivePromoCode`</td>
    <td>BONUS123</td>
  </tr>
  <tr>
    <td>`CanAccessPartyPlace`</td>
    <td>true</td>
  </tr>
</tbody>
</table>

To create a new entry, call [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md) with the key name and a value.

```lua
local DataStoreService = game:GetService("DataStoreService")

local gameStore = DataStoreService:GetDataStore("PlayerGame")

local success, errorMessage = pcall(function()
	gameStore:SetAsync("User_1234", 50)
end)
if not success then
	print(errorMessage)
end
```

<Alert severity="warning">
  Functions like [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md) that access a data store's contents are network calls that might occasionally fail. To catch and handle errors, make sure to wrap these calls in [`Global.LuaGlobals.pcall()`](../../reference/engine/globals/LuaGlobals.md).
</Alert>

## Update data

To change any stored value in a data store, call [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md) with the entry's key name and a callback function that defines how you want to update the entry. This callback takes the current value and returns a new value based on the logic you define. If the callback returns `nil`, the write operation is cancelled and the value isn't updated.

<Alert severity="warning">
  The callback function you pass into [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md) does **not** have permission to yield. It can't contain any yielding functions like [`Library.task.wait()`](../../reference/engine/libraries/task.md).
</Alert>

```lua
local DataStoreService = game:GetService("DataStoreService")

local nicknameStore = DataStoreService:GetDataStore("Nicknames")

local function makeNameUpper(currentName)
	local nameUpper = string.upper(currentName)
	return nameUpper
end

local success, updatedName = pcall(function()
	return nicknameStore:UpdateAsync("User_1234", makeNameUpper)
end)
if success then
	print("Uppercase Name:", updatedName)
end
```

### Set vs update

Use set to quickly update a specific key. The [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md) function:

- Can cause data inconsistency if two servers try to set the same key at the same time
- Only counts against the write limit

Use update to handle multi-server attempts. The [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md) function:

- Reads the current key value from the server that last updated it before making any changes
- Is slower because it reads before it writes
- Counts against both the read and write limits

## Read data

To read the value of a data store entry, call [`GetAsync()`](../../reference/engine/classes/GlobalDataStore.md) with the entry's key name.

```lua
local DataStoreService = game:GetService("DataStoreService")

local gameStore = DataStoreService:GetDataStore("PlayerGame")

local success, currentGame = pcall(function()
	return gameStore:GetAsync("User_1234")
end)
if success then
	print(currentGame)
end
```

<Alert severity="warning">
  The values you retrieve using [`GetAsync()`](../../reference/engine/classes/GlobalDataStore.md) sometimes can be out of sync with the backend due to the [caching](./versioning-listing-and-caching.md#caching) behavior. For more information, see [Disabling caching](./versioning-listing-and-caching.md#disable-caching).
</Alert>

## Increment data

To increment an integer in a data store, call [`IncrementAsync()`](../../reference/engine/classes/GlobalDataStore.md) with the entry's key name and a number for how much to change the value. [`IncrementAsync()`](../../reference/engine/classes/GlobalDataStore.md) is a convenience function that lets you avoid calling [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md) and manually incrementing the integer.

```lua
local DataStoreService = game:GetService("DataStoreService")

local gameStore = DataStoreService:GetDataStore("PlayerGame")

local success, newGame = pcall(function()
	return gameStore:IncrementAsync("Player_1234", 1)
end)
if success then
	print(newGame)
end
```

## Remove data

To remove an entry and return the value associated with the key, call [`RemoveAsync()`](../../reference/engine/classes/GlobalDataStore.md).

```lua
local DataStoreService = game:GetService("DataStoreService")

local nicknameStore = DataStoreService:GetDataStore("Nicknames")

local success, removedValue = pcall(function()
	return nicknameStore:RemoveAsync("User_1234")
end)
if success then
	print(removedValue)
end
```

## Metadata

<Alert severity="info">
Ordered data stores don't support [versioning](versioning-listing-and-caching.md#versioning) and metadata, so [`DataStoreKeyInfo`](../../reference/engine/classes/DataStoreKeyInfo.md) is always `nil` for keys in an [`OrderedDataStore`](../../reference/engine/classes/OrderedDataStore.md). If you need to support versioning and metadata, use [`DataStore`](../../reference/engine/classes/DataStore.md).
</Alert>

There are two types of metadata associated with keys:

- **Service-defined**: Default read-only metadata, like the most recent update time and creation time. Every object has service-defined metadata.
- **User-defined**: Custom metadata for tagging and categorization. Defined using the [`Class.DataStoreSetOptions`](../../reference/engine/classes/DataStoreSetOptions.md) object and the [`SetMetadata()`](../../reference/engine/classes/DataStoreSetOptions.md) function.

To manage metadata, expand the [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md), [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md), [`GetAsync()`](../../reference/engine/classes/GlobalDataStore.md), [`IncrementAsync()`](../../reference/engine/classes/GlobalDataStore.md), and [`RemoveAsync()`](../../reference/engine/classes/GlobalDataStore.md) functions.

- [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md) accepts the optional third and fourth arguments:

  - A table of [`UserIds`](../../reference/engine/classes/Player.md). This can help with content copyright and intellectual property tracking and removal.
  - A [`Class.DataStoreSetOptions`](../../reference/engine/classes/DataStoreSetOptions.md) object, where you can define custom metadata using the [`SetMetadata()`](../../reference/engine/classes/DataStoreSetOptions.md) function.

    ```lua
    local DataStoreService = game:GetService("DataStoreService")

    local gameStore = DataStoreService:GetDataStore("PlayerGame")

    local setOptions = Instance.new("DataStoreSetOptions")
    setOptions:SetMetadata({["GameElement"] = "Fire"})

    local success, errorMessage = pcall(function()
        gameStore:SetAsync("User_1234", 50, {1234}, setOptions)
    end)
    if not success then
        print(errorMessage)
    end
    ```

- [`GetAsync()`](../../reference/engine/classes/GlobalDataStore.md), [`IncrementAsync()`](../../reference/engine/classes/GlobalDataStore.md), and [`RemoveAsync()`](../../reference/engine/classes/GlobalDataStore.md) return a second value in the [`Class.DataStoreKeyInfo`](../../reference/engine/classes/DataStoreKeyInfo.md) object. This second value contains both service-defined properties and functions to fetch user-defined metadata.

  - The [`GetUserIds()`](../../reference/engine/classes/DataStoreKeyInfo.md) function fetches the table of [`UserIds`](../../reference/engine/classes/Player.md) that you passed to [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md).
  - The [`GetMetadata()`](../../reference/engine/classes/DataStoreKeyInfo.md) function fetches user-defined metadata that you passed to [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md) through [`SetMetadata()`](../../reference/engine/classes/DataStoreSetOptions.md).
  - The [`Version`](../../reference/engine/classes/DataStoreKeyInfo.md) property fetches the version of the key.
  - The [`CreatedTime`](../../reference/engine/classes/DataStoreKeyInfo.md) property fetches the time the key was created, formatted as the number of milliseconds since epoch.
  - The [`UpdatedTime`](../../reference/engine/classes/DataStoreKeyInfo.md) property fetches the last time the key was updated, formatted as the number of milliseconds since epoch.

  ```lua
  local DataStoreService = game:GetService("DataStoreService")

  local gameStore = DataStoreService:GetDataStore("PlayerGame")

  local success, currentGame, keyInfo = pcall(function()
      return gameStore:GetAsync("User_1234")
  end)
  if success then
      print(currentGame)
      print(keyInfo.Version)
      print(keyInfo.CreatedTime)
      print(keyInfo.UpdatedTime)
      print(keyInfo:GetUserIds())
      print(keyInfo:GetMetadata())
  end
  ```

- The callback function of [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md) takes an additional parameter in the [`Class.DataStoreKeyInfo`](../../reference/engine/classes/DataStoreKeyInfo.md) object that describes the current key state. It returns the modified value, the keys associated with [`UserIds`](../../reference/engine/classes/Player.md), and the key's metadata.

  ```lua
  local DataStoreService = game:GetService("DataStoreService")

  local nicknameStore = DataStoreService:GetDataStore("Nicknames")

  local function makeNameUpper(currentName, keyInfo)
      local nameUpper = string.upper(currentName)
      local userIDs = keyInfo:GetUserIds()
      local metadata = keyInfo:GetMetadata()
      return nameUpper, userIDs, metadata
  end

  local success, updatedName, keyInfo = pcall(function()
      return nicknameStore:UpdateAsync("User_1234", makeNameUpper)
  end)
  if success then
      print(updatedName)
      print(keyInfo.Version)
      print(keyInfo.CreatedTime)
      print(keyInfo.UpdatedTime)
      print(keyInfo:GetUserIds())
      print(keyInfo:GetMetadata())
  end
  ```

<Alert severity="error">
  When calling [`SetAsync()`](../../reference/engine/classes/GlobalDataStore.md), [`IncrementAsync()`](../../reference/engine/classes/GlobalDataStore.md), and [`UpdateAsync()`](../../reference/engine/classes/GlobalDataStore.md), you must always update metadata definitions with a value, even when there are no changes to the current value. If you don't, you lose the current value.
</Alert>

For limits when defining metadata, see the [metadata limits](../../cloud-services/data-stores/error-codes-and-limits.md#metadata-limits).

## Ordered data stores

By default, data stores don't sort their content. If you need to get data in an ordered way, like in persistent leaderboard stats, call [`GetOrderedDataStore()`](../../reference/engine/classes/DataStoreService.md) instead of [`GetDataStore()`](../../reference/engine/classes/DataStoreService.md).

```lua
local DataStoreService = game:GetService("DataStoreService")

local characterAgeStore = DataStoreService:GetOrderedDataStore("CharacterAges")
```

Ordered data stores support the same basic functions as default data stores, plus the unique [`GetSortedAsync()`](../../reference/engine/classes/OrderedDataStore.md) function. This retrieves **multiple sorted keys** based on a specific sorting order, page size, and minimum/maximum values.

The following example sorts character data into pages with three entries, each in descending order, then loops through the pages and outputs each character's name and age.

```lua
local DataStoreService = game:GetService("DataStoreService")

local characterAgeStore = DataStoreService:GetOrderedDataStore("CharacterAges")

-- Populates ordered data store
local characters = {
	Mars = 19,
	Janus = 20,
	Diana = 18,
	Venus = 25,
	Neptune = 62
}
for char, age in characters do
	local success, errorMessage = pcall(function()
		characterAgeStore:SetAsync(char, age)
	end)
	if not success then
		print(errorMessage)
	end
end

-- Sorts data by descending order into pages of three entries each
local success, pages = pcall(function()
	return characterAgeStore:GetSortedAsync(false, 3)
end)
if success then
	while true do
		-- Gets the current (first) page
		local entries = pages:GetCurrentPage()
		-- Iterates through all key-value pairs on page
		for _, entry in entries do
			print(entry.key .. " : " .. tostring(entry.value))
		end
		-- Checks if last page has been reached
		if pages.IsFinished then
			break
		else
			print("----------")
			-- Advances to next page
			pages:AdvanceToNextPageAsync()
		end
	end
end
```

<Alert severity="info">
When you iterate through [`GetOrderedDataStore()`](../../reference/engine/classes/DataStoreService.md) using [`AdvanceToNextPageAsync()`](../../reference/engine/classes/Pages.md), the limit for requests is the same as the maximum page size you set for an ordered data store. [`AdvanceToNextPageAsync()`](../../reference/engine/classes/Pages.md) always has the same limit as the class that originally requires it.
</Alert>

### Read multiple entries

To read multiple **ordered data store** entries in a single request, call [`BatchGetAsync()`](../../reference/engine/classes/GlobalDataStore.md) with an array of keys. This is the batch counterpart to reading entries one at a time with [`GetAsync()`](../../reference/engine/classes/GlobalDataStore.md).

[`BatchGetAsync()`](../../reference/engine/classes/GlobalDataStore.md) returns a dictionary that maps each requested key to a table with a `value` field. Keys that don't exist are omitted from the dictionary, so confirm that a key is present before reading its value.

Each key you request counts as one read request, so a single call for `N` keys counts as `N` requests against the ordered data store [read limit](error-codes-and-limits.md#access-limits).

The following example reads three player scores in a single request, then loops through the keys and outputs each score that exists.

```lua
local DataStoreService = game:GetService("DataStoreService")

local playerScores = DataStoreService:GetOrderedDataStore("PlayerScores")
local keys = {"Player_123", "Player_456", "Player_789"}

local success, results = pcall(function()
	return playerScores:BatchGetAsync(keys)
end)
if success then
	for _, key in keys do
		local entry = results[key]
		if entry then
			print(key .. " : " .. tostring(entry.value))
		else
			print(key .. " has no saved entry")
		end
	end
end
```
