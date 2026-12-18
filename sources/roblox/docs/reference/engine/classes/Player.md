---
title: "Player"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Player.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Player.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Player
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85c64fd63aa780eadb35af3cc0b61e57a51e5d45bffaf41b568bc9e370d2ead6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Player

An object that represents a presently connected client to the experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

A `Player` object is a client that is currently connected. These objects are
added to the [`Class.Players`](Players.md) service when a new player connects, then removed
when they eventually disconnect from the server.

The [`Class.Instance.Name`](Instance.md) property reflects the player's username. When saving
information about a player, you should use their [`UserId`](Player.md)
since it is possible that a player can change their username.

There are several similar methods in the [`Class.Players`](Players.md) service for working
with Player objects. Use these over their respective [`Class.Instance`](Instance.md) methods:

- You can get a table of current `Player` objects using
  [`Class.Players:GetPlayers()`](Players.md); again, use this instead of
  [`Class.Instance:GetChildren()`](Instance.md).
- To detect the addition of `Player` objects, it is recommended to use the
  [`Class.Players.PlayerAdded`](Players.md) event (instead of [`Class.Instance.ChildAdded`](Instance.md) on
  the [`Class.Players`](Players.md) service).
- Similarly, you can detect the removal of `Player` objects using
  [`Class.Players.PlayerRemoving`](Players.md), which fires just **before** the `Player` is
  removed (instead of [`Class.Instance.ChildRemoved`](Instance.md) which fires after). This
  is important if you are saving information about the player that might be
  removed or cleaned up on removal.

## Properties

### Player.AccountAge

Describes the player's account age in days.

This property describes how long ago a player's account was registered in
days. It is set using the [`SetAccountAge()`](Player.md)
method, which cannot be accessed by scripts.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.AgeChecked

Indicates whether the player has completed an age verification check.

This read-only property holds an [`Enum.AgeCheckStatus`](../enums/AgeCheckStatus.md) value indicating
whether the player has completed age verification. The default value is
[`Enum.AgeCheckStatus.Unchecked`](../enums/AgeCheckStatus.md). It transitions to
[`Enum.AgeCheckStatus.Checked`](../enums/AgeCheckStatus.md) when the player passes age verification
through the [`Class.Player:PromptAgeCheck()`](Player.md) flow.

This property is set by the server and cannot be changed by scripts.

- **Type:** `AgeCheckStatus`
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.AutoJumpEnabled

Determines whether the character of a player using a mobile device will
automatically jump upon hitting an obstacle.

This property determines whether the [`Character`](Player.md) of
a [`Class.Player`](Player.md) using a mobile device will automatically jump when they
hit an obstacle. This can make levels more navigable while on a mobile
device.

When the player joins the experience, the
[`Class.StarterPlayer.AutoJumpEnabled`](StarterPlayer.md) value determines the initial state
of this property. Then, this property determines the value of the
[`Class.Humanoid.AutoJumpEnabled`](Humanoid.md) property of the
[`Character`](Player.md) on spawn. In other words, it is
possible to set the auto-jump behavior on a per-character, per-player, and
per-experience basis using these three properties.

- **Type:** `boolean`
- **Code samples:** Auto-Jump-Toggle
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CameraMaxZoomDistance

The maximum distance the player's camera is allowed to zoom out.

This property sets the maximum distance the player's camera is allowed to
zoom out, in studs.

