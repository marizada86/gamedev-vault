---
title: "StarterGear"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StarterGear.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StarterGear.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StarterGear
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05aec2784f7f08c83106a40d595aeb1de00e8072c48b8517eb3eb5c02eda37d7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StarterGear

If the game allows gear, `StarterGear` is a container automatically inserted
into each [`Class.Player`](Player.md) object when the player joins the game. Whenever the
player's character spawns, the contents of that player's `StarterGear` are
copied into the player's [`Class.Backpack`](Backpack.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

When a player spawns, the contents of that player's `StarterGear` is copied
into the player's [`Class.Backpack`](Backpack.md). Additionally, if the game allows gear, all
of the appropriate gear [`Tools`](Tool.md) that the player owns are inserted
into that player's `StarterGear`.

Unlike [`Class.StarterPack`](StarterPack.md), `StarterGear` isn't a service but rather a child
of each [`Class.Player`](Player.md) object, so its contents are player‑specific. Whether or
not gear can be permitted is determined in a place's **Permissions** settings.
You can enable gear by its genre or choose specific types to allow. To disable
gear, ensure all the gear types are unselected.

Listening to the [`Class.Players.PlayerAdded`](Players.md) event from a server
[`Class.Script`](Script.md) is useful for accessing `StarterGear`:

```lua
local Players = game:GetService("Players")

local toolPrefab = Instance.new("Tool")
toolPrefab.Name = "Example Tool"

local function onPlayerAdded(player)
	-- Wait for StarterGear to be added
	local starterGear = player:WaitForChild("StarterGear")
	-- Clone prefab tool to StarterGear
	local toolClone = toolPrefab:Clone()
	toolClone.Parent = starterGear
end

Players.PlayerAdded:Connect(onPlayerAdded)
```

###### Gameplay Considerations

Always test experiences after adding gear to them to check that users can't
easily abuse them there. Gear may include [`Class.Script`](Script.md) objects which allow
the player to perform actions that you might not consider; for example,
navigational gear might allow the player to access a part of the map that you
don't want them to, and weapon gear may allow the holder to damage other
players, possibly without retribution or retaliation.
