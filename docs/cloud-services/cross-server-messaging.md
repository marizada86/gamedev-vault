---
title: Cross-server messaging
description: Cross-server messaging enables you to communicate with other servers or client instances of your game.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/cloud-services/cross-server-messaging.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/cloud-services/cross-server-messaging.md
vault_page_url: https://create.roblox.com/docs/en-us/cloud-services/cross-server-messaging
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7cda7034a96af824210d142eb2e73ad3ffd77a9c559166bf5e1a865c455495d0
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Cross-server messaging

Normally, the code within a game can only affect the server or clients that it's running on, but there may be situations where you want different servers to communicate with each other, including:

- **Global Announcements** &mdash; Send announcements such as "A user found a special item!" to all the game's servers.
- **Real-Time Server Browser** &mdash; Compile a list of all the game's servers and who is in them (updated every minute) and display the list on a maximum of 20 servers.

You can support cross-server messaging in your game using [`Class.MessagingService`](../reference/engine/classes/MessagingService.md). You can also use the [Teleportation Playground](https://www.roblox.com/games/3112653247/Teleportation-Playground) sample game to see how cross‑server messaging works before you implement it. Lastly, see [here](../cloud/guides/usage-messaging.md) to explore cross‑server communication using external tools.

## Cross-server messaging setup

To enable cross-server messaging, you must set up a **topic** which is a customized message channel that's accessible from multiple servers. After you create a topic, you can [subscribe users](#subscribe-users-to-receive-messages) to the topic to receive messages and enable [publishing messages](#publish-messages) to the topic.

### Subscribe users to receive messages

Use [`Class.MessagingService:SubscribeAsync()`](../reference/engine/classes/MessagingService.md) to subscribe users to a topic and specify a callback function that detects messages publishing to that topic. For example, the following code sample subscribes all users to a **FriendServerEvent** topic that receives messages when any user is teleported to a different server.

```lua
local MessagingService = game:GetService("MessagingService")
local Players = game:GetService("Players")

local MESSAGING_TOPIC = "FriendServerEvent"

Players.PlayerAdded:Connect(function(player)
	-- Subscribe to the topic
	local subscribeSuccess, subscribeConnection = pcall(function()
		return MessagingService:SubscribeAsync(MESSAGING_TOPIC, function(message)
			print(message.Data)
		end)
	end)
	if subscribeSuccess then
		-- Unsubscribe from topic upon player ancestry change
		player.AncestryChanged:Connect(function()
			subscribeConnection:Disconnect()
		end)
	end
end)
```

### Publish messages

Use [`Class.MessagingService:PublishAsync()`](../reference/engine/classes/MessagingService.md) to match a specific topic and publish a message to it. For example, the following code sample uses [`PublishAsync()`](../reference/engine/classes/MessagingService.md) to notify all users when a user joins a new server, including the [`Class.Player.Name`](../reference/engine/classes/Player.md) representing the user's display name and the [`JobId`](../reference/engine/classes/DataModel.md), a unique identifier for the running game server instance.

```lua
local MessagingService = game:GetService("MessagingService")
local Players = game:GetService("Players")

local MESSAGING_TOPIC = "FriendServerEvent"

Players.PlayerAdded:Connect(function(player)
	-- Publish to topic
	local publishSuccess, publishResult = pcall(function()
		local message = player.Name .. " joined server with 'JobId' of " .. game.JobId
		MessagingService:PublishAsync(MESSAGING_TOPIC, message)
	end)
	if not publishSuccess then
		print(publishResult)
	end
end)
```