The default value of this property is set by
[`Class.StarterPlayer.CameraMaxZoomDistance`](StarterPlayer.md). If this value is set to a
lower value than
[`CameraMinZoomDistance`](Player.md), it will be
increased to [`CameraMinZoomDistance`](Player.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CameraMinZoomDistance

The minimum distance the player's camera is allowed to zoom in.

This property sets the minimum distance the player's camera is allowed to
zoom in, in studs.

The default value of this property is set by
[`Class.StarterPlayer.CameraMinZoomDistance`](StarterPlayer.md). If this value is set to a
higher value than
[`CameraMaxZoomDistance`](Player.md), it will be
decreased to [`CameraMaxZoomDistance`](Player.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CameraMode

Changes the camera's mode to either first or third person.

This property sets the player's camera mode, defaulting to third person.

###### Third Person

In the default third person mode ([`Enum.CameraMode.Classic`](../enums/CameraMode.md)), the
character can be seen in the camera. While in this mode, the default
behavior is:

- Players can right-click and drag (mouse), tap and drag (mobile), use the
  secondary thumbstick (gamepad), or press the left/right arrows
  (keyboard) to rotate the camera around their character.
- When a player moves their character, it faces in the corresponding
  movement direction.
- Players can zoom in and out freely, even to first person on full zoom
  in.

###### First Person

In first person mode ([`Enum.CameraMode.LockFirstPerson`](../enums/CameraMode.md)), the player's
camera is zoomed all the way in. Unless there is a visible GUI present
with the [`Class.GuiButton.Modal`](GuiButton.md) property set to `true`, moving the mouse,
tap-dragging on mobile, or using the secondary thumbstick on a gamepad
will rotate the camera around the character.

- **Type:** `CameraMode`
- **Code samples:** playing-in-first-person
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CanLoadCharacterAppearance

Determines whether the character's appearance will be loaded when the
player spawns. If `false`, the player will spawn with a default
appearance.

This property determines whether the character's appearance will be loaded
when the player spawns. The default value of this property is set by
[`Class.StarterPlayer.LoadPlayerAppearance`](StarterPlayer.md).

- If `true`, the character will load the appearance of the player
  corresponding to the player's
  [`CharacterAppearanceId`](Player.md).

- If `false`, the player will spawn with a default appearance.

Attempting to set the property after the character has spawned will not
change the character; you must call
[`LoadCharacterAsync()`](Player.md) to load the new
appearance.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.Character

A [`Class.Model`](Model.md) controlled by the player that contains a [`Class.Humanoid`](Humanoid.md),
body parts, scripts, and other objects.

This property contains a reference to a [`Class.Model`](Model.md) containing a
[`Class.Humanoid`](Humanoid.md), body parts, scripts, and other objects required for
simulating the player's avatar in-experience. The model is parented to the
[`Class.Workspace`](Workspace.md) but it may be moved. It is automatically loaded when
[`Class.Players.CharacterAutoLoads`](Players.md) is `true` and it can be manually loaded
otherwise using [`LoadCharacterAsync()`](Player.md).

Initially this property is `nil` and it is set when the player's character
first spawns. Use the [`CharacterAdded`](Player.md) event
to detect when a player's character properly loads, and the
[`CharacterRemoving`](Player.md) event to detect when
the character is about to despawn. Avoid using
[`Class.Object:GetPropertyChangedSignal()`](Object.md) on this property.

Note that [`LocalScripts`](LocalScript.md) that are cloned from
[`Class.StarterGui`](StarterGui.md) or [`Class.StarterPack`](StarterPack.md) into a player's
[`Class.PlayerGui`](PlayerGui.md) or [`Class.Backpack`](Backpack.md) respectively are often run before
the old character model is replaced, so [`Class.Player.Character`](Player.md) may refer
to the old model whose [`Parent`](Instance.md) property is `nil`.
Therefore, in a [`Class.LocalScript`](LocalScript.md) under [`Class.StarterGui`](StarterGui.md) or
[`Class.StarterPack`](StarterPack.md), it is advisable to make sure the parent of
`Character` is not `nil` before using it, for example:

- **Type:** `Model`
- **Code samples:** Player-Character
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CharacterAppearance

The URL of the asset containing the character's appearance, clothing, and
gear.

This property indicates the URL of the asset containing the character's
appearance, clothing, and gear. It is automatically set by Roblox to load
your avatar's appearance when you join an experience.

Attempting to set the property after the character has spawned will not
change the character, you must call
[`LoadCharacterAsync()`](Player.md) to load the new
appearance.

- **Type:** `string`
- **Tags:** NotBrowsable, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.CharacterAppearanceId

Determines the user ID of the account whose character appearance is used
for a player's [`Character`](Player.md).

This property determines the user ID of the account whose character
appearance is used for a player's [`Character`](Player.md). By
default, this property is the [`UserId`](Player.md), which uses the
player's avatar as they have created it on Roblox.

Changing this property to the user ID of another account will cause the
player to spawn with that account's appearance.

You can also toggle whether or not a player's character appearance is
loaded in experience by changing the
[`Class.StarterPlayer.LoadCharacterAppearance`](StarterPlayer.md) property.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DataComplexity

The total amount of data currently being stored in the player's cache on
the current place.

This property was once used by an ancient data persistence method to
indicate the total amount of data currently being stored in the player's
cache on the current place.

###### Notes

- Booleans and numbers cost 1 data complexity unit.
- Strings cost their length divided by 100 in data complexity units.
- Instances cost their DataCost in data complexity units.
- Saving the default value (0 for numbers, false for booleans, "" for
  strings and `nil` for Instances) removes the key from the DataComplexity
  count.
- If, when using the SaveBoolean, SaveString, SaveNumber or SaveInstance
  functions, the DataComplexity for the player goes over the limit
  (currently 45000 units, defined by DataComplexityLimit), the function
  throws an error, the value is not saved, and any previous value of the
  key that was being saved to is deleted.

- **Type:** `int`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.DataReady

Indicates when the player's data is available to load.

This property was once used by an ancient data persistence method to
indicate when the player's data is available to load. Becomes true when
data is available.

- **Type:** `boolean`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.DevCameraOcclusionMode

Sets how the default camera handles objects between the camera and the
player.

Defines how the default camera scripts handle objects between the camera
and the camera subject. Set by
[`Class.StarterPlayer.DevCameraOcclusionMode`](StarterPlayer.md) and can't be changed for
individual players.

The default value is [`Zoom`](../enums/DevCameraOcclusionMode.md). See
[`Enum.DevCameraOcclusionMode`](../enums/DevCameraOcclusionMode.md) for a list of available modes.

- **Type:** `DevCameraOcclusionMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DevComputerCameraMode

Determines player's camera movement mode when using a device with a mouse
and keyboard.

This property determines the manner in which a player moves their camera
when using a device with a mouse and keyboard. This property cannot be set
using a [`Class.LocalScript`](LocalScript.md) (it must be set on the server using a
[`Class.Script`](Script.md)).

The default value of this property is determined by
[`Class.StarterPlayer.DevComputerCameraMovementMode`](StarterPlayer.md).

This property doesn't affect players using a
[`TouchEnabled`](UserInputService.md) device. See
[`DevTouchCameraMode`](Player.md) instead.

- **Type:** `DevComputerCameraMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DevComputerMovementMode

Determines player's character movement mode when using a device with a
mouse and keyboard.

This property determines the manner in which a player moves their
character when using a device with a mouse and keyboard. This property
cannot be set using a [`Class.LocalScript`](LocalScript.md) (it must be set on the server
using a [`Class.Script`](Script.md)).

The default value of this property is determined by
[`Class.StarterPlayer.DevComputerMovementMode`](StarterPlayer.md).

This property doesn't affect players using a
[`TouchEnabled`](UserInputService.md) device. See
[`DevTouchMovementMode`](Player.md) instead.

- **Type:** `DevComputerMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DevEnableMouseLock

Determines if the player can toggle mouse lock.

This property determines if a player is able to toggle mouse lock by
pressing <kbd>Shift</kbd>. A player can disable the mouse lock switch in
the experience's settings during play. By default, this property is set to
the value of [`Class.StarterPlayer.EnableMouseLockOption`](StarterPlayer.md). This can be set
server-side during runtime by using a [`Class.Script`](Script.md). It can not be set
client-side.

When mouse lock is enabled, the player's cursor is locked to the center of
the screen. Moving the mouse will orbit the camera around the player's
[`Character`](Player.md), and the character will face the same
direction as the [`Class.Camera`](Camera.md). It also offsets the camera view just over
the right shoulder of the player's character.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DeviceTrustLevel

The trust level of the player's device.

This read-only property holds the [`Enum.PlayerDeviceTrustLevel`](../enums/PlayerDeviceTrustLevel.md) of the
player's device, as outlined in
[device trust](../../../scripting/security/device-trust.md). Use it on the
server to restrict sensitive features, such as trading or ranked play, to
players on trusted devices.

Every player starts at [`Enum.PlayerDeviceTrustLevel.Pending`](../enums/PlayerDeviceTrustLevel.md) and the
property changes once when the trust level becomes available. This happens
after [`Class.Players.PlayerAdded`](Players.md) fires and before
[`Class.IntegrityService.EvaluatePlayerDeviceTrust`](IntegrityService.md) is called. If Roblox
can't finish checking a device, the property might stay at
[`Pending`](../enums/PlayerDeviceTrustLevel.md) for the whole session.
Roblox doesn't check devices in Studio, so the property always stays at
[`Pending`](../enums/PlayerDeviceTrustLevel.md) during playtests, a level
which should never be trusted enough for sensitive features.

Only the server and the player's own client can read the player's trust
level. Every other client sees
[`Pending`](../enums/PlayerDeviceTrustLevel.md), so make trust decisions on
the server.

The device trust level describes the player's device, not the player or
their account. **It doesn't tell you whether a player is cheating.** For
code samples, see
[device trust](../../../scripting/security/device-trust.md).

- **Type:** `PlayerDeviceTrustLevel`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players, Consequences

### Player.DevTouchCameraMode

Determines player's camera movement mode when using a touch-enabled
device.

This property determines the manner in which a player moves their camera
when using a [`TouchEnabled`](UserInputService.md) device.
This property cannot be set using a [`Class.LocalScript`](LocalScript.md) (it must be set on
the server using a [`Class.Script`](Script.md)).

The default value of this property is determined by
[`Class.StarterPlayer.DevTouchCameraMovementMode`](StarterPlayer.md).

This property doesn't affect players who aren't using a
[`TouchEnabled`](UserInputService.md) device. See
[`DevComputerCameraMode`](Player.md) instead.

- **Type:** `DevTouchCameraMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DevTouchMovementMode

Determines player's character movement mode when using a touch-enabled
device.

This property determines the manner in which a player moves their
character when using a [`TouchEnabled`](UserInputService.md)
device. This property cannot be set using a [`Class.LocalScript`](LocalScript.md) (it must
be set on the server using a [`Class.Script`](Script.md)).

The default value of this property is determined by
[`Class.StarterPlayer.DevTouchMovementMode`](StarterPlayer.md).

This property doesn't affect players who aren't using a
[`TouchEnabled`](UserInputService.md) device. See
[`DevComputerMovementMode`](Player.md) instead.

- **Type:** `DevTouchMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.DisplayName

The display name of the authenticated user associated with the
[`Class.Player`](Player.md).

This property contains the display name of the authenticated user
associated with the [`Class.Player`](Player.md) object. Unlike
[`UserId`](Player.md), display names are non-unique names a player
displays to others.

###### Usage Notes

- Since display names are non-unique, it's possible for two players in a
  single instance to have identical names. If you need a globally unique
  identifier for a player, use [`UserId`](Player.md) instead.

- Characters generated with
  [`LoadCharacterAsync()`](Player.md) or by the
  Roblox engine will have their [`Class.Humanoid.DisplayName`](Humanoid.md) property
  assigned to the [`Class.Player.DisplayName`](Player.md) property.

- Display names may have unicode characters in the string. See
  [`UTF-8`](../libraries/utf8.md) for more information on how to work with strings
  with unicode characters.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.FollowUserId

Describes the user ID of the player who was followed into an experience by
a player.

This property contains the [`UserId`](Player.md) of the user that a
player followed into the experience, or `0` if the player did not follow
anyone in. This property is useful for alerting players who have been
followed by another player into the experience.

You can get the name of the player followed using this user ID and the
[`Class.Players:GetNameFromUserIdAsync()`](Players.md) method.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Followed-Alert
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Players

### Player.FrustumStreaming

Controls the engine's instance streaming behavior for the player's camera
view.

This property controls the engine's instance streaming behavior for the
camera view of the given player. [`Enabled`](../enums/FrustumStreamingMode.md) means
the player will always stream their camera view.
[`Automatic`](../enums/FrustumStreamingMode.md) means the engine will decide to
stream the camera view based on the player's capability (based on the
bandwidth, device memory, etc.) and gameplay suitability.
[`Disabled`](../enums/FrustumStreamingMode.md) means the player will never stream
their camera view. [`Default`](../enums/FrustumStreamingMode.md) currently behaves
the same as [`Disabled`](../enums/FrustumStreamingMode.md).

- **Type:** `FrustumStreamingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.GameplayPaused

Whether player client-side gameplay is currently paused.

This property indicates if the player is currently in a pause state in a
place with [`StreamingEnabled`](Workspace.md) activated.
It is set on the client but replicated to the server.

###### See Also

- [`Class.Workspace.StreamingEnabled`](Workspace.md) which controls whether content
  streaming is enabled
- [`Class.Workspace.StreamingIntegrityMode`](Workspace.md) and
  [`Enum.StreamingIntegrityMode`](../enums/StreamingIntegrityMode.md) for more details on when gameplay is
  paused.

- **Type:** `boolean`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.HasRobloxSubscription

Indicates whether the player has an active Roblox subscription.

This read-only property is `true` when the player has an active Roblox
subscription (the flagship Roblox membership), and `false` otherwise. It
is set by the server and cannot be changed by scripts.

Use this property instead of [`Class.Player.MembershipType`](Player.md) to check for
the Roblox subscription.

- **Type:** `boolean`
- **Code samples:** check-roblox-subscription
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.HasVerifiedBadge

Indicates if a player has a **Verified** badge.

This property indicates if the player has a **Verified** badge.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.HealthDisplayDistance

Sets the distance at which this player will see other players' health
bars.

This property sets the distance in studs at which this player will see
other [`Class.Humanoid`](Humanoid.md) health bars. If set to `0`, the health bars will
not be displayed. This property is set to
[`Class.StarterPlayer.HealthDisplayDistance`](StarterPlayer.md) by default.

If a humanoid's health bar is visible, you can set the display type using
[`Class.Humanoid.DisplayDistanceType`](Humanoid.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.InputLatency

Latency used by the Server Authority netcode system.

Latency used by the Server Authority netcode system. This property is not
accessible through scripts.

- **Type:** `int`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.LocaleId

This property shows the locale ID that the local player has set for their
Roblox account.

This property shows the locale ID that the local player has set for their
Roblox account. It holds a string with the two letter code, for example
`en-us`.

See also [`Class.LocalizationService.RobloxLocaleId`](LocalizationService.md), the locale ID used
for localizing internal content. This can be a different value when the
player's account locale isn't supported for internal content localization.

- **Type:** `string`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.MembershipType

Describes the account's membership type.

This property can only be read from to determine membership (it cannot be
set to another membership type). It holds a [`Enum.MembershipType`](../enums/MembershipType.md) enum of
the account's membership type.

- **Type:** `MembershipType`
- **Tags:** ReadOnly, NotReplicated
- **Deprecated:** This property is deprecated. Use [`Class.Player.HasRobloxSubscription`](Player.md) to
check whether a player has an active Roblox subscription.
- **Code samples:** check-membership-status
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.NameDisplayDistance

Sets the distance at which this player will see other players' names.

This property sets the distance in studs at which this player will see
other [`Class.Humanoid`](Humanoid.md) names. If the property is set to `0`, names are
hidden. This property is set to [`Class.StarterPlayer.NameDisplayDistance`](StarterPlayer.md)
by default.

If a humanoid's name is visible, you can set the display type using
[`Class.Humanoid.DisplayDistanceType`](Humanoid.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.Neutral

Determines whether the player is on a specific team.

This property determines whether the player is on a specific team.

- When `true`, the player is not on a specific team. This also means that
  the [`Team`](Player.md) property will be `nil` and the
  [`TeamColor`](Player.md) will be white.

- When `false`, the player is on a specific team. The
  [`Team`](Player.md) property will correspond to the [`Class.Team`](Team.md)
  that the player is on, as will the [`TeamColor`](Player.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Team
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.PartyId

A unique identifier of the party a [`Class.Player`](Player.md) belongs to.

A read-only string identifying the party the player currently belongs to
within the experience. If the player is not in a party, this value is an
empty string.

This property is essential for integrating with the Roblox Party feature.
Use it in combination with [`Class.SocialService:GetPlayersByPartyId()`](SocialService.md) and
[`Class.SocialService:GetPartyAsync()`](SocialService.md) to access information about a
player's party and its members.

To test this service in your experience, use the
[Party Simulator](../../../studio/testing-modes.md#party-simulation) in
Roblox Studio or publish the experience and play it in the Roblox
application.

- **Type:** `string`
- **Tags:** Hidden, NotReplicated
- **Code samples:** Player-PartyId
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.Presence

Indicates whether the player's device has finished loading the experience.

This read-only property holds an [`Enum.PlayerPresence`](../enums/PlayerPresence.md) value indicating
whether the player's device has finished loading the experience. A
[`Class.Player`](Player.md) exists, and [`Class.Players.PlayerAdded`](Players.md) fires, as soon as
the player starts joining, which can be some time before the experience
appears on their screen. Use this property to wait until it has, for
example before starting a round timer or adding the player to a match.

When a player joins, the server sets this property to
[`Enum.PlayerPresence.Loading`](../enums/PlayerPresence.md). It changes to
[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md) once the player's device has finished
loading the experience and nothing else is shown in front of it. For
example, if the player sees a pre-roll ad while joining, the property
usually stays [`Enum.PlayerPresence.Loading`](../enums/PlayerPresence.md) until the ad ends, even if the
experience has already loaded behind it. It changes at most once per join
and never returns to [`Enum.PlayerPresence.Loading`](../enums/PlayerPresence.md). To react to the
change, check the current value and then connect to
[`Class.Instance:GetPropertyChangedSignal()`](Instance.md), as the code samples show.

[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md) reflects what the server can tell about
the player's device. Some devices, such as those running older versions of
the Roblox app, don't report when they've finished loading, so their
players are [`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md) without waiting for it. If the
server never hears back from a device, the player becomes
[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md) after a few minutes. Like
[`Class.DataModel.Loaded`](DataModel.md), it doesn't wait for every asset or for streamed
[`Class.Workspace`](Workspace.md) content to load.

###### Characters

This property describes the player, not their [`Class.Player.Character`](Player.md).
When [`Class.Players.CharacterAutoLoads`](Players.md) is `true`, the player's first
character can be added before or after the player becomes
[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md), depending on how long their device takes
to load. Code that needs both should run when the later of the two
happens. If your experience needs the character to appear only once the
player's device has finished loading, set
[`Class.Players.CharacterAutoLoads`](Players.md) to `false` and call
[`Class.Player:LoadCharacterAsync()`](Player.md) when the player becomes
[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md). You then also respawn characters
yourself.

###### Studio

In Studio playtests, players usually become
[`Enum.PlayerPresence.Connected`](../enums/PlayerPresence.md) shortly after they're added, because the
local device loads the experience quickly. To test a player who stays
[`Enum.PlayerPresence.Loading`](../enums/PlayerPresence.md) for longer, turn on **Show Preroll Ad** in
the Player Emulator before you start the playtest. Studio then shows a
simulated pre-roll ad while the player joins, and the player stays
[`Enum.PlayerPresence.Loading`](../enums/PlayerPresence.md) until the ad ends. Loading times on real
devices can still differ from Studio's.

This property is set by the server and cannot be changed by scripts.

- **Type:** `PlayerPresence`
- **Code samples:** Player-Presence, Player-Presence-LoadCharacter
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.ReplicationFocus

Sets the part to focus replication around.

This property sets the part to focus replication around a player.
Different Roblox systems that communicate over the network (such as
physics, streaming, etc.) replicate at different rates depending on how
close objects are to the replication focus.

When this property is `nil`, it reverts to its default behavior which is
to treat the local player's character's
[`PrimaryPart`](Model.md) as the replication focus.

This property should only be set on the server with a [`Class.Script`](Script.md), not
a [`Class.LocalScript`](LocalScript.md). Note that this property does not change or update
network ownership of parts.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.RespawnLocation

If set, the player will respawn at the given [`Class.SpawnLocation`](SpawnLocation.md).

If set, the player will respawn at the given [`Class.SpawnLocation`](SpawnLocation.md) which
must meet the following criteria:

- Descendant of [`Class.Workspace`](Workspace.md).

- The [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) property is set to the player's
  [`TeamColor`](Player.md) or the [`Class.SpawnLocation.Neutral`](SpawnLocation.md)
  property is set to `true`.

###### Alternatives

- A [`Class.Player`](Player.md) will spawn from [`SpawnLocations`](SpawnLocation.md)
  belonging to their team. In some cases it may be simpler to change the
  player's [`Team`](Player.md) instead.
- Implement your own custom spawn logic using [`Class.PVInstance:PivotTo()`](PVInstance.md)
  to manually move the [`Character`](Player.md).

- **Type:** `SpawnLocation`
- **Code samples:** change-spawn-on-touch
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.Team

Determines the [`Class.Team`](Team.md) with which the player is associated.

This property is a reference to a [`Class.Team`](Team.md) object within the
[`Class.Teams`](Teams.md) service. If the player isn't on a team or has an invalid
[`TeamColor`](Player.md), this property is `nil`. When this
property is set, the player has joined the [`Class.Team`](Team.md) and the
[`Class.Team.PlayerAdded`](Team.md) event fires on the associated team. Similarly,
[`Class.Team.PlayerRemoved`](Team.md) fires when the property is unset from a certain
[`Class.Team`](Team.md).

- **Type:** `Team`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Team
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.TeamColor

Determines the [`Class.Team`](Team.md) with which the player is associated with
according to that team's [`Class.Team.TeamColor`](Team.md).

This property determines which [`Class.Team`](Team.md) a player is associated with
according to that team's [`Class.Team.TeamColor`](Team.md). If no [`Class.Team`](Team.md) object
has the associated [`Datatype.BrickColor`](../datatypes/BrickColor.md), the player will not be
associated with a team.

It's often a better idea to set [`Class.Player.Team`](Player.md) to the respective
[`Class.Team`](Team.md) instead of using this property. Setting this property often
leads to repetition of the same [`Datatype.BrickColor`](../datatypes/BrickColor.md) value for a certain
team across many scripts.

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Team
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Player.ThirdPartyTextChatRestrictionStatus

A read-only value reflecting the player's text-chat restriction status as
reported by a third-party platform.

This read-only property holds the [`Enum.ChatRestrictionStatus`](../enums/ChatRestrictionStatus.md) that a
third-party platform (for example, a console platform's parental or
communication settings) reports for the player's text chat. The default
value is [`Enum.ChatRestrictionStatus.Unknown`](../enums/ChatRestrictionStatus.md).

This property cannot be set from scripts.

- **Type:** `ChatRestrictionStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Players

### Player.User

The [`Datatype.User`](../datatypes/User.md) representing this player's domain-scoped identity
within the current experience.

A read-only [`Datatype.User`](../datatypes/User.md) value that represents this player's
domain-scoped identity within the current experience. The [`Datatype.User`](../datatypes/User.md)
encapsulates the player's domain user ID alongside the domain type and
domain ID, providing an unambiguous identifier that carries its context.

Use this property as the standard way to identify users in new code.
Engine APIs that accept user ID parameters also accept [`Datatype.User`](../datatypes/User.md)
values directly.

- **Type:** `User`
- **Code samples:** Player-User
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.UserId

A unique identifying integer assigned to all user accounts.

This property contains a read-only integer that **uniquely and
consistently** identifies the user's account on Roblox. Unlike the
player's [`DisplayName`](Player.md) which may change, this
value will never change for the same account.

This property is essential when saving/loading player data using
[`GlobalDataStores`](GlobalDataStore.md).

- **Type:** `int64`
- **Code samples:** Player-UserId1, GlobalDataStore-GetAsync1
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

### Player.userId

- **Type:** `int64`
- **Tags:** Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.Player.UserId`](Player.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Players

## Methods

### Player:AddReplicationFocus

Adds an additional replication focus for the player.

This method adds an additional replication focus for the player in order
to trigger streaming around the location of the specified `part`. In this
manner, streaming can occur around multiple locations, not just the
location of [`Class.Player.ReplicationFocus`](Player.md). This has no effect in
experiences that are not streaming enabled.

Additional foci will use the same values of
[`Class.Workspace.StreamingMinRadius`](Workspace.md) and
[`Class.Workspace.StreamingTargetRadius`](Workspace.md) as are used by the primary focus.

This method should only be called on the server. It has no effect when
called from a [`Class.LocalScript`](LocalScript.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `part` (`BasePart`) — The [`Class.BasePart`](BasePart.md) to use as a new replication focus.

**Returns**

- `()`

### Player:ClearCachedAvatarAppearance

Clears the cached avatar appearance for the player, forcing a fresh fetch
from the backend on the next respawn.

This method clears the cached avatar appearance for the player. The next
time [`LoadCharacterAsync()`](Player.md) is called
with the player's default platform appearance, a fresh version will be
fetched from the backend instead of using the cached version.

Avatar appearance is cached after the first load to improve respawn
latency and reduce backend load; most players do not change their avatar
mid-session. Call this method when you want to reflect a change the player
has made to their avatar outside of the experience, for example to
implement a custom refresh button that mirrors the behavior of the default
in-experience menu.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Returns**

- `()`

### Player:ClearCharacterAppearance

Removes all accessories and other character appearance objects from a
player's [`Character`](Player.md).

This method removes all [`Class.Accessory`](Accessory.md), [`Class.Shirt`](Shirt.md), [`Class.Pants`](Pants.md),
[`Class.CharacterMesh`](CharacterMesh.md), and [`Class.BodyColors`](BodyColors.md) from the given player's
[`Character`](Player.md). In addition, it also removes the
T-Shirt [`Class.Decal`](Decal.md) on the player's torso. The character's body part
colors and face will remain unchanged. This method does nothing if the
player does not have a [`Character`](Player.md).

- **Code samples:** Player-ClearCharacterAppearance1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`

### Player:DistanceFromCharacter

Returns the distance between the character's head and the given
[`Datatype.Vector3`](../datatypes/Vector3.md), or `0` if the player has no character.

This method returns the distance between the character's head and the
given [`Datatype.Vector3`](../datatypes/Vector3.md) point, or `0` if the player has no
[`Character`](Player.md).

This is useful when determining the distance between a player and another
object or location in experience.

If you would like to determine the distance between two non-player
instances or positions, you can use the following:

- **Code samples:** Player-DistanceFromCharacter1, Player-DistanceFromCharacter
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `point` (`Vector3`) — The location from which player's distance to is being measured.

**Returns**

- `float` — The distance in studs between the player and the location.

### Player:GetCameraState

Returns a dictionary containing the player's current camera state.

Returns a dictionary containing information about the player's current
camera state. This method requires
[Server Authority](../../../projects/server-authority/) to be enabled in
the game. The dictionary contains the following fields:

<table>
  <thead>
    <tr>
      <th>Key</th>
      <th>Value Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>CFrame</code></td>
      <td><code>Datatype.CFrame</code></td>
      <td>The current <code>Class.Camera.CFrame|CFrame</code> of the player's camera.</td>
    </tr>
    <tr>
      <td><code>FieldOfView</code></td>
      <td>number</td>
      <td>The current <code>Class.Camera.FieldOfView|FieldOfView</code> of the player's camera in degrees.</td>
    </tr>
    <tr>
      <td><code>ViewportSize</code></td>
      <td><code>Datatype.Vector2</code></td>
      <td>The current <code>Class.Camera.ViewportSize|ViewportSize</code> of the player's camera in pixels.</td>
    </tr>
  </tbody>
</table>

On the client, this method can only be called on the
[`Class.Players.LocalPlayer`](Players.md). On the server, it can be called on any
[`Class.Player`](Player.md) object to retrieve their replicated camera state. Typical
server-side uses include aim and look-direction logic in
server-authoritative gameplay, and camera-aware content streaming.

The `CFrame` field is replicated as part of the player's input stream,
meaning it is synchronized with other inputs such as movement and actions.
The `FieldOfView` and `ViewportSize` fields use standard client-to-server
property replication which is not synchronized with input and may update
at a different cadence.

- **Tags:** CustomLuaState
- **Code samples:** Player-GetCameraState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Players
- **simulationAccess:** true

**Returns**

- `CameraState` — A dictionary containing [`CFrame`](Camera.md), [`FieldOfView`](Camera.md), and [`ViewportSize`](Camera.md) values.

### Player:GetFriendsInServerAsync

Returns an array of friends in the same server.

This function returns an array of [`Class.Player`](Player.md) objects for friends
currently in the same server as the [`Class.Player`](Player.md) it is called on. The
player the method is called on is not included.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Returns**

- `List<Player>` — An array of friends in the same server.

### Player:GetFriendsInUniverseAsync

Returns a dictionary of friends in the universe (all of the places in the
same experience).

This function returns a dictionary array of friends currently playing in
the same universe (all of the places in the same experience) as the
[`LocalPlayer`](Players.md).

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>User</code></td>
            <td>A <code>Class.Player.User</code> corresponding to the friend.</td>
        </tr>
        <tr>
            <td><code>PlaceId</code></td>
            <td>The place ID (number) of the friend's current location.</td>
        </tr>
        <tr>
            <td><code>GameId</code></td>
            <td>The <code>Class.DataModel.JobId</code> (string) of the friend's current location.</td>
        </tr>
    </tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Returns**

- `Array` — A dictionary of friends in the universe.

### Player:GetFriendsOnline

Returns a dictionary of online friends.

This method returns an array describing the
[`LocalPlayer`](Players.md)'s currently online friends, up to
a maximum of `maxFriends` entries. It can only be called on the
[`Class.Players.LocalPlayer`](Players.md); calling it on any other [`Class.Player`](Player.md) raises
an error. No more than 200 friends are ever returned, and requesting more
logs a warning.

This method has been superseded by
[`GetFriendsOnlineAsync()`](Player.md), which
shares the same behavior and return format. See that method for the full
description of the returned dictionary array.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetFriendsOnlineAsync()`](Player.md).
- **Code samples:** how-to-get-a-list-of-online-friends
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Parameters**

- `maxFriends` (`int`, default `200`) — The maximum number of online friends to return.

**Returns**

- `Array` — A dictionary of online friends (see the table above).

### Player:GetFriendsOnlineAsync

Returns a dictionary of online friends.

This function returns a dictionary array of online friends, using a 30
second cache. In the returned array, some fields are only present for
certain location types; for example, `PlaceId` won't be present when
`LocationType` is `0` (mobile website).

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>VisitorId</code></td>
            <td>number</td>
            <td>The <code>Class.Player.UserId|UserId</code> of the friend.</td>
        </tr>
        <tr>
            <td><code>UserName</code></td>
            <td>string</td>
            <td>The username of the friend.</td>
        </tr>
        <tr>
            <td><code>DisplayName</code></td>
            <td>string</td>
            <td>The <code>Class.Player.DisplayName|DisplayName</code> of the friend.</td>
        </tr>
        <tr>
            <td><code>LastOnline</code></td>
            <td>string</td>
            <td>When the friend was last online.</td>
        </tr>
        <tr>
            <td><code>IsOnline</code></td>
            <td>boolean</td>
            <td>If the friend is currently online.</td>
        </tr>
        <tr>
            <td><code>LastLocation</code></td>
            <td>string</td>
            <td>The name of the friend's current location.</td>
        </tr>
        <tr>
            <td><code>PlaceId</code></td>
            <td>number</td>
            <td>The place ID of the friend's last location.</td>
        </tr>
        <tr>
            <td><code>GameId</code></td>
            <td>string</td>
            <td>The <code>Class.DataModel.JobId</code> of the friend's last location.</td>
        </tr>
        <tr>
            <td><code>LocationType</code></td>
            <td>number</td>
            <td>The location type of the friend's last location.</td>
        </tr>
    </tbody>
</table>

- **Tags:** Yields
- **Code samples:** how-to-get-a-list-of-online-friends
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Parameters**

- `maxFriends` (`int`, default `200`) — The maximum number of online friends to return.

**Returns**

- `Array` — A dictionary of online friends (see the table above).

### Player:GetFriendsWhoPlayedAsync

Returns the user IDs of friends who have previously joined this
experience.

Returns an array of user IDs of any friends who have previously played
this game. For example, if a player has had two friends play the game, the
method might return `{1111111111, 2222222222}`. If no friends have played
this game, the method returns an empty array (`{}`).

This is particularly useful for friend leaderboards: by narrowing
DataStore lookups to only friends who have actually played the experience,
you avoid fetching scores for the entire friends list and reduce the risk
of hitting DataStore rate limits.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Returns**

- `Array` — An array of user IDs.

### Player:GetJoinData

Returns a dictionary containing information describing how the player
joins the experience.

Returns a dictionary containing information describing how the player
joins the experience. The dictionary contains any of the following fields:

<table>
  <thead>
    <tr>
      <th>Key</th>
      <th>Value Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th><code>SourceGameId</code></th>
      <td>number</td>
      <td>The <code>Class.DataModel.GameId</code> of the experience the <code>Player</code> teleported from. Only present if the player teleports to the current experience and if a server calls the teleport function.</td>
    </tr>
    <tr>
      <th><code>SourcePlaceId</code></th>
      <td>number</td>
      <td>The <code>Class.DataModel.PlaceId</code> of the place the <code>Player</code> teleported from. Only present if the player teleports to the current place and a server calls the teleport function.</td>
    </tr>
    <tr>
      <th><code>ReferredByPlayerId</code></th>
      <td>number</td>
      <td>The <code>Class.Player.UserId|UserId</code> of the player who invited the current player to the experience. Use this data to identify the referrer and trigger reward logic.</td>
    </tr>
    <tr>
      <th><code>Members</code></th>
      <td>array</td>
      <td>An array containing the <code>Class.Player.UserId|UserId</code> numbers of the users teleported alongside the player. Only present if the player teleported as part of a group.</td>
    </tr>
    <tr>
      <th><code>TeleportData</code></th>
      <td>variant</td>
      <td>Reflects the <code>teleportData</code> specified in the original teleport. Useful for sharing information between servers the player teleports to. Only present if <code>teleportData</code> was specified and a server calls the teleport function.</td>
    </tr>
    <tr>
      <th><code>LaunchData</code></th>
      <td>string</td>
      <td>A plain or JSON encoded string that contains launch data specified in a <a href="../../../production/promotion/share-links.md">share link</a> or
      <code>Class.ExperienceInviteOptions.LaunchData</code>.</td>
    </tr>
    <tr>
      <th><code>GameJoinContext</code></th>
      <td>dictionary</td>
      <td>
        A dictionary that includes relevant information based on the context of the join. It contains the following keys:<br /><br />
        <ul>
          <li><code>JoinSource</code>: <code>Enum.JoinSource</code></li>
          <li><code>ItemType</code>: optional <code>Enum.AvatarItemType</code></li>
          <li><code>AssetId</code>: optional <code>string</code></li>
          <li><code>OutfitId</code>: optional <code>string</code></li>
          <li><code>AssetType</code>: optional <code>Enum.AssetType</code></li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

If a server initiates the player's teleport, the dictionary that this
method returns includes the player's teleport data. The
[`GetJoinData()`](Player.md) method can only be used to
fetch teleport data on the server. To fetch the data on the client, use
[`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md).

Unlike [`Class.TeleportService:GetLocalPlayerTeleportData()`](TeleportService.md),
[`GetJoinData()`](Player.md) only provides teleport data
that meets the following security criteria:

- It's guaranteed to have been sent by a Roblox server in the past 48
  hours.
- It's guaranteed to have been sent with this [`Class.Player`](Player.md).
- The `SourcePlaceId` and `SourceGameId` are guaranteed to be the place
  and universe the data was sent from. This means you can verify the
  teleport data came from an approved place.

As this data is transmitted by the client, it can still potentially be
abused by an exploiter. Sensitive data such as player currency should be
transmitted via a secure solution like
[Memory Stores](../../../cloud-services/memory-stores/index.md).

- **Tags:** CustomLuaState
- **Code samples:** Player-GetJoinData-Tracking-Traffic-Sources, Player-GetJoinData-Referral-Url-Generator, Player-GetJoinData-Table-as-Launch-Data, Player-GetJoinData-Decoding-Json-Launch-Data, server-teleportdata-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `Dictionary` — A dictionary containing PlaceId and UserId values (see table in description).

### Player:GetMouse

Returns the mouse being used by the client.

This method returns the [`Class.Mouse`](Mouse.md) being used by the client. The
player's mouse instance can be used to track user mouse input including
left and right mouse button clicks and movement and location.

Note that [`Class.UserInputService`](UserInputService.md) provides additional methods,
properties, and events to track user input, especially for devices that do
not use a mouse.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Returns**

- `Mouse` — The player's [`Class.Mouse`](Mouse.md) instance.

### Player:GetNetworkPing

Returns the round-trip, isolated network latency in seconds.

Returns the round-trip, isolated network latency of the player in seconds.
"Ping" is a measurement of the time taken for data to be sent from the
client to the server, then back again. It doesn't involve data
deserialization or processing.

For client-side [`LocalScripts`](LocalScript.md), this function can only
be called on the [`Class.Players.LocalPlayer`](Players.md). This function is useful in
identifying and debugging issues that occur in high network latency
scenarios. It's also useful for masking latency, such as adjusting the
speed of throwing animations for projectiles.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Players

**Returns**

- `float` — The round-trip network latency of the player in seconds.

### Player:GetRankInGroup

Returns the player's rank in the group as an integer.

Only public roles are considered.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetRankInGroupAsync()`](Player.md).
- **Code samples:** Player-GetRankInGroup1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The `groupId` of the specified group.

**Returns**

- `int` — The player's rank in the group.

### Player:GetRankInGroupAsync

Returns the player's rank in the group as an integer.

This method returns the player's rank in the group as an integer between
`0` and `255`, where `0` is a non-member and `255` is the group's owner.
Only public roles are considered.

This call may not yield the most up-to-date information. If a player
leaves a group while they are in the experience, `GetRankInGroupAsync()`
will still think they're in that group until they leave. However, this
does not happen when used with a [`Class.LocalScript`](LocalScript.md) because the method
caches results, so multiple calls of `GetRankInGroupAsync()` on the same
player with the same group ID will yield the same result as when the
method was first called with the given group ID. The caching behavior is
on a per-peer basis: a server does not share the same cache as a client.

When a player joins a group in-experience due to a call to
[`Class.GroupService:PromptJoinAsync()`](GroupService.md), any cached value for that player
will be cleared on the client where the prompt was shown.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method returns only the rank value of the member's highest public
role. Use [`Class.GroupService:GetRolesInGroupAsync()`](GroupService.md) instead, which
returns all public roles.
- **Code samples:** Player-GetRankInGroup1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The `groupId` of the specified group.

**Returns**

- `int` — The player's rank in the group.

### Player:GetRoleInGroup

Returns the player's role in the group as a string, or `Guest` if the
player isn't part of the group.

Only public roles are considered.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetRoleInGroup()`](Player.md).
- **Code samples:** Player-GetRoleInGroup1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The group ID of the specified group.

**Returns**

- `string` — The player's role in the specified group, or `Guest` if the player is not a member.

### Player:GetRoleInGroupAsync

Returns the player's role in the group as a string, or `Guest` if the
player isn't part of the group.

This method returns the player's role in the group as a string, or `Guest`
if the player isn't part of the group. Only public roles are considered.

This call may not yield the most up-to-date information. If a player
leaves a group while they are in the experience, `GetRoleInGroupAsync()`
will still think they're in that group until they leave. However, this
does not happen when used with a [`Class.LocalScript`](LocalScript.md) because the method
caches results, so multiple calls of `GetRoleInGroupAsync()` on the same
player with the same group ID will yield the same result as when the
method was first called with the given group ID. The caching behavior is
on a per-peer basis: a server does not share the same cache as a client.

When a player joins a group in-experience due to a call to
[`Class.GroupService:PromptJoinAsync()`](GroupService.md), any cached value for that player
will be cleared on the client where the prompt was shown.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method returns only the member's highest public role. Use
[`Class.GroupService:GetRolesInGroupAsync()`](GroupService.md) instead, which returns all
public roles.
- **Code samples:** Player-GetRoleInGroup1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The group ID of the specified group.

**Returns**

- `string` — The player's role in the specified group, or `Guest` if the player is not a member.

### Player:HasAppearanceLoaded

Returns whether or not the appearance of the player's character has
loaded.

This method returns whether or not the appearance of the player's
[`Character`](Player.md) has loaded. Appearance includes items
such as the player's [`Class.Shirt`](Shirt.md), [`Class.Pants`](Pants.md), and
[`Accessories`](Accessory.md).

This is useful when determining whether a player's appearance has loaded
after they first join the experience, which can be tracked using the
[`Class.Players.PlayerAdded`](Players.md) event.

- **Code samples:** check-if-a-player-s-appearance-has-loaded
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `boolean` — A boolean indicating whether or not the appearance of the player's character has loaded.

### Player:IsBestFriendsWith

Returns whether a player is friends with the specified user.

This function was once used to return whether a player is best friends
with the specified user, but the feature has since been removed.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function is obsolete because the "best friends" feature was removed.
Use [`Class.Player:IsFriendsWithAsync()`](Player.md) instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user to check friendship with.

**Returns**

- `boolean` — A boolean indicating whether the player is friends with the specified user.

### Player:IsFriendsWith

Checks whether a player is a friend of the user with the given

This method sends a request to Roblox asking whether the player is a
friend of the user with the given [`UserId`](Player.md). Results
are cached, so multiple calls on the same player with the same `userId`
may not reflect the most up-to-date friendship status.

This method has been superseded by
[`IsFriendsWithAsync()`](Player.md), which shares the
same behavior and should be used for new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by the [`Class.Player:IsFriendsWithAsync()`](Player.md)
method which should be used for new work.
- **Code samples:** Player-IsFriendsWith1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the specified player.

**Returns**

- `boolean` — A boolean indicating whether a player is a friend of the specified user.

### Player:isFriendsWith

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by the [`Class.Player:IsFriendsWithAsync()`](Player.md)
method which should be used for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `userId` (`User`)

**Returns**

- `boolean`

### Player:IsFriendsWithAsync

Checks whether a player is a friend of the user with the given
[`Class.Player.UserId`](Player.md).

This method sends a request to Roblox asking whether a player is a friend
of another user, given the [`UserId`](Player.md) of that user. This
method caches results so multiple calls on the same player with the same
`userId` may not yield the most up-to-date result.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the specified player.

**Returns**

- `boolean` — A boolean indicating whether a player is a friend of the specified user.

### Player:IsInGroup

Checks whether a player is a member of a group with the given ID.

This method sends a request to Roblox asking whether the player is a
member of the group with the given ID.

This method has been superseded by
[`IsInGroupAsync()`](Player.md), which shares the same
behavior (including its per-peer result caching) and should be used for
new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`IsInGroupAsync()`](Player.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The group ID of the specified group.

**Returns**

- `boolean` — A boolean indicating whether the player is in the specified group.

### Player:IsInGroupAsync

Checks whether a player is a member of a group with the given ID.

This method sends a request to Roblox asking whether a player is a member
of a group, given the ID of that group.

This call may not yield the most up-to-date information. If a player
leaves a group while they are in the experience, `IsInGroupAsync()` will
still think they're in that group until they leave. However, this does not
happen when used with a [`Class.LocalScript`](LocalScript.md) because the method caches
results, so multiple calls of `IsInGroupAsync()` on the same player with
the same group ID will yield the same result as when the method was first
called with the given group ID. The caching behavior is on a per-peer
basis: a server does not share the same cache as a client.

When a player joins a group in-experience due to a call to
[`Class.GroupService:PromptJoinAsync()`](GroupService.md), any cached value for that player
will be cleared on the client where the prompt was shown.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Groups

**Parameters**

- `groupId` (`int64`) — The group ID of the specified group.

**Returns**

- `boolean` — A boolean indicating whether the player is in the specified group.

### Player:IsVerified

Returns whether the player meets the specified verification level.

Returns a boolean value indicating whether the player meets the specified
[`Enum.VerifiedLevel`](../enums/VerifiedLevel.md). When `level` is omitted, this method defaults to
[`Enum.VerifiedLevel.Low`](../enums/VerifiedLevel.md). Note that this is a distinct check from the
verified badge.

Verification uses concrete, real-world signals, including, but not limited
to, phone number or government ID verification.

When implementing `IsVerified`, exercise caution to ensure that the
implementation does not inadvertently block all unverified users.

If a player doesn't meet the level that a feature requires, tell them that
the feature needs a verified account and that they can verify from
**Settings** > **Account Info** on Roblox. See [`Enum.VerifiedLevel`](../enums/VerifiedLevel.md) for
what each level means.

Note that the method can only be called on the backend server. Calling it
client-side results in an error. Additionally, this method will always
return `false` in Studio.

- **Code samples:** Player-IsVerified
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `level` (`VerifiedLevel`, default `Low`) — The verification level to check. Defaults to [`Enum.VerifiedLevel.Low`](../enums/VerifiedLevel.md).

**Returns**

- `boolean` — A boolean indicating whether the player meets the specified verification level.

### Player:Kick

Forcibly disconnect a player from the experience, optionally providing a
message.

This method allows an experience to gracefully disconnect a client and
optionally provide a message to the disconnected user. This is useful for
moderating abusive users. You should only allow specific users whom you
trust to trigger this method on other users.

Calling this method on a [`Class.Player`](Player.md) with no arguments disconnects the
user from the server and provides a default notice message. Calling this
method on a [`Class.Player`](Player.md) along with a string as the first argument
replaces the default message with the provided string.

When you call this method from the server, the custom message can be at
most 500 bytes long. If the message is longer, it's discarded and the user
sees the default notice message instead. The limit is measured in bytes,
not characters, so messages that contain multibyte characters such as
emoji or non-Latin text reach the limit sooner.

When using this method from a [`Class.LocalScript`](LocalScript.md), only the local user's
client can be kicked.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Consequences

**Parameters**

- `message` (`string`) — The message to show the user upon kicking. When called from the server, messages longer than 500 bytes are not shown.

**Returns**

- `()`

### Player:LoadBoolean

Returns a boolean value that was previously saved to the player with
[`Class.Player:SaveBoolean()`](Player.md) with the same key.

This function returns a boolean value that was previously saved to the
player with [`Class.Player:SaveBoolean()`](Player.md) with the same key. Returns false
if the key doesn't exist, not `nil`.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key under which the boolean was previously saved.

**Returns**

- `boolean` — The saved boolean value, or `false` if the key does not exist.

### Player:loadBoolean

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Player:LoadBoolean()`](Player.md)
which has also been deprecated. Neither function should be used in new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)

**Returns**

- `boolean`

### Player:LoadCharacter

Creates a new character for the player, removing the old one. Also clears
the player's [`Class.Backpack`](Backpack.md) and [`Class.PlayerGui`](PlayerGui.md).

This method creates a new [`Character`](Player.md) for the
player, removing the old one, and also clears the player's
[`Class.Backpack`](Backpack.md) and [`Class.PlayerGui`](PlayerGui.md). It can only be called on the
server.

This method has been superseded by
[`LoadCharacterAsync()`](Player.md), which shares the
same character-loading behavior and should be used for new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`LoadCharacterAsync()`](Player.md).
- **Code samples:** Player-LoadCharacter1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`

### Player:LoadCharacterAppearance

Places the given instance either in the player's character, head, or
StarterGear based on the instance's class.

The LoadCharacterAppearance [`Class.Player`](Player.md) function places the given
instance either in the player's [`Class.Player.Character`](Player.md), head, or
[`Class.StarterGear`](StarterGear.md) based on the instance's class.

This is useful when giving a player's character an asset from the Roblox
catalog, such as a hat or piece of gear.

It is similar to [`Class.Player:LoadCharacterAsync()`](Player.md), except it does not
reload the entire character instance, StarterGear, or [`Class.PlayerGui`](PlayerGui.md).

Note:

- [`Class.Accessory`](Accessory.md), [`Class.Shirt`](Shirt.md), [`Class.ShirtGraphic`](ShirtGraphic.md),
  [`Class.CharacterMesh`](CharacterMesh.md), [`Class.BodyColors`](BodyColors.md), and [`Class.Accoutrement`](Accoutrement.md) are
  parented to the player's character.
- [`Class.Decal`](Decal.md), [`Class.FileMesh`](FileMesh.md), [`Class.SpecialMesh`](SpecialMesh.md), [`Class.BlockMesh`](BlockMesh.md),
  [`Class.CylinderMesh`](CylinderMesh.md), and [`Class.Texture`](Texture.md) are parented to the
  character's head.
- [`Class.Tool`](Tool.md) is parented to the player's [`Class.StarterGear`](StarterGear.md).
- All other classes are ignored.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **Code samples:** Player-LoadCharacterAppearance1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `assetInstance` (`Instance`) — An instance of the asset being loaded, which can be obtained using the [`Class.InsertService:LoadAsset()`](InsertService.md) function.

**Returns**

- `()`

### Player:LoadCharacterAsync

Creates a new character for the player, removing the old one. Also clears
the player's [`Class.Backpack`](Backpack.md) and [`Class.PlayerGui`](PlayerGui.md).

This method creates a new character for the player, removing the old one.
It also clears the player's [`Class.Backpack`](Backpack.md) and [`Class.PlayerGui`](PlayerGui.md). This
is useful in cases where you want to reload the character without killing
the player, such as when you want to load a new character appearance after
changing the player's
[`CharacterAppearance`](Player.md).

When reloading a [`Class.Player`](Player.md) with their default platform appearance
applied, a cached version of their appearance will be loaded. The cached
version is cleared whenever the player's appearance is updated using
[`Class.AvatarEditorService`](AvatarEditorService.md) or when the player manually resets via the
in-experience menu. To programmatically clear this cache, call
[`ClearCachedAvatarAppearance()`](Player.md)
before calling `LoadCharacterAsync()`.

After calling `LoadCharacterAsync()` for an individual player, it is not
recommended to call it again for the same player until after that player's
[`CharacterAppearanceLoaded`](Player.md) event
has fired.

###### Character Loading Event Order

Calling the `LoadCharacterAsync()` method on any `Player` fires events in
the following order:

1. [`Class.Player.Character`](Player.md) sets, automatically removing old character.
2. [`Class.Player.CharacterAdded`](Player.md) fires.
3. [`Class.Object.Changed`](Object.md) fires on the [`Class.Player`](Player.md) with a value of
   `Character`.
4. The character appearance initializes.
5. [`Class.Player.CharacterAppearanceLoaded`](Player.md) fires.
6. The character's [`Parent`](Instance.md) sets to the
   [`Class.DataModel`](DataModel.md).
7. The character rig builds and scales.
8. The character moves to the spawn location.

- **Tags:** Yields
- **Code samples:** Player-LoadCharacter1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`

### Player:LoadCharacterWithAvatarRulesAsync

Spawns the player's character with an [`Class.AvatarRules`](AvatarRules.md) tree applied in
place of the experience's Avatar Settings.

This yielding method spawns the player's character like
[`LoadCharacterAsync()`](Player.md), with the
player's own avatar, but applies `avatarRules` in place of the
experience's [Avatar Settings](../../../studio/avatar-settings.md). A
category that `avatarRules` omits uses that category's default values,
except the rig type described below. It can only be called from the
server.

`avatarRules` can be an [`Class.AvatarRules`](AvatarRules.md) instance or a table with the
same structure, keyed by class and property name, as described in
[`Class.Humanoid:ApplyAvatarRulesAsync()`](Humanoid.md). The method raises an error if
`avatarRules` is `nil` or isn't a valid tree.

Without a `StarterCharacter`, the character's rig type follows
[`Class.AvatarBodyRules.AvatarType`](AvatarBodyRules.md) in `avatarRules`, or the experience's
avatar type when `avatarRules` has no [`Class.AvatarBodyRules`](AvatarBodyRules.md). The rules
aren't applied when [`Class.StarterPlayer.LoadCharacterAppearance`](StarterPlayer.md) or
[`CanLoadCharacterAppearance`](Player.md) is
`false`, or when the experience uses a `StarterCharacter`. The rules apply
to this spawn only: later spawns, including automatic respawns, use the
experience's Avatar Settings.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, Players

**Parameters**

- `avatarRules` (`AvatarRules | { [string]: any }`) — An [`Class.AvatarRules`](AvatarRules.md) instance or a table describing one.

**Returns**

- `()`

### Player:LoadCharacterWithHumanoidDescription

Spawns a player character with everything equipped in the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md).

This method spawns a player character with everything equipped in the
passed-in [`Class.HumanoidDescription`](HumanoidDescription.md), such as body parts, colors, body
scaling, accessories, clothing, and animations. A `nil` description raises
an error, and a description that contains duplicate costume assets or
duplicate body parts logs a warning before the character loads.

This method has been superseded by
[`LoadCharacterWithHumanoidDescriptionAsync()`](Player.md),
which shares the same behavior and should be used for new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`LoadCharacterWithHumanoidDescriptionAsync()`](Player.md).
- **Code samples:** spawn-characters-with-humanoiddescription
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — A [`Class.HumanoidDescription`](HumanoidDescription.md) containing traits like body parts/colors, body scaling, accessories, clothing, and animations that will be equipped to the loaded character.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Player:LoadCharacterWithHumanoidDescriptionAsync

Spawns a player character with everything equipped in the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md).

This method spawns a player character with everything equipped in the
passed in [`Class.HumanoidDescription`](HumanoidDescription.md).

This method always applies avatar rules to the character. If the
description's
[`UseAvatarSettings`](HumanoidDescription.md) is `true`
and it has an [`Class.AvatarRules`](AvatarRules.md) child, that child is used in place of
the experience's [Avatar Settings](../../../studio/avatar-settings.md).
Otherwise, including whenever `UseAvatarSettings` is `false`, the
experience's Avatar Settings are applied and any [`Class.AvatarRules`](AvatarRules.md) child
is ignored.

After calling this method for an individual player, it is not recommended
to call it again for the same player until after that player's
[`CharacterAppearanceLoaded`](Player.md) event
has fired.

See also
[HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
an article which explains the humanoid description system in greater
detail and provides several scripting examples.

- **Tags:** Yields
- **Code samples:** spawn-characters-with-humanoiddescription
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — A [`Class.HumanoidDescription`](HumanoidDescription.md) containing traits like body parts/colors, body scaling, accessories, clothing, and animations that will be equipped to the loaded character.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Player:LoadInstance

Returns an instance that was previously saved to the player with
[`Class.Player:SaveInstance()`](Player.md) with the same key.

This function returns an instance that was previously saved to the player
with [`Class.Player:SaveInstance()`](Player.md) with the same key. Returns `nil` if the
key doesn't exist.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-LoadInstance1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key under which the instance was previously saved.

**Returns**

- `Instance` — The saved [`Class.Instance`](Instance.md), or `nil` if the key does not exist.

### Player:loadInstance

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Player:LoadInstance()`](Player.md)
which has also been deprecated. Neither function should be used in new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)

**Returns**

- `Instance`

### Player:LoadNumber

Returns a number value that was previously saved to the player.

This function was once used by an ancient data persistence method to
return a number value that was previously saved to the player with
[`Class.Player:SaveNumber()`](Player.md) with the same key. Returns 0 if the key
doesn't exist, not `nil`.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-LoadNumber1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key under which the number was previously saved.

**Returns**

- `double` — The saved number value, or `0` if the key does not exist.

### Player:loadNumber

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Player:LoadNumber()`](Player.md) which
has also been deprecated. Neither function should be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)

**Returns**

- `double`

### Player:LoadString

Returns a string value that was previously saved to the player.

This function returns a string value that was previously saved to the
player with [`Class.Player:SaveString()`](Player.md) with the same key. Returns an
empty string ("") if the key doesn't exist, not `nil`.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-LoadString1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key under which the string was previously saved.

**Returns**

- `string` — The saved string value, or an empty string if the key does not exist.

### Player:loadString

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:LoadString()`](Player.md) which
has also been deprecated. Neither function should be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)

**Returns**

- `string`

### Player:Move

Causes the player's character to walk in the given direction until
stopped, or interrupted by the player (by using their controls).

This method causes the player's character to walk in the given direction
until stopped, or interrupted by the player (by using their controls).

This is useful when scripting NPC [`Humanoids`](Humanoid.md) that move
around a map but are not controlled by an actual player's input.

Note that the function's second argument indicates whether the provided
[`Datatype.Vector3`](../datatypes/Vector3.md) should move the player relative to world coordinates
(`false`) or the player's [`Class.Camera`](Camera.md) (`true`).

- **Code samples:** Player-Move1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `walkDirection` (`Vector3`) — The Vector3 direction that the player should move.
- `relativeToCamera` (`boolean`, default `false`) — A boolean indicating whether the player should move relative to the player's camera.

**Returns**

- `()`

### Player:PromptAgeCheck

Prompts the player to complete age verification.

This method requests that the player be shown the age verification prompt.
When called from a [`Class.LocalScript`](LocalScript.md), it must target the
[`Class.Players.LocalPlayer`](Players.md); when called from a server [`Class.Script`](Script.md), it
can target any [`Class.Player`](Player.md). Repeated calls for the same player within a
short cooldown window are silently ignored.

On success, the `PromptAgeCheckRequested` event fires on the target
player's client. When the player passes verification, their
[`Class.Player.AgeChecked`](Player.md) property transitions to
[`Enum.AgeCheckStatus.Checked`](../enums/AgeCheckStatus.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`

### Player:RemoveReplicationFocus

Removes a previously added replication focus.

This method removes a replication focus previously added by
[`AddReplicationFocus()`](Player.md). Has no effect
in experiences that are not streaming enabled.

This method should only be called on the server. It has no effect when
called from a [`Class.LocalScript`](LocalScript.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `part` (`BasePart`) — The [`Class.BasePart`](BasePart.md) to remove as a replication focus.

**Returns**

- `()`

### Player:RequestStreamAroundAsync

Requests that the server stream to the player around the specified
location.

For experiences where
[instance streaming](../../../workspace/streaming/index.md) is enabled,
requests that the server stream to the player regions (parts and terrain)
around the specified **X**, **Y**, **Z** location in the 3D world. It is
useful if the experience knows that the player's [`Datatype.CFrame`](../datatypes/CFrame.md) will be
set to the specified location in the near future. Without providing the
location with this call, the player may not have streamed in content for
the destination, resulting in a streaming pause or other undesirable
behavior.

The effect of this call will be temporary and there are no guarantees of
what will be streamed in around the specified location. Client memory
limits and network conditions may impact what will be available on the
client.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `position` (`Vector3`) — World location where streaming is requested.
- `timeOut` (`double`, default `0`) — Optional timeout for the request, the maximum duration that the engine attempts to stream regions around the `position` parameter before abandoning the request. If you don't specify a value, the timeout is effectively infinite. However, if the client is low on memory, the engine abandons all streaming requests, even those that are still within the timeout duration.

**Returns**

- `()`

### Player:SaveBoolean

Used to save a boolean value that can be loaded again at a later time
using [`Class.Player:LoadBoolean()`](Player.md).

This function is used to save a boolean value that can be loaded again at
a later time using [`Class.Player:LoadBoolean()`](Player.md).

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-SaveBoolean1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key to associate with the saved boolean value.
- `value` (`boolean`) — The boolean value to save.

**Returns**

- `()`

### Player:saveBoolean

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:SaveBoolean()`](Player.md)
which has also been deprecated. Neither function should be used in new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)
- `value` (`boolean`)

