---
title: "Players"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Players.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Players.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Players
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e93036dc4a89568b8b3dd684a1b56f39db1bf3f08381a7d691f308dcbe4e0def
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Players

A service that contains presently connected [`Class.Player`](Player.md) objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

The [`Class.Players`](Players.md) service contains [`Class.Player`](Player.md) objects for presently
connected clients to a Roblox server. It also contains information about a
place's configuration. It can fetch information about players not connected to
the server, such as character appearances, friends, and avatar thumbnail.

## Properties

### Players.BanningEnabled

Enables or disables the three [`Class.Players`](Players.md) methods
([`BanAsync()`](Players.md),
[`UnbanAsync()`](Players.md), and
[`GetBanHistoryAsync()`](Players.md)) that constitute
the ban API. This property cannot be set through developer-facing Luau and
must be set in Studio through the Players properties window.

Enables or disables the three [`Class.Players`](Players.md) methods
([`BanAsync()`](Players.md),
[`UnbanAsync()`](Players.md), and
[`GetBanHistoryAsync()`](Players.md)) that constitute
the ban API. This property cannot be set through developer-facing Luau and
must be set in Studio through the Players properties window.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players, PluginOrOpenCloud

### Players.BubbleChat

Indicates whether or not bubble chat is enabled. It is set with the
[`Class.Players:SetChatStyle()`](Players.md) method.

This property indicates whether or not bubble chat is enabled. It is set
with the [`Class.Players:SetChatStyle()`](Players.md) method using the [`Enum.ChatStyle`](../enums/ChatStyle.md)
enum.

When this chat mode is enabled, the experience displays chats in the chat
user interface at the top-left corner of the screen.

There are two other chat modes, [`Class.Players.ClassicChat`](Players.md) and a chat
mode where both classic and bubble chat are enabled.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat, Players

### Players.CharacterAutoLoads

Indicates whether [`characters`](Player.md) will respawn
automatically.

This property indicates whether [`characters`](Player.md) will
respawn automatically. The default value is true.

If this property is disabled (false), player
[`characters`](Player.md) will not spawn until the
[`Class.Player:LoadCharacterAsync()`](Player.md) function is called for each
[`Class.Player`](Player.md), including when players join the experience.

This can be useful in experiences where players have finite lives, such as
competitive experiences in which players do not respawn until a round
ends.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **Code samples:** player-respawn-timer
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Players.ClassicChat

Indicates whether or not classic chat is enabled; set by the
[`Class.Players:SetChatStyle()`](Players.md) method.

Indicates whether or not classic chat is enabled. This property is set by
the [`Class.Players:SetChatStyle()`](Players.md) method using the [`Enum.ChatStyle`](../enums/ChatStyle.md) enum.

When this chat mode is enabled, the experience displays chats in a bubble
above the sender's head.

There are two other chat modes, [`Class.Players.BubbleChat`](Players.md) and a chat mode
where both classic and bubble chat are enabled.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat, Players

### Players.LocalPlayer

The [`Class.Player`](Player.md) that the [`Class.LocalScript`](LocalScript.md) is running for.

This read-only property refers to the [`Class.Player`](Player.md) whose client is
running the experience.

This property is only defined for [`LocalScripts`](LocalScript.md) and
[`ModuleScripts`](ModuleScript.md) required by them, since they run on the
client. For the server, on which [`Class.Script`](Script.md) objects run their code,
this property is `nil`.

- **Type:** `Player`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.localPlayer

