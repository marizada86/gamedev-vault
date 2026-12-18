---
title: "Dialog"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Dialog.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Dialog.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Dialog
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1cd6f1cfc12613c802d3b6948a0bb4ccb57be061408efb1423ba9a69b201173
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Dialog

Creates NPC billboard-style dialog bubbles.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The Dialog object allows users to create non-player characters (NPCs) that
players can talk to using a list of choices. The Dialog object can be inserted
into a part such as a Humanoid's head, and then a player will see a speech
bubble above the part that they can click on to start a conversation. The
creator of a place can choose what choices the player can say by inserting
[`Class.DialogChoice`](DialogChoice.md) objects into the dialog.

## Properties

### Dialog.BehaviorType

Sets whether the Dialog can be used by multiple players at once.

The BehaviorType of a Dialog determines whether multiple players can
interact with a dialog at once. The default value for this property is
SinglePlayer.

###### SinglePlayer

When a Dialog is configured to SinglePlayer, only one player can interact
with it at a time. As soon as a player engages with a dialog, other
players will not be able to initiate the dialog until the first player is
finished.

While a player is engaged with a dialog, the other players will see the
dialog choices of the player who started the dialog, along with the
responses.

###### MultiplePlayers

When a Dialog is set to MultiplePlayers, any player can initiate a dialog
at any time, even if another player has already initiated the dialog.
Unlike SinglePlayer however, Dialogs set to MultiplePlayers will not show
the dialog choices and responses to anyone but the player in the
conversation.

- **Type:** `DialogBehaviorType`
- **Code samples:** Dialog-BehaviorType
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.ConversationDistance

The furthest distance that a player can be from the Dialog's parent to
start a conversation.

The maximum distance in studs between the player's character and the
Dialog's parent [`Class.BasePart`](BasePart.md) at which the player can click on the
speech bubble to begin or continue a conversation. If the player moves
further than this distance from the parent part, they cannot initiate the
dialog. The engine uses this value to select the nearest available Dialog
when multiple are in range.

Default is 25.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.GoodbyeChoiceActive

Toggles whether the goodbye option will be displayed.

Toggles whether the goodbye option will be displayed. If true, the dialog
will display the content of [`Class.Dialog.GoodbyeDialog`](Dialog.md) as the last
option after other dialog choices. Clicking on the goodbye option will
exit the dialog.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.GoodbyeDialog

Sets the sentence that the dialog will show to the player when the chat
ends.

The text displayed as the goodbye option at the bottom of the dialog
choices list. When [`Class.Dialog.GoodbyeChoiceActive`](Dialog.md) is true, this string
appears as the final selectable choice; clicking it ends the conversation.
When [`Class.Dialog.GoodbyeChoiceActive`](Dialog.md) is false, this property has no
visible effect.

Default is an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.InitialPrompt

Sets the first sentence that the dialog will show to the player, once a
chat is commenced.

The text that the NPC displays inside the speech bubble when a player
first begins the conversation. This is the opening line that appears
before the player selects from [`Class.DialogChoice`](DialogChoice.md) options nested under
this Dialog.

Default is an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.InUse

If true, this dialog is being used by at least one player.

A read-only runtime indicator that is true whenever at least one player is
currently engaged in this dialog conversation. The engine sets this to
true when a player begins talking and resets it to false when all
participants leave. This property is not serialized and always starts as
false when the place loads. Scripts can read this property but cannot set
it directly.

Default is false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### Dialog.Purpose

Sets the icon that the initial dialog displays.

Controls which icon appears on the dialog's speech bubble indicator.
Accepts a value from the [`Enum.DialogPurpose`](../enums/DialogPurpose.md) enum:

- **Quest** -- displays an exclamation mark (!)
- **Help** -- displays a question mark (?)
- **Shop** -- displays a dollar sign ($)

Default is Help.

- **Type:** `DialogPurpose`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.Tone

Sets the color of the NPC's speech bubble.

Controls the color accent on the dialog's speech bubble. Accepts a value
from the [`Enum.DialogTone`](../enums/DialogTone.md) enum:

- **Neutral** -- blue accent bar
- **Friendly** -- green accent bar
- **Enemy** -- red accent bar

Default is Neutral.

- **Type:** `DialogTone`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.TriggerDistance

Sets the maximum distance that a dialog can be triggered from.

The maximum distance in studs from the Dialog's parent [`Class.BasePart`](BasePart.md) at
which the dialog's trigger indicator becomes visible to a player. When a
player's character is within this distance, the speech bubble icon appears
over the parent part, inviting interaction. The value is clamped between 0
and 400.

Default is 0, which effectively disables the distance-based trigger
indicator; the player must be within [`Class.Dialog.ConversationDistance`](Dialog.md)
to see and interact with the dialog.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Dialog.TriggerOffset

Sets the offset of the dialog relative to the dialog's parent.

A [`Datatype.Vector3`](../datatypes/Vector3.md) offset in studs that shifts the position of the
dialog's speech bubble indicator relative to the Dialog's parent
[`Class.BasePart`](BasePart.md). Use this to position the indicator above or beside the
NPC rather than at the part's center. This property participates in model
scaling.

Default is (0, 0, 0).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### Dialog:GetCurrentPlayers

Returns a list of players currently using the Dialog.

The GetCurrentPlayers function of a Dialog will return a list of
[`Class.Player`](Player.md) currently using the Dialog. If there are no players using
the dialog then the returned list will be empty.

- **Code samples:** Dialog-GetCurrentPlayers1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Instances` — A list of [`Class.Player`](Player.md) objects currently engaged in the Dialog.

## Events

### Dialog.DialogChoiceSelected

Fired when a player chooses something to say, through a [`Class.Dialog`](Dialog.md)
instance.

Fired when a player chooses something to say, through a [`Class.Dialog`](Dialog.md)
instance.

This event is client-side only and will not fire on the server. It should
be connected to in either a [`Class.LocalScript`](LocalScript.md) or a [`Class.ModuleScript`](ModuleScript.md)
required by a [`Class.LocalScript`](LocalScript.md).

- **security:** None
- **capabilities:** UI

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) who made the selection.
- `dialogChoice` (`Instance`) — The [`Class.DialogChoice`](DialogChoice.md) that was selected by the player.