**Returns**

- `()`

### Player:SaveInstance

Saves an instance which can be loaded again at a later time.

This function was once used by an ancient data persistence method to save
an instance which can be loaded again at a later time using
[`Class.Player:LoadInstance()`](Player.md)..

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-SaveInstance1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key to associate with the saved instance.
- `value` (`Instance`) — The [`Class.Instance`](Instance.md) to save.

**Returns**

- `()`

### Player:saveInstance

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:SaveInstance()`](Player.md)
which has also been deprecated. Neither function should be used in new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)
- `value` (`Instance`)

**Returns**

- `()`

### Player:SaveNumber

Saves a number value that can be loaded again at a later time using.

This function was once used by an ancient data persistence method to save
a number value that can be loaded again at a later time using
[`Class.Player:LoadNumber()`](Player.md).

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-SaveNumber1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key to associate with the saved number value.
- `value` (`double`) — The number value to save.

**Returns**

- `()`

### Player:saveNumber

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:SaveNumber()`](Player.md) which
has also been deprecated. Neither function should be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)
- `value` (`double`)

**Returns**

- `()`

### Player:SaveString

Saves a string value that can be loaded again at a later time.

This function was once used by an ancient data persistence method to save
a string value that can be loaded again at a later time using
[`Class.Player:LoadString()`](Player.md).

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **Code samples:** Player-SaveString1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`) — The string key to associate with the saved string value.
- `value` (`string`) — The string value to save.

**Returns**

- `()`

### Player:saveString

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:SaveString()`](Player.md) which
has also been deprecated. Neither function should be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `key` (`string`)
- `value` (`string`)