- **Type:** `Player`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.Players.LocalPlayer`](Players.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.MaxPlayers

The maximum number of players that can be in a server.

This property determines the maximum number of players that can be in a
server. This property can only be set through a specific place's settings
on the [Creator Dashboard](https://create.roblox.com/dashboard/creations).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.NumPlayers

Returns the number of people in the server at the current time.

This property indicates the number of people in the server at the current
time. It is read only. Meaning it cannot be written to, only read.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated. Instead, of using this item, you should count the
number of players returned by [`Class.Players:GetPlayers()`](Players.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.numPlayers

Returns the number of people in the server at the current time.

This property indicates the number of people in the server at the current
time. It is read only. Meaning it cannot be written to, only read.

- **Type:** `int`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.Players.NumPlayers`](Players.md) which
has also been deprecated. Neither property should be used in new work.
Instead, you should count the number of players returned by
[`Class.Players:GetPlayers()`](Players.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.PreferredPlayers

The preferred number of players for a server.

This property indicates the number of players to which Roblox's matchmaker
will fill servers. This number will be less than the maximum number of
players ([`Class.Players.MaxPlayers`](Players.md)) supported by the experience.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Players.RespawnTime

Controls the amount of time taken for a players character to respawn.

This property controls the time, in seconds, it takes for a player to
respawn when [`Class.Players.CharacterAutoLoads`](Players.md) is true. It defaults to
5.0 seconds.

This is useful when you want to change how long it takes to respawn based
on the type of your experience but don't want to handle spawning players
individually.

Although this property can be set from within a [`Class.Script`](Script.md), you can
more easily set it directly on the [`Class.Players`](Players.md) object in Studio's
[Explorer](../../../studio/explorer.md) window.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Players.UseStrafingAnimations

Determines whether R15 character models play directional strafing and
backpedaling animations instead of always turning to face their direction
of movement.

When enabled, R15 character [`Humanoids`](Humanoid.md) play directional
locomotion animations, strafing sideways and backpedaling while keeping
their current facing direction instead of rotating to face whichever
direction they move. When disabled, characters turn to face their
direction of movement. Defaults to `false`.

This property cannot be set through developer-facing Luau and must be set
in Studio through the [`Class.Players`](Players.md) properties window.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players, PluginOrOpenCloud

## Methods

### Players:BanAsync

Bans users from your experience, with options to specify duration, reason,
whether the ban applies to the entire universe or just the current place,
and more. This method is enabled and disabled by the
[`Class.Players.BanningEnabled`](Players.md) property, which you can toggle in Studio.

The [`Class.Players:BanAsync()`](Players.md) method allows you to easily ban users who
violate your experience's guidelines. You can specify the ban duration,
enable the ban to propagate to suspected alternate accounts, enable the
ban to temporarily block the banned user's device from rejoining the
experience, and provide a message to the banned user in accordance with
the [Usage Guidelines](../../../players/index.md#ban-users). You should
also post your experience rules somewhere accessible to all users and
provide a way for them to appeal. This method is enabled and disabled by
the [`Class.Players.BanningEnabled`](Players.md) property, which you can toggle in
Studio.

###### Banning and Messaging

Banned users will be immediately evicted and prevented from rejoining your
experiences. They will be presented with an error modal displaying the
time left on their ban and your `DisplayReason`. Roblox's backend systems
will evict players across all servers from the place(s) that you specify.
`DisplayReason` can have a maximum length of 400 characters and is subject
to a text filter. For more information on acceptable modal text, see
[ban messaging](../../../players/index.md#message-guidelines).

###### Places and Universe

By default, bans extend to any place within that universe. To limit the
ban to only the place from which this API is called, configure
`ApplyToUniverse` to `false`. However, if a user is banned in the start
place of the universe, it effectively results in the user being excluded
from the entirety of the universe, irrespective of whether a universal ban
is in place or not.

###### Alternative Accounts

Users often play under multiple different accounts, known as alternate
accounts, which are sometimes used to circumvent account bans. To help you
keep banned users out, the default behavior of this API will propagate all
bans from the source account you banned to any of their suspected
alternate accounts. You can turn off ban propagations to alternate
accounts by configuring `ExcludeAltAccounts` to `true`.

###### Device Blocks

To help address disruptive users who circumvent alternate account
detection, set `ApplyDeviceBlock` to `true`. This blocks the banned user's
device from rejoining the experience for 24 hours after the ban is
applied.

###### Ban Duration

Not all transgressions are the same, so not all bans should be the same
length. This API lets you configure the duration of the ban, in seconds,
with the `Duration` field. To specify a permanent ban, set the field to
`-1`. You may also want to dynamically configure the ban duration based on
the user's ban history, which you can query for using
[`Class.Players:GetBanHistoryAsync()`](Players.md). For example, you may want to
consider the number of bans, the duration of previous bans, or build logic
off of the notes you save under `PrivateReason` which can be up to 1000
characters and are not text filtered. `PrivateReason` notes are never
shared with the client and can be considered safe from attackers.

###### Errors and Throttling

This method invokes an HTTP call to backend services which are subject to
throttling and may fail. If you're calling this API with more than one
[`UserId`](Player.md), this method will attempt to make the HTTP
call for each ID. It will then aggregate any error messages and join them
as a comma separated list. For example, if this method is invoked for five
users and requests for those with [`UserIds`](Player.md) 2 and 4
fail, the following error message appears:

`HTTP failure for UserId 2: Timedout, HTTP 504 (Service unavailable) failure for UserId 4: Service exception`

The message will always include `failure for UserId {}` if it is an HTTP
error.

###### Client-Side Requirement

Because of the risks associated with banning users, this method may only
be called on the backend experience server (client-side calls will result
in an error). You may test this API in Studio, during
[collaborative](../../../projects/collaboration.md) creation, or in a
[team test](../../../studio/testing-modes.md#collaborative-testing), but
the bans will not apply to production.

This API uses the
[User Restrictions Open Cloud API](/cloud/reference/UserRestriction). You
will be able to utilize these APIs to manage your bans in third party
applications.

- **Tags:** Yields
- **Code samples:** Players-Ban
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Consequences

**Parameters**

- `config` (`BanConfigType`) — - `UserIds` (required; array) — Array of [`UserIds`](Player.md)   of players to be banned. Max size is `50`. - `ApplyToUniverse` (optional; boolean) — Whether ban propagates to   all places within the experience universe. Default is `true`. - `Duration` (required; integer) — Duration of the ban, in seconds.   Permanent bans should have a value of `-1`. `0` and all other   negative values are invalid. - `DisplayReason` (required; string) — The message that will be   displayed to users when they attempt to and fail to join an   experience. Maximum string length is `400`. - `PrivateReason` (required; string) — Internal messaging that will be   returned when querying the user's ban history. Maximum string length   is `1000`. - `ExcludeAltAccounts` (optional; boolean) — When `true`, Roblox does   not attempt to ban alternate accounts. Default is `false`. - `ApplyDeviceBlock` (optional; boolean) — When `true`, Roblox will   block banned users' devices from rejoining the experience for 24   hours after the ban is applied. Default is `false`. The block can be   overridden by unbanning a user via a call to   [`Class.Players:UnbanAsync()`](Players.md). Note that unbanning a user through any   other method will not lift the device block.

**Returns**

- `()`

### Players:Chat

Makes the local player chat the given message.

This function makes the local player chat the given message. Since this
item is protected, attempting to use it in a [`Class.Script`](Script.md) or
[`Class.LocalScript`](LocalScript.md) will cause an error.

Instead, when creating a custom chat system, or a system that needs access
to the chat, you can use the [`Class.Chat`](Chat.md) service's [`Class.Chat:Chat()`](Chat.md)
function instead.

- **Code samples:** Players-Chat1
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `message` (`string`) — The message chatted.

**Returns**

- `()`

### Players:CreateHumanoidModelFromDescription

Returns a character [`Class.Model`](Model.md) equipped with everything specified in
the passed in [`Class.HumanoidDescription`](HumanoidDescription.md).

Returns a character [`Class.Model`](Model.md) equipped with everything specified in
the passed in [`Class.HumanoidDescription`](HumanoidDescription.md), and is R6 or R15 as specified
by `rigType`. This method has been superseded by
[`CreateHumanoidModelFromDescriptionAsync()`](Players.md),
which should be used in new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`CreateHumanoidModelFromDescriptionAsync()`](Players.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `description` (`HumanoidDescription`) — Specifies the appearance of the returned character.
- `rigType` (`HumanoidRigType`) — Specifies whether the returned character will be R6 or R15.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `Model` — A [`Class.Humanoid`](Humanoid.md) character [`Class.Model`](Model.md).

### Players:CreateHumanoidModelFromDescriptionAsync

Returns a character [`Class.Model`](Model.md) equipped with everything specified in
the passed in [`Class.HumanoidDescription`](HumanoidDescription.md). If
`HumanoidDescription.UseAvatarSettings` is set to true, Avatar Settings in
the experience will be applied to the returned model.

Returns a character [`Class.Model`](Model.md) equipped with everything specified in
the passed in [`Class.HumanoidDescription`](HumanoidDescription.md), and is R6 or R15 as specified
by `rigType`.

If the description's
[`UseAvatarSettings`](HumanoidDescription.md) is `true`,
avatar rules are also applied to the model: the description's
[`Class.AvatarRules`](AvatarRules.md) child if it has one, or the experience's
[Avatar Settings](../../../studio/avatar-settings.md) otherwise. If it's
`false`, no avatar rules are applied and any [`Class.AvatarRules`](AvatarRules.md) child is
ignored.

- **Tags:** Yields
- **Code samples:** create-humanoid-model-from-description
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `description` (`HumanoidDescription`) — Specifies the appearance of the returned character.
- `rigType` (`HumanoidRigType`) — Specifies whether the returned character will be R6 or R15.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `Model` — A [`Class.Humanoid`](Humanoid.md) character [`Class.Model`](Model.md).

### Players:CreateHumanoidModelFromUserId

Returns a character Model set-up with everything equipped to match the
avatar of the user specified by the passed in userId.

Returns a character [`Class.Model`](Model.md) set up with everything equipped to match
the avatar of the user specified by the passed in `userId`, including
whether that character is currently R6 or R15. This method has been
superseded by
[`CreateHumanoidModelFromUserIdAsync()`](Players.md),
which should be used in new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`CreateHumanoidModelFromUserIdAsync()`](Players.md).
- **Code samples:** create-humanoid-model-from-userid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The userId for a Roblox user. (The UserId is the number in the profile of the user e.g www.roblox.com/users/1/profile).

**Returns**

- `Model` — A Humanoid character Model.

### Players:CreateHumanoidModelFromUserIdAsync

Returns a character Model set-up with everything equipped to match the
avatar of the user specified by the passed in userId.

Returns a character Model set-up with everything equipped to match the
avatar of the user specified by the passed in userId. This includes
whether that character is currently R6 or R15.

- **Tags:** Yields
- **Code samples:** create-humanoid-model-from-userid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The userId for a Roblox user. (The UserId is the number in the profile of the user e.g www.roblox.com/users/1/profile).

**Returns**

- `Model` — A Humanoid character Model.

### Players:GetBanHistoryAsync

Retrieves the ban and unban history of any user within the experience's
universe. This method is enabled and disabled by the
[`Class.Players.BanningEnabled`](Players.md) property, which you can toggle in Studio.

Retrieves the ban and unban history of any user within the experience's
universe. This method returns a [`Class.BanHistoryPages`](BanHistoryPages.md) instance that
inherits from [`Class.Pages`](Pages.md). This method is enabled and disabled by the
[`Class.Players.BanningEnabled`](Players.md) property, which you can toggle in Studio.

This function call will only succeed on production servers and not on
client devices or in Studio.

This API uses the
[User Restrictions Open Cloud API](/cloud/reference/UserRestriction). You
will be able to utilize these APIs to manage your bans in third party
applications.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Consequences

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the player whose ban history to retrieve.

**Returns**

- `BanHistoryPages` — See [`Class.BanHistoryPages`](BanHistoryPages.md) for return reference.

### Players:GetCharacterAppearanceAsync

Returns a [`Class.Model`](Model.md) containing the assets which the player is wearing,
excluding gear.

This function returns a [`Class.Model`](Model.md) containing the assets which the
player is wearing, excluding gear.

If you prefer a Luau table of information about these assets instead of a
model, use [`Class.Players:GetCharacterAppearanceInfoAsync()`](Players.md).

This method behaves similar to [`Class.InsertService:LoadAsset()`](InsertService.md), and is
like using [`LoadAsset`](InsertService.md) on the asset
information returned by [`Class.Players:GetCharacterAppearanceInfoAsync()`](Players.md)
except faster.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **Code samples:** how-to-get-a-character-s-appearance
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the specified player.

**Returns**

- `Model` — A [`Class.Model`](Model.md) containing the assets the player is wearing, excluding gear.

### Players:GetCharacterAppearanceInfoAsync

Returns information about the character appearance of a given user.

This function returns information about a player's avatar on the Roblox
website in the form of a dictionary. It is not to be confused with
[`GetCharacterAppearanceAsync`](Players.md),
which actually loads the assets described by this method. You can use
[`Class.InsertService:LoadAsset()`](InsertService.md) to load the assets that are used in the
player's avatar. The structure of the returned dictionary is as follows:

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
  <tr>
    <td><code>assets</code></td>
    <td>table (see below)</td>
    <td>Describes the equipped assets (hats, body parts, etc)</td>
  </tr>
  <tr>
    <td><code>bodyColors</code></td>
    <td>table (see below)</td>
    <td>Describes the BrickColor values for each limb</td>
  </tr>
  <tr>
    <td><code>bodyColor3s</code></td>
    <td>table (see below)</td>
    <td>Describes the Color3 instance for each limb which may not match perfectly with bodyColors</td>
  </tr>
	<tr>
    <td><code>defaultPantsApplied</code></td>
    <td>bool</td>
    <td>Describes whether default pants are applied</td>
  </tr>
	<tr>
    <td><code>defaultShirtApplied</code></td>
    <td>bool</td>
    <td>Describes whether default shirt is applied</td>
  </tr>
  <tr>
    <td><code>emotes</code></td>
    <td>table (see below)</td>
    <td>Describes the equipped emote animations</td>
  </tr>
	<tr>
    <td><code>playerAvatarType</code></td>
    <td>string</td>
    <td>Either "R15" or "R6"</td>
  </tr>
	<tr>
    <td><code>scales</code></td>
    <td>table (see below)</td>
    <td>Describes various body scaling factors</td>
  </tr>
</table>

###### Assets Sub-Table

The `assets` table is an array of tables containing the following keys
that describe the assets currently equipped by the player:

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tr>
    <td><code>id</code></td>
    <td>number</td>
    <td>The asset ID of the equipped asset</td>
  </tr>
	<tr>
    <td><code>assetType</code></td>
    <td>table</td>
    <td>A table with <code>name</code> and <code>id</code> fields, each describing the kind of asset equipped ("Hat", "Face", etc.)</td>
  </tr>
	<tr>
    <td><code>name</code></td>
    <td>string</td>
    <td>The name of the equipped asset</td>
  </tr>
</table>

###### Scales Sub-Table

The `scales` table has the following keys, each a number corresponding to
one [`Class.Humanoid`](Humanoid.md) scaling property: `bodyType`, `head`, `height`,
`proportion`, `depth`, `width`.

###### Body Colors Sub-Table

The `bodyColors` table has the following keys, each a number corresponding
to a [`Datatype.BrickColor`](../datatypes/BrickColor.md) ID number which can be used with
[`Datatype.BrickColor.new(id)`](../datatypes/BrickColor.md): `leftArmColorId`, `torsoColorId`,
`rightArmColorId`, `headColorId`, `leftLegColorId`, `rightLegColorId`.

###### Example Return Value

The following is the dictionary returned for a player whose avatar uses a
package and wears several hats:

```lua
local appearanceInfo = {
	playerAvatarType = "R15",
	defaultPantsApplied = false,
	defaultShirtApplied = false,
	scales = {
		bodyType = 0,
		head = 1,
		height = 1.05,
		proportion = 0,
		depth = 0.92,
		width = 0.85,
	},
	bodyColors = {
		leftArmColorId = 1030,
		torsoColorId = 1001,
		rightArmColorId = 1030,
		headColorId = 1030,
		leftLegColorId = 1001,
		rightLegColorId = 1001,
	},
	assets = {
		{
			id = 1031492,
			assetType = {
				name = "Hat",
				id = 8,
			},
			name = "Striped Hat",
		},
		{
			id = 13062491,
			assetType = {
				name = "Face Accessory",
				id = 42,
			},
			name = "Vision Française ",
		},
		{
			id = 16598440,
			assetType = {
				name = "Neck Accessory",
				id = 43,
			},
			name = "Red Bow Tie",
		},
		{
			id = 28999228,
			assetType = {
				name = "Face",
				id = 18,
			},
			name = "Joyous Surprise",
		},
		{
			id = 86896488,
			assetType = {
				name = "Shirt",
				id = 11,
			},
			name = "Expensive Red Tuxedo Jacket",
		},
		{
			id = 86896502,
			assetType = {
				name = "Pants",
				id = 12,
			},
			name = "Expensive Red Tuxedo Pants",
		},
		{
			id = 376530220,
			assetType = {
				name = "Left Arm",
				id = 29,
			},
			name = "ROBLOX Boy Left Arm",
		},
		{
			id = 376531012,
			assetType = {
				name = "Right Arm",
				id = 28,
			},
			name = "ROBLOX Boy Right Arm",
		},
		{
			id = 376531300,
			assetType = {
				name = "Left Leg",
				id = 30,
			},
			name = "ROBLOX Boy Left Leg",
		},
		{
			id = 376531703,
			assetType = {
				name = "Right Leg",
				id = 31,
			},
			name = "ROBLOX Boy Right Leg",
		},
		{
			id = 376532000,
			assetType = {
				name = "Torso",
				id = 27,
			},
			name = "ROBLOX Boy Torso",
		},
	},
}
```

- **Tags:** Yields
- **Code samples:** Players-GetCharacterAppearanceInfoAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The \*_userId_ of the specified player.

**Returns**

- `Dictionary` — A dictionary containing information about the character appearance of a given user.

### Players:GetFriendsAsync

Returns a [`Class.FriendPages`](FriendPages.md) object which contains information for all of
the given player's friends.

The GetFriendsAsync [`Class.Players`](Players.md) function returns a [`Class.FriendPages`](FriendPages.md)
object which contains information for all of the given user's friends. The
items within the [`Class.FriendPages`](FriendPages.md) object are tables with the following
fields:

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tr>
		<td>Id</td>
		<td>int64</td>
		<td>The friend's UserId</td>
	</tr>
	<tr>
		<td>Username</td>
		<td>string</td>
		<td>The friend's username</td>
	</tr>
    <tr>
      <td>DisplayName</td>
      <td>string</td>
      <td>The <code>Class.Player.DisplayName|display name</code> of the friend.</td>
    </tr>
</table>

See the code samples for an easy way to iterate over all a player's
friends.

- **Tags:** Yields
- **Code samples:** print-roblox-friends
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Parameters**

- `userId` (`User`) — The user ID of the player being specified.

**Returns**

- `FriendPages` — A [`Class.FriendPages`](FriendPages.md) object containing information for all of the given user's friends.

### Players:GetHumanoidDescriptionFromOutfitId

Returns the HumanoidDescription for a specified outfit, which will be set
with the parts/colors/Animations etc of the outfit.

Returns the [`Class.HumanoidDescription`](HumanoidDescription.md) for the specified `outfitId`, set
with the parts, colors, animations, and other properties of the outfit. An
outfit can be one created by a user, or the outfit for a bundle created by
Roblox. This method has been superseded by
[`GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md),
which should be used in new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md).
- **Code samples:** get-humanoiddescription-from-outfitid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `outfitId` (`int64`) — The ID of the outfit for which the HumanoidDescription is sought.

**Returns**

- `HumanoidDescription` — HumanoidDescription initialized with the specification for the passed in outfitId.

### Players:GetHumanoidDescriptionFromOutfitIdAsync

Returns the HumanoidDescription for a specified outfit, which will be set
with the parts/colors/Animations etc of the outfit.

Returns the HumanoidDescription for a specified outfitId, which will be
set with the parts/colors/Animations etc of the outfit. An outfit can be
one created by a user, or it can be the outfit for a bundle created by
Roblox.

- **Tags:** Yields
- **Code samples:** get-humanoiddescription-from-outfitid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `outfitId` (`int64`) — The ID of the outfit for which the HumanoidDescription is sought.

**Returns**

- `HumanoidDescription` — HumanoidDescription initialized with the specification for the passed in outfitId.

### Players:GetHumanoidDescriptionFromUserId

Returns a HumanoidDescription which specifies everything equipped for the
avatar of the user specified by the passed in userId.

Returns a [`Class.HumanoidDescription`](HumanoidDescription.md) which specifies everything equipped
for the avatar of the user specified by the passed in `userId`, including
scales and body colors. This method has been superseded by
[`GetHumanoidDescriptionFromUserIdAsync()`](Players.md),
which should be used in new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetHumanoidDescriptionFromUserIdAsync()`](Players.md).
- **Code samples:** get-humanoiddescription-from-userid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `userId` (`User`) — The userId for a Roblox user. (The UserId is the number in the profile of the user e.g www.roblox.com/users/1/profile).

**Returns**

- `HumanoidDescription` — HumanoidDescription initialized with the passed in user's avatar specification.

### Players:GetHumanoidDescriptionFromUserIdAsync

Returns a HumanoidDescription which specifies everything equipped for the
avatar of the user specified by the passed in userId.

Returns a HumanoidDescription which specifies everything equipped for the
avatar of the user specified by the passed in userId. Also includes scales
and body colors.

- **Tags:** Yields
- **Code samples:** get-humanoiddescription-from-userid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `userId` (`User`) — The userId for a Roblox user. (The UserId is the number in the profile of the user e.g www.roblox.com/users/1/profile).

**Returns**

- `HumanoidDescription` — HumanoidDescription initialized with the passed in user's avatar specification.

### Players:GetNameFromUserIdAsync

Sends a query to the Roblox website for the username of an account with a
given [`UserId`](Player.md).

The GetNameFromUserIdAsync [`Class.Players`](Players.md) function will send a query to
the Roblox website asking what the username is of the account with the
given [`UserId`](Player.md).

This method errors if no account exists with the given UserId. If you
aren't certain such an account exists, it's recommended to wrap calls to
this function with [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md). In addition, you can
manually cache results to make future calls with the same UserId fast. See
the code samples to learn more.

- **Tags:** Yields
- **Code samples:** Name-From-UserId, Name-From-UserId-Cache
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the player being specified.

**Returns**

- `string` — The name of a user with the specified [`Class.Player.UserId`](Player.md).

### Players:GetPlayerByUserId

Returns the [`Class.Player`](Player.md) with the given [`UserId`](Player.md) if
they are in-experience.

This function searches each [`Class.Player`](Player.md) in [`Class.Players`](Players.md) for one
whose [`Class.Player.UserId`](Player.md) matches the given `userId`. If such a player
does not exist, it returns `nil`.

This method is useful in finding the purchaser of a developer product
using [`Class.MarketplaceService.ProcessReceipt`](MarketplaceService.md) which provides a table
that includes the purchaser's [`UserId`](Player.md) and not a
reference to the [`Class.Player`](Player.md) object itself. Most experiences will
require a reference to the player in order to grant products.

- **Code samples:** Players-GetPlayerByUserId1
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the player being specified.

**Returns**

- `Player` — The [`Class.Player`](Player.md) with the given [`Class.Player.UserId`](Player.md), or `nil` if no connected player has that UserId.

### Players:GetPlayerFromCharacter

Returns the [`Class.Player`](Player.md) whose [`Class.Player.Character`](Player.md) matches the
given instance, or `nil` if one cannot be found.

This function returns the [`Class.Player`](Player.md) associated with the given
[`Class.Player.Character`](Player.md), or `nil` if one cannot be found. It is
equivalent to the following function:

```lua
local function getPlayerFromCharacter(character)
	for _, player in game:GetService("Players"):GetPlayers() do
		if player.Character == character then
			return player
		end
	end
end
```

This method is often used when some event in player's character fires
(such as their [`Class.Humanoid`](Humanoid.md) [`dying`](Humanoid.md)). Such an
event might not directly reference the Player object, but this method
provides easy access. The inverse of this function can be described as
getting the Character of a Player. To do this, simply access the Character
property.

- **Code samples:** Players-GetPlayerFromCharacter1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players
- **simulationAccess:** true

**Parameters**

- `character` (`Model`) — A character instance that you want to get the player from.

**Returns**

- `Player` — The [`Class.Player`](Player.md) whose [`Class.Player.Character`](Player.md) matches the given model, or `nil` if one cannot be found.

### Players:GetPlayers

Returns a table of all presently connected [`Class.Player`](Player.md) objects.

This method returns a table of all presently connected [`Class.Player`](Player.md)
objects. It functions the same way [`Class.Instance:GetChildren()`](Instance.md) would
except that it only returns [`Class.Player`](Player.md) objects found under
[`Class.Players`](Players.md). When used with a `for` loop, it is useful for iterating
over all players in an experience.

```lua
local Players = game:GetService("Players")

for _, player in Players:GetPlayers() do
	print(player.Name)
end
```

Scripts that connect to [`Class.Players.PlayerAdded`](Players.md) are often trying to
process every Player that connects to the experience. This method is
useful for iterating over already-connected players that wouldn't fire
[`PlayerAdded`](Players.md). Using this method ensures that no
player is missed!

```lua
local Players = game:GetService("Players")

local function onPlayerAdded(player)
	print("Player: " .. player.Name)
end

for _, player in Players:GetPlayers() do
	onPlayerAdded(player)
end
Players.PlayerAdded:Connect(onPlayerAdded)
```

- **Code samples:** Give-Sparkles-to-Everyone
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Players

**Returns**

- `List<Player>` — A table containing all the players in the server.

### Players:getPlayers

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Players:GetPlayers()`](Players.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `List<Player>`

### Players:GetProfileConfigurationFromUserIdAsync

Returns the profile configuration of a user as a dictionary.

Returns the profile configuration of the user specified by the given
[`Class.Player.UserId`](Player.md) as a dictionary. The dictionary can include a
`BackgroundAssetId` field for the user's profile background asset ID and a
`FrameAssetId` field for the user's profile frame image asset ID.

Can only be called from the server and is throttled to a limited number of
requests per minute.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user whose profile configuration to retrieve.

**Returns**

- `ProfileConfiguration` — A dictionary containing the user's profile configuration, such as the background asset ID.

### Players:GetUserIdFromNameAsync

Sends a query to the Roblox website for the [`userId`](Player.md)
of an account with a given username.

This function will send a query to the Roblox website asking what the
[`Class.Player.UserId`](Player.md) is of the account with the given [`Class.Player`](Player.md)
name.

This method errors if no account exists with the given username. If you
aren't certain such an account exists, it's recommended to wrap calls to
this function with [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md). In addition, you can
manually cache results to quickly make future calls with the same
username. See the code samples to learn more.

- **Tags:** Yields
- **Code samples:** UserId-From-Name, UserId-From-Name-Cache
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userName` (`string`) — The username of the player being specified.

**Returns**

- `int64` — The [`Class.Player.UserId`](Player.md) of a user whose name is specified.

### Players:GetUserThumbnailAsync

Returns the content URL of a player thumbnail given the size and type, as
well as a boolean describing if the image is ready to use.

This function returns the content URL of an image of a player's avatar
given their [`UserId`](Player.md), the desired image size as a
[`Enum.ThumbnailSize`](../enums/ThumbnailSize.md) enum, and the desired type as a [`Enum.ThumbnailType`](../enums/ThumbnailType.md)
enum. It also returns a boolean describing if the image is ready to use.

Most often, this method is used with [`Class.ImageLabel.Image`](ImageLabel.md) or
[`Class.Decal.Texture`](Decal.md) to display user avatar pictures in an experience.

- **Tags:** Yields
- **Code samples:** display-player-thumbnail
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the player being specified.
- `thumbnailType` (`ThumbnailType`) — A [`Enum.ThumbnailType`](../enums/ThumbnailType.md) describing the type of thumbnail.
- `thumbnailSize` (`ThumbnailSize`) — A [`Enum.ThumbnailSize`](../enums/ThumbnailSize.md) specifying the size of the thumbnail.

**Returns**

- `Tuple` — A tuple containing the content URL of a user thumbnail based on the specified parameters, and a bool describing if the image is ready to be used or not.

### Players:playerFromCharacter

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of
[`Class.Players:GetPlayerFromCharacter()`](Players.md) which should be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `character` (`Model`)

**Returns**

- `Player`

### Players:players

Returns a list of players in an experience.

This function was once used to return a list of players in an experience,
but has since been deprecated in favor of [`Class.Players:GetPlayers()`](Players.md)

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.Players:GetPlayers()`](Players.md) which should
be used in all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `List<Player>`

### Players:SetChatStyle

Sets whether BubbleChat and ClassicChat are being used, and tells TeamChat
and [`Class.Chat`](Chat.md) what to do.

This function sets whether BubbleChat and ClassicChat are being used, and
tells TeamChat and Chat what to do using the [`Enum.ChatStyle`](../enums/ChatStyle.md) enum. Since
this item is protected, attempting to use it in a [`Class.Script`](Script.md) or
[`Class.LocalScript`](LocalScript.md) will cause an error.

This function is used internally when the chat mode is set by the
experience.

- **Code samples:** setting-a-player-s-chat-style
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `style` (`ChatStyle`, default `Classic`) — The specified chat style being set.

**Returns**

- `()`

### Players:TeamChat

Makes the local player chat the given message, which will only be viewable
by users on the same team.

This function makes the [`Class.Players.LocalPlayer`](Players.md) chat the given
message, which will only be viewable by users on the same team. Since this
item is protected, attempting to use it in a [`Class.Script`](Script.md) or
[`Class.LocalScript`](LocalScript.md) will cause an error.

This function is used internally when the [`Class.Players.LocalPlayer`](Players.md)
sends a message to their team.

- **Code samples:** sending-team-chat
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `message` (`string`) — The message being chatted.

**Returns**

- `()`

### Players:UnbanAsync

Unbans players banned from [`Class.Players:BanAsync()`](Players.md) or the User
Restrictions Open Cloud API. This method is enabled and disabled by the
[`Class.Players.BanningEnabled`](Players.md) property, which you can toggle in Studio.

Unbans players banned from [`Class.Players:BanAsync()`](Players.md) or the
[User Restrictions Open Cloud API](/cloud/reference/UserRestriction). This
method is enabled and disabled by the [`Class.Players.BanningEnabled`](Players.md)
property, which you can toggle in Studio.

Like [`Class.Players:BanAsync()`](Players.md), this method takes in a `config`
dictionary that will let you bulk unban users. This configures the users
that are unbanned and the scope from which they are unbanned from.

Unbans will only take effect on bans with the same `ApplyToUniverse`
scope. For example, an unban with `ApplyToUniverse` set to `true` will not
invalidate a previous ban with `ApplyToUniverse` set to `false`. In other
words, a universe level unban will not invalidate a place level ban. The
opposite also holds true.

For the case where a user's device may be blocked by a ban where
`ApplyDeviceBlock` was set to `true`, an unban applied by this method will
override the device block for the unbanned player. Please note that
unbanning a user through any other method, such as the Open Cloud API or
the Creator Hub, will not lift the device block.

This method invokes a HTTP call to backend services, which are throttled
and may fail. If you are calling this API with multiple UserIds, this
method will attempt to make this HTTP call for each UserId. It will then
aggregate any error messages and join them as a comma separated list. For
example, if this method is invoked for five `UserIds`: `{1, 2, 3, 4, 5}`
and requests for users 2 and 4 fail then the following error message
appears:
`HTTP failure for UserId 2: Timedout, HTTP 504 (Service unavailable) failure for UserId 4: Service exception.`
The message will always include `failure for UserId {}` if it is an HTTP
error. It is undefined behavior if you pass in both valid and invalid
UserIds, i.e. a `UserId` that is not a positive number, as some network
requests may succeed before all input is validated.

Because of the risks associated with banning users, this method may only
be called on the backend server. Client side calls will result in an
error. You may test this API in Studio, Team Create, and Team Test, but
the bans will not apply to production. This function call will only
attempt ban requests on production servers and not in Studio testing.
However, all input validation steps will still work in Studio.

This API uses the
[User Restrictions Open Cloud API](/cloud/reference/UserRestriction). You
will be able to utilize these APIs to manage your bans in third party
applications.

- **Tags:** Yields
- **Code samples:** Players-Unban
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Consequences

**Parameters**

- `config` (`UnbanConfigType`) — <table><thead> <tr>   <th>Name</th>   <th>Type</th>   <th>Description</th> </tr></thead> <tbody>   <tr>     <td><code>UserIds</code></td>     <td>array</td>     <td>UserIDs to be force allowed into the experience(s). <br /> <br />Max size is <code>50</code>.</td>   </tr>   <tr>     <td><code>ApplyToUniverse</code></td>     <td>boolean</td>     <td>Propagates the unban to all places within this universe.<br /></td>   </tr> </tbody> </table>

**Returns**

- `()`

## Events

### Players.PlayerAdded

Fires when a player enters the experience.

This event fires when a player enters the experience, such as loading the
player's saved [`Class.GlobalDataStore`](GlobalDataStore.md) data.

This can be used alongside the [`Class.Players.PlayerRemoving`](Players.md) event, which
fires when a player is about to leave the experience. For instance, if you
would like print a message every time a new player joins or leaves:

```lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	print(player.Name .. " joined the experience!")
end)

Players.PlayerRemoving:Connect(function(player, reason)
	print(player.Name .. " left the experience! Reason: " .. tostring(exitReason))
end)
```

If you want to track when a player's character is added or removed from
the experience, such as when a player respawns or dies, you can use the
[`Class.Player.CharacterAdded`](Player.md) and [`Class.Player.CharacterRemoving`](Player.md)
functions.

Note that this event does not work as expected in a solo playtest mode
because the player is created before scripts run that connect to
[`PlayerAdded`](Players.md). To handle this case, as well as
cases in which the script is added into the experience after a player
enters, create an `onPlayerAdded()` function that you can call to handle a
player's entrance.

- **Code samples:** Players-PlayerAdded1
- **security:** None
- **capabilities:** Players

**Parameters**

- `player` (`Player`) — An instance of the player that joined the experience.

### Players.PlayerMembershipChanged

Fires when the experience server recognizes that a player's membership has
changed.

This event fires when the experience server recognizes that a player's
membership has changed. Note, however, that the server will only attempt
to check and update the membership **after** the Premium modal has been
closed. Thus, to account for cases where the user purchases Premium
**outside** of the experience while playing, you must still prompt them to
purchase Premium; this will then show a message telling them they're
already upgraded and, once they close the modal, the server will update
their membership and trigger this event.

To learn more about and incorporating Premium into your experience and
monetizing with the engagement-based payouts system, see
[Engagement-Based Payouts](../../../production/monetization/engagement-based-payouts.md).

See also:

- [`Class.MarketplaceService:PromptPremiumPurchase()`](MarketplaceService.md), used to prompt a
  user to purchase Premium
- [`Class.MarketplaceService.PromptPremiumPurchaseFinished`](MarketplaceService.md), fires when the
  Premium purchase UI closes

- **Code samples:** handling-premium-membership-changes
- **security:** None
- **capabilities:** Players

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose membership has changed.

### Players.PlayerRemoving

Fires when a player is about to leave the experience.

This event fires right before a [`Class.Player`](Player.md) leaves the experience,
before [`ChildRemoved`](Instance.md) fires on
[`Class.Players`](Players.md), and behaves somewhat similarly to
[`Class.Instance.DescendantRemoving`](Instance.md). Since it fires before the actual
removal of a [`Class.Player`](Player.md), this event is useful for storing player data
using a [`Class.GlobalDataStore`](GlobalDataStore.md).

This can be used alongside the [`Class.Player.PlayerAdded`](Player.md) event, which
fires when a player joins the experience. For instance, to print a message
every time a new player joins or leaves:

```lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	print(player.Name .. " joined the experience!")
end)

Players.PlayerRemoving:Connect(function(player, exitReason)
	print(player.Name .. " left the experience! - Reason: " .. tostring(exitReason))
end)
```

If you want to track when a player's character is added or removed from
the experience, such as when a player respawns or dies, you can use the
[`Class.Player.CharacterAdded`](Player.md) and [`Class.Player.CharacterRemoving`](Player.md)
functions.

- **Code samples:** Players-PlayerRemoving1
- **security:** None
- **capabilities:** Players

**Parameters**

- `player` (`Player`) — An instance of the player that is leaving.
- `reason` (`PlayerExitReason`) — Enum.PlayerExitReason in attempt to inform why.

### Players.UserSubscriptionStatusChanged

Fires when the experience server recognizes that the user's status for a
certain subscription has changed.

This event fires when the experience server recognizes that the user's
status for a certain subscription has changed. Note that the server only
attempts to check and update the status **after** the Subscription
Purchase modal has been closed. To account for cases in which the user
purchases the subscription **outside** of the experience while playing,
you must still prompt them to purchase the subscription; the prompt shows
a message telling the user they're already subscribed, and after they
close the modal, the server updates their subscription status and triggers
this event.

Note that only server scripts receive this event.

- **security:** None
- **capabilities:** Players, Monetization

**Parameters**

- `user` (`Player`) — User whose subscription status has changed.
- `subscriptionId` (`string`) — The ID of the subscription with a status change.
