---
title: "PlayerScripts"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlayerScripts.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlayerScripts.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlayerScripts
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 08b37908721a1a699ad704da197e613a9f0b2393473e59b066c7b8b08f5542c9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerScripts

A container for client-side scripts to be run inside [`Class.Player`](Player.md) objects
within the [`Class.Players`](Players.md) service.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

`PlayerScripts` is a container object located inside [`Class.Player`](Player.md) objects
within the [`Class.Players`](Players.md) service. It is created automatically when a player
joins the game and its main purpose is to contain client scripts copied from
the [`Class.StarterPlayerScripts`](StarterPlayerScripts.md) container within the [`Class.StarterPlayer`](StarterPlayer.md)
service.

Unlike the [`Class.Backpack`](Backpack.md) and [`Class.PlayerGui`](PlayerGui.md) containers, the
`PlayerScripts` container is not accessible to the server and server‑side
[`Class.Script`](Script.md) objects will not run when parented to `PlayerScripts`.

## Methods

### PlayerScripts:ClearComputerCameraMovementModes

Unregisters all `ComputerCameraMovementMode` enums from the game's
settings menu.

Removes every [`Enum.ComputerCameraMovementMode`](../enums/ComputerCameraMovementMode.md) currently registered on
this [`Class.PlayerScripts`](PlayerScripts.md) instance, so the in-experience settings menu
offers no computer camera modes until one is registered again with
[`Class.PlayerScripts:RegisterComputerCameraMovementMode()`](PlayerScripts.md). The call
always notifies the settings menu, which rebuilds its camera-mode options
to reflect the now-empty set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Returns**

- `()`

### PlayerScripts:ClearComputerMovementModes

Unregisters all `ComputerMovementMode` enums from the game's settings
menu.

Removes every [`Enum.ComputerMovementMode`](../enums/ComputerMovementMode.md) currently registered on this
[`Class.PlayerScripts`](PlayerScripts.md) instance, so the in-experience settings menu offers
no computer movement modes until one is registered again with
[`Class.PlayerScripts:RegisterComputerMovementMode()`](PlayerScripts.md). The call always
notifies the settings menu, which rebuilds its movement-mode options to
reflect the now-empty set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Returns**

- `()`

### PlayerScripts:ClearTouchCameraMovementModes

Unregisters all `TouchCameraMovementMode` enums from the game's settings
menu.

Removes every [`Enum.TouchCameraMovementMode`](../enums/TouchCameraMovementMode.md) currently registered on this
[`Class.PlayerScripts`](PlayerScripts.md) instance, so the in-experience settings menu offers
no touch camera modes until one is registered again with
[`Class.PlayerScripts:RegisterTouchCameraMovementMode()`](PlayerScripts.md). The call always
notifies the settings menu, which rebuilds its camera-mode options to
reflect the now-empty set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Returns**

- `()`

### PlayerScripts:ClearTouchMovementModes

Unregisters all `TouchMovementMode` enums from the game's settings menu.

Removes every [`Enum.TouchMovementMode`](../enums/TouchMovementMode.md) currently registered on this
[`Class.PlayerScripts`](PlayerScripts.md) instance, so the in-experience settings menu offers
no touch movement modes until one is registered again with
[`Class.PlayerScripts:RegisterTouchMovementMode()`](PlayerScripts.md). The call always
notifies the settings menu, which rebuilds its movement-mode options to
reflect the now-empty set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Returns**

- `()`

### PlayerScripts:RegisterComputerCameraMovementMode

Registers that a computer camera movement mode is available to be selected
from the game menu.

Adds `cameraMovementMode` to the set of [`Enum.ComputerCameraMovementMode`](../enums/ComputerCameraMovementMode.md)
options a player can select in the in-experience settings menu on
mouse-and-keyboard devices. A new [`Class.PlayerScripts`](PlayerScripts.md) instance is
pre-populated with the default computer camera modes
([`Enum.ComputerCameraMovementMode.Default`](../enums/ComputerCameraMovementMode.md),
[`Enum.ComputerCameraMovementMode.Classic`](../enums/ComputerCameraMovementMode.md), and
[`Enum.ComputerCameraMovementMode.Follow`](../enums/ComputerCameraMovementMode.md)); the first call to this method
clears that default set so that only the modes you explicitly register are
offered, and each later call adds one more. Registering a mode notifies
the settings menu so its list of camera options updates.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Parameters**