**Returns**

- `()`

### Player:SetAccountAge

Sets the [`AccountAge`](Player.md) of the player.

This method sets the [`AccountAge`](Player.md) of the player in
days, meaning the age of the account itself relative to when it was first
created.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `accountAge` (`int`) — The age of the account in days.

**Returns**

- `()`

### Player:SetSuperSafeChat

Sets whether or not the player sees filtered chats, rather than normal
chats.

This method sets whether or not the player sees chat filtered by
[`Class.TextService:FilterStringAsync()`](TextService.md) rather than normal chats.

```lua
local Players = game:GetService("Players")

local player = Players.LocalPlayer
player:SetSuperSafeChat(true)
```

Regardless of whether a player has filtered chat enabled, all chat should
be filtered by [`Class.TextService`](TextService.md) when broadcast to other players or on
the player's own screen. [`Class.TextService:FilterStringAsync()`](TextService.md) returns a
[`Class.TextFilterResult`](TextFilterResult.md) object that can be filtered differently according
to the message's intended use.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `value` (`boolean`) — A boolean indicating whether or not the player sees filtered chat.

**Returns**

- `()`

### Player:WaitForDataReady

Used to pause the script until the player's data is available to
manipulate, or until a certain amount of time has elapsed without fetching
the player's data.

This function is used to pause the script until the player's data is
available to manipulate, or until a certain amount of time has elapsed
without fetching the player's data

- **Tags:** Yields, Deprecated
- **Deprecated:** This item is deprecated, as it may have been used for a now obsolete data
persistence method. Please save and load player data using
[`Class.DataStoreService`](DataStoreService.md) for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `boolean` — A boolean indicating whether the player's data loaded successfully.

### Player:waitForDataReady

- **Tags:** Yields, Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Player:WaitForDataReady()`](Player.md)
which has also been deprecated. Neither function should be used in new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `boolean`

## Events

### Player.CharacterAdded

Fires when a player's character spawns or respawns.

This event fires when a player's character spawns or respawns. It fires
soon after setting [`Character`](Player.md) to a non-`nil` value
or calling [`LoadCharacterAsync()`](Player.md), which
is before the character is parented to the [`Class.Workspace`](Workspace.md).

This can be used alongside the
[`CharacterRemoving`](Player.md) event which fires right
before a player's character is about to be removed, typically after death.
As such, both of these events can potentially fire many times as players
die then respawn in a place.

Note that the [`Class.Humanoid`](Humanoid.md) and its default body parts (head, torso,
and limbs) will exist on the server when this event fires, but clothing
items like [`Hats`](Hat.md), [`Shirts`](Shirt.md), and [`Class.Pants`](Pants.md) might
take a few seconds to be added to the character. The parts will also take
time to replicate to clients. Connect [`Class.Instance.ChildAdded`](Instance.md) on the
added character to detect these, or wait for the
[`CharacterAppearanceLoaded`](Player.md) event
to be sure the character has everything equipped.

If you instead need to track when a player joins/leaves the experience,
use the events [`Class.Players.PlayerAdded`](Players.md) and
[`Class.Players.PlayerRemoving`](Players.md).

- **Code samples:** spawns-and-despawns, accessory-remover
- **security:** None
- **capabilities:** Players

**Parameters**

- `character` (`Model`) — An instance of the character that spawned/respawned.

### Player.CharacterAppearanceLoaded

Fires when the full appearance of a [`Character`](Player.md) has
been inserted.

This event fires when the full appearance of a
[`Character`](Player.md) has been inserted. It only fires on the
server.

A [`Character`](Player.md) generally has a range of objects
modifying its appearance, including [`Accoutrements`](Accoutrement.md),
[`Shirts`](Shirt.md), [`Class.Pants`](Pants.md) and
[`CharacterMeshes`](CharacterMesh.md). This event will fire when all such
objects have been inserted into the character.

For custom character implementations, such as using a character model
named `StarterCharacter` inside [`Class.StarterPlayer`](StarterPlayer.md), use
[`CharacterAdded`](Player.md) and handle your own
accessories.

One use for this event is to ensure all accessories have loaded before
destroying them. See below for an example of this.

- **Code samples:** remove-accessories-after-loading
- **security:** None
- **capabilities:** Players

**Parameters**

- `character` (`Model`) — The [`Class.Player.Character`](Player.md) [`Class.Model`](Model.md).

### Player.CharacterRemoving

Fires right before a player's character is removed.

This event fires right before a player's
[`Character`](Player.md) is removed, such as when the player is
respawning. This can be used alongside the
[`CharacterAdded`](Player.md) event which fires when a
player's character spawns or respawns.

If you instead need to track when a player joins/leaves the experience,
use the events [`Class.Players.PlayerAdded`](Players.md) and
[`Class.Players.PlayerRemoving`](Players.md).

- **Code samples:** spawns-and-despawns
- **security:** None
- **capabilities:** Players

**Parameters**

- `character` (`Model`) — An instance of the character that is being removed.

### Player.Chatted

Fires when a player chats in experience using Roblox's provided chat bar.

This event fires when a [`Class.Player`](Player.md) types a message and presses
<kbd>Enter</kbd> in Roblox's provided chat bar. This is done using some
Luau bindings by the default chat script. You can prevent players from
chatting by using [`Class.StarterGui:SetCoreGuiEnabled()`](StarterGui.md) and setting
[`Enum.CoreGuiType.Chat`](../enums/CoreGuiType.md) to `false`.

- **security:** None
- **capabilities:** Chat, Players

**Parameters**

- `message` (`string`) — The content of the message the player typed in chat.
- `recipient` (`Player`) — **Deprecated.** For whisper messages, this was the Player who was the intended target of the chat message.

### Player.Idled

This event fires approximately two minutes after the engine classifies the
player as idle. Time is the number of seconds that have elapsed since that
point.

This event fires approximately two minutes after the engine classifies the
player as idle. Time is the number of seconds that have elapsed since that
point. The event continues to fire every 30 seconds for as long as the
player remains idle.

Once the player becomes active again, `Idled` stops firing and the elapsed
idle time resets. There is no separate event for the transition back to
activity. If the player goes idle again later, `Idled` waits the same ~2
minutes before firing again.

This event only fires in client scripts, not server scripts; use a
[`Class.RemoteEvent`](RemoteEvent.md) to notify the server of idle players.

Roblox automatically disconnects players that have been idle for at least
20 minutes, so this event is useful for warning players that they will be
disconnected soon, disconnecting players prior to those 20 minutes, or
other away from keyboard (AFK) features.

To track how often automatic disconnects occur, try correlating this event
with occurrences of [`Class.Players.PlayerRemoving`](Players.md).

- **security:** None
- **capabilities:** Players

**Parameters**

- `time` (`double`) — The time in seconds the player has been idle.

### Player.OnTeleport

Fires when the teleport state of a player changes.

This event fires when the [`Enum.TeleportState`](../enums/TeleportState.md) of a player changes. This
event is useful for detecting whether a teleportation was successful.

- **Code samples:** Player-OnTeleport1
- **security:** None
- **capabilities:** Players, Teleport

**Parameters**

- `teleportState` (`TeleportState`) — The new [`Enum.TeleportState`](../enums/TeleportState.md) of the [`Class.Player`](Player.md).
- `placeId` (`int64`) — The ID of the place the [`Class.Player`](Player.md) is being teleported to.
- `spawnName` (`string`) — The name of the spawn to teleport to, if [`Class.TeleportService:TeleportToSpawnByName()`](TeleportService.md) has been used.