- `cameraMovementMode` (`ComputerCameraMovementMode`) — The [`Enum.ComputerCameraMovementMode`](../enums/ComputerCameraMovementMode.md) to add to the selectable options in the settings menu.

**Returns**

- `()`

### PlayerScripts:RegisterComputerMovementMode

Registers that a computer movement mode is available to be selected from
the game menu.

Adds `movementMode` to the set of [`Enum.ComputerMovementMode`](../enums/ComputerMovementMode.md) options a
player can select in the in-experience settings menu on mouse-and-keyboard
devices. A new [`Class.PlayerScripts`](PlayerScripts.md) instance is pre-populated with the
default computer movement modes ([`Enum.ComputerMovementMode.Default`](../enums/ComputerMovementMode.md),
[`Enum.ComputerMovementMode.KeyboardMouse`](../enums/ComputerMovementMode.md), and
[`Enum.ComputerMovementMode.ClickToMove`](../enums/ComputerMovementMode.md)); the first call to this method
clears that default set so that only the modes you explicitly register are
offered, and each later call adds one more. Registering a mode notifies
the settings menu so its list of movement options updates.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Parameters**

- `movementMode` (`ComputerMovementMode`) — The [`Enum.ComputerMovementMode`](../enums/ComputerMovementMode.md) to add to the selectable options in the settings menu.

**Returns**

- `()`

### PlayerScripts:RegisterTouchCameraMovementMode

Registers that a touch camera movement mode is available to be selected
from the game menu.

Adds `cameraMovementMode` to the set of [`Enum.TouchCameraMovementMode`](../enums/TouchCameraMovementMode.md)
options a player can select in the in-experience settings menu on touch
devices. A new [`Class.PlayerScripts`](PlayerScripts.md) instance is pre-populated with the
default touch camera modes ([`Enum.TouchCameraMovementMode.Default`](../enums/TouchCameraMovementMode.md),
[`Enum.TouchCameraMovementMode.Classic`](../enums/TouchCameraMovementMode.md), and
[`Enum.TouchCameraMovementMode.Follow`](../enums/TouchCameraMovementMode.md)); the first call to this method
clears that default set so that only the modes you explicitly register are
offered, and each later call adds one more. Registering a mode notifies
the settings menu so its list of camera options updates.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Parameters**

- `cameraMovementMode` (`TouchCameraMovementMode`) — The [`Enum.TouchCameraMovementMode`](../enums/TouchCameraMovementMode.md) to add to the selectable options in the settings menu.

**Returns**

- `()`

### PlayerScripts:RegisterTouchMovementMode

Registers that a touch movement mode is available to be selected from the
game menu.

Adds `movementMode` to the set of [`Enum.TouchMovementMode`](../enums/TouchMovementMode.md) options a
player can select in the in-experience settings menu on touch devices. A
new [`Class.PlayerScripts`](PlayerScripts.md) instance is pre-populated with the default touch
movement modes ([`Enum.TouchMovementMode.Default`](../enums/TouchMovementMode.md),
[`Enum.TouchMovementMode.Thumbstick`](../enums/TouchMovementMode.md), [`Enum.TouchMovementMode.ClickToMove`](../enums/TouchMovementMode.md),
and [`Enum.TouchMovementMode.DynamicThumbstick`](../enums/TouchMovementMode.md)); the first call to this
method clears that default set so that only the modes you explicitly
register are offered, and each later call adds one more. Registering a
mode notifies the settings menu so its list of movement options updates.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input, Players

**Parameters**

- `movementMode` (`TouchMovementMode`) — The [`Enum.TouchMovementMode`](../enums/TouchMovementMode.md) to add to the selectable options in the settings menu.

**Returns**

- `()`
