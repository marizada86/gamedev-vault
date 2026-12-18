---
title: "GuiService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GuiService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GuiService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GuiService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 18f796a94cedf61d46ca3d843df500000f2d883471087b45f5f32943bb5d9fe1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiService

Offers numerous properties and methods for working with
[`GuiObjects`](GuiObject.md), player preferences, and other UI‑related tasks.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`GuiService` offers numerous properties and methods for working with
[`GuiObjects`](GuiObject.md), player preferences, and other UI‑related tasks.

## Properties

### GuiService.AutoSelectGuiEnabled

If activated, the <kbd>Select</kbd> button on a gamepad or
<kbd>Backslash</kbd> will automatically set a GUI as the selected object.

If activated, the <kbd>Select</kbd> button on a gamepad or
<kbd>Backslash</kbd> will automatically set a GUI as the selected object.
Disabling this means that GUI navigation will still work if
[`GuiNavigationEnabled`](GuiService.md) is enabled,
but you will have to set [`SelectedObject`](GuiService.md)
manually to start navigation.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### GuiService.CoreGuiNavigationEnabled

Toggles whether or not objects in the [`Class.CoreGui`](CoreGui.md) can be navigated
using a gamepad.

Toggles whether or not objects in the [`Class.CoreGui`](CoreGui.md) can be navigated
using a gamepad.

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI, Input

### GuiService.GuiNavigationEnabled

Used to enable and disable the default controller GUI navigation.

Used to enable and disable the default controller GUI navigation.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### GuiService.IsModalDialog

Indicates whether a modal dialog is visible.

This property tells whether or not a modal dialog is visible, such as the
game menu or a purchase prompt.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.IsWindows

Indicates whether the user is playing on a computer running Windows.

The IsWindows property defines if the user is playing on a computer
running Windows.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.MenuIsOpen

Returns `true` if any menu of [`Class.CoreGui`](CoreGui.md) is open.

Returns `true` if any menu of [`Class.CoreGui`](CoreGui.md) is open.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### GuiService.PreferredTextSize

Gets the player's preferred text size as an [`Enum.PreferredTextSize`](../enums/PreferredTextSize.md)
value.

Gets the player's preferred text size as an [`Enum.PreferredTextSize`](../enums/PreferredTextSize.md) value
of [`Medium`](../enums/PreferredTextSize.md) (default),
[`Large`](../enums/PreferredTextSize.md),
[`Larger`](../enums/PreferredTextSize.md), or
[`Largest`](../enums/PreferredTextSize.md). This property maps to the
**Text&nbsp;Size** setting available to players from the Roblox and
in‑game **Settings** menus, and it can be combined with
[`Class.Object.GetPropertyChangedSignal()`](Object.md) to detect text size setting
changes for purposes of adjusting UI.

When working with UI elements, note the following behaviors:

- Text that is constrained to a minimum and/or maximum size through a
  [`Class.UITextSizeConstraint`](UITextSizeConstraint.md) will **not** shrink below or expand above
  the set
  [`MinTextSize`](UITextSizeConstraint.md)/[`MaxTextSize`](UITextSizeConstraint.md),
  regardless of the player's text size setting.

- When [`TextScaled`](TextLabel.md) is enabled for a
  [`TextLabel`](TextLabel.md) or
  [`TextButton`](TextButton.md), the element's text will
  **not** be scaled by the
  [`PreferredTextSize`](GuiService.md) value.

- UI elements with [`AutomaticSize`](GuiObject.md) enabled
  will shrink/grow as
  [`PreferredTextSize`](GuiService.md)
  decreases/increases (element bounds will resize to fit the resized
  text).

- When [`TextWrapped`](TextLabel.md) is enabled for a
  [`TextLabel`](TextLabel.md) or
  [`TextButton`](TextButton.md), the element's text will wrap
  to additional lines as
  [`PreferredTextSize`](GuiService.md) increases, within
  limits of the element's absolute size.

- The results returned by [`Class.TextService:GetTextSize()`](TextService.md) and
  [`Class.TextService:GetTextBoundsAsync()`](TextService.md) honor changes related to
  [`PreferredTextSize`](GuiService.md).

- **Type:** `PreferredTextSize`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** GuiService-PreferredTextSize
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.PreferredTransparency

Gets the player's preferred transparency as a number between `0` and `1`.

Gets the player's preferred transparency as a number between `0` and `1`.
This property maps to the **Background&nbsp;Transparency** setting
available to players from the Roblox and in‑experience **Settings** menus,
and it can be combined with [`Class.Object.GetPropertyChangedSignal()`](Object.md) to
detect transparency setting changes for purposes of adjusting UI.

A value of `1` (default) indicates the player prefers the default
background transparency, while a value of `0` indicates the player prefers
fully opaque (non‑transparent) background transparency for improved
readability and contrast. Multiplying a UI element's
[`BackgroundTransparency`](GuiObject.md) with
[`PreferredTransparency`](GuiService.md) is the
recommended approach, such that backgrounds become more opaque as
[`PreferredTransparency`](GuiService.md) approaches
`0`.

- **Type:** `float`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **Code samples:** GuiService-PreferredTransparency
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.ReducedMotionEnabled

Returns `true` if the player has enabled reduced motion.

Returns `true` if the player has enabled reduced motion, indicating that
they want motion effects and animations to be reduced or completely
removed. This property maps to the **Reduce&nbsp;Motion** toggle available
from the Roblox and in‑experience **Settings** menus. See
[accessibility guidelines](../../../production/publishing/accessibility.md#reduced-motion)
for usage recommendations.

- **Type:** `boolean`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.SelectedObject

Sets the [`Class.GuiObject`](GuiObject.md) currently being focused on by the GUI
navigator.

Sets the [`Class.GuiObject`](GuiObject.md) currently being focused on by the GUI
navigator. This may reset to `nil` if the object is off screen.

This property is changed by the
[`SelectionGained`](GuiObject.md) and
[`SelectionLost`](GuiObject.md) events. If you would like to
determine when this property changes without tracking these events for all
GUI elements, you can use the [`Changed`](Object.md) event.

- **Type:** `GuiObject`
- **Code samples:** printing-when-gamepad-selection-changes
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### GuiService.TopbarInset

Used to determine the absolute size and position of unobstructed area
within top bar space.

Returns a [`Datatype.Rect`](../datatypes/Rect.md) object representing the unoccupied area between
the Roblox left-most controls and the edge of the device safe area.

The value is dynamic and can be expected to change based on the visibility
of UI controls such as changing the local player's
[`Health`](Humanoid.md) property, usage of
[`Class.StarterGui:SetCoreGuiEnabled()`](StarterGui.md), changing the size and position of
Roblox UI Controls, and/or others. For this reason, it's recommend that
you detect and react to changes of this property with
[`Class.Object:GetPropertyChangedSignal()`](Object.md).

- **Type:** `Rect`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** GuiService-TopbarInset
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiService.TouchControlsEnabled

Used to enable and disable touch controls and touch control display UI.
Defaults to `true`.

Used to enable and disable touch controls and touch control display UI.
Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI, Input

### GuiService.ViewportDisplaySize

Read-only property which represents the physical rendering size of the
viewport.

Read-only property which represents the physical rendering size of the
viewport:

- [`Enum.DisplaySize.Small`](../enums/DisplaySize.md) — Most tablet/mobile/handheld devices
- [`Enum.DisplaySize.Medium`](../enums/DisplaySize.md) — Most laptops and monitors
- [`Enum.DisplaySize.Large`](../enums/DisplaySize.md) — Most TVs or larger

You can listen for changes to this property through the
[`GetPropertyChangedSignal()`](Object.md)
method to adapt UI to various display sizes.

- **Type:** `DisplaySize`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** GuiService-ViewportDisplaySize
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

## Methods

### GuiService:AddSelectionParent

Creates a selection group where gamepad GUI navigation will only consider
selectable objects that are within the group.

Creates a selection group where gamepad GUI navigation will only consider
selectable objects that are within the group (children of
`selectionParent`). An example is when you have a menu pop open and there
are other selectable objects on the screen, possibly from previous menus,
but you want the user to only be able to select GUI objects in the new
menu.

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `selectionName` (`string`) — A unique name identifying this selection group.
- `selectionParent` (`Instance`) — The [`Class.GuiObject`](GuiObject.md) whose selectable descendants form the navigation group.

**Returns**

- `()`

### GuiService:AddSelectionTuple

**AddSelectionTuple** works similarly to
[`Class.GuiService:AddSelectionParent()`](GuiService.md), but you can give it a tuple of
[`Class.GuiObject`](GuiObject.md) that you want to be contained in the group.

Beware that the second argument is _not_ a table, but rather the first of
several [`Class.GuiObject`](GuiObject.md) in the tuple. To pass the contents of a table,
use `unpack`/`table.unpack`:

```lua
local frame = script.Parent
-- Passing various GuiObject individually
GuiService:AddSelectionTuple("InventoryButtons", frame.Sort, frame.Trash, frame.Drop)
-- Unpacking a table of GuiObject (unpack/table.unpack are equivalent)
local inventoryButtons = { frame.Sort, frame.Trash, frame.Drop }
GuiService:AddSelectionTuple("InventoryButtons", unpack(inventoryButtons))
```

Functions similarly to [`Class.GuiService:AddSelectionParent()`](GuiService.md), but you
can give it a tuple of [`Class.GuiObject`](GuiObject.md) that you want to be contained in
the group.

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `selectionName` (`string`) — The name of the added selection.
- `selections` (`Tuple`) — The selection(s) added.

**Returns**

- `()`

### GuiService:CloseInspectMenu

Closes the avatar inspection menu, if open.

This method closes the
[Avatar Inspect Menu](../../../players/avatar-inspect-menu.md), if open,
when run from a [`Class.LocalScript`](LocalScript.md).

###### See Also

- [`InspectPlayerFromHumanoidDescription()`](GuiService.md)
  which allows the avatar inspection menu to appear showing the assets
  listed in a [`Class.HumanoidDescription`](HumanoidDescription.md) object.

- [`InspectPlayerFromUserId()`](GuiService.md)
  which allows the avatar inspection menu to appear showing the user that
  has the given [`UserId`](Player.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`

### GuiService:DismissNotification

Dismisses a notification previously shown by
[`SendNotification()`](GuiService.md).

Dismisses the notification identified by `notificationId`, which is the
string returned when the notification was created with
[`SendNotification()`](GuiService.md). If the
notification was created with an `OnDismiss` callback, that callback is
invoked. Returns `true` when a matching notification is found and
dismissed, or `false` when no active notification has the given
`notificationId`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `notificationId` (`string`) — The identifier returned by [`SendNotification()`](GuiService.md) for the notification to dismiss.

**Returns**

- `boolean` — `true` if a matching notification was found and dismissed; `false` if no active notification has the given `notificationId`.

### GuiService:GetEmotesMenuOpen

Checks if the player emotes menu is open.

Returns a boolean indicating whether or not the player emotes menu is
open. You can open or close the emotes menu by calling the
[`SetEmotesMenuOpen()`](GuiService.md) method.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `boolean` — Whether the emotes menu is open.

### GuiService:GetGameplayPausedNotificationEnabled

Returns whether or not the [`Class.Player.GameplayPaused`](Player.md) notification has
been disabled.

This method returns whether or not the [`Class.Player.GameplayPaused`](Player.md)
notification has been disabled through
[`SetGameplayPausedNotificationEnabled()`](GuiService.md).

See also [`Class.Workspace.StreamingIntegrityMode`](Workspace.md) and
[`Enum.StreamingIntegrityMode`](../enums/StreamingIntegrityMode.md) for more details on when gameplay is paused.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `boolean` — Whether or not the [`Class.Player.GameplayPaused`](Player.md) notification has been disabled.

### GuiService:GetGuiInset

Returns two [`Datatype.Vector2`](../datatypes/Vector2.md) values representing the inset of user GUIs
in pixels, from the top‑left corner of the screen and the bottom‑right
corner of the screen respectively.

Returns two [`Datatype.Vector2`](../datatypes/Vector2.md) values representing the inset of user GUIs
in pixels, from the top‑left corner of the screen and the bottom‑right
corner of the screen respectively.

Note that the inset values supplied by this method only take effect on
[`ScreenGuis`](ScreenGui.md) that have their
[`IgnoreGuiInset`](ScreenGui.md) property set to `false`.

- **Code samples:** GuiService-GetGuiInset
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Tuple` — A tuple of two [`Datatype.Vector2`](../datatypes/Vector2.md) values describing the current specified GUI inset.

### GuiService:GetInsetArea

Takes an [`Enum.ScreenInsets`](../enums/ScreenInsets.md) value and returns a [`Datatype.Rect`](../datatypes/Rect.md)
describing the inset region, relative to the
[`CoreUISafeInsets`](../enums/ScreenInsets.md) area.

Takes an [`Enum.ScreenInsets`](../enums/ScreenInsets.md) value and returns a [`Datatype.Rect`](../datatypes/Rect.md)
describing the inset region relative to the
[`CoreUISafeInsets`](../enums/ScreenInsets.md) area, effectively
the usable rectangle for a particular [`Enum.ScreenInsets`](../enums/ScreenInsets.md) area.

On a mobile device screen, for example, querying
`GetInsetArea(Enum.ScreenInsets.None)` may return a result such as
`-59, -58, 792, 334`, meaning the usable rectangle for
[`Enum.ScreenInsets.None`](../enums/ScreenInsets.md) has a top‑left corner `59` pixels left and `58`
pixels up from the top‑left corner of the core UI area, and a bottom‑right
corner `792` pixels right and `334` pixels down from the top‑left corner
of the core UI area.

*[image not included]*

- **Code samples:** GuiService-GetInsetArea
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `screenInsets` (`ScreenInsets`) — The [`Enum.ScreenInsets`](../enums/ScreenInsets.md) value indicating which inset area to query.

**Returns**

- `Rect` — A [`Datatype.Rect`](../datatypes/Rect.md) of the usable region for the specified [`Enum.ScreenInsets`](../enums/ScreenInsets.md) area.

### GuiService:GetInspectMenuEnabled

Returns whether the avatar inspection menu is enabled.

This method returns whether the
[Avatar Inspect Menu](../../../players/avatar-inspect-menu.md) is
currently enabled. The feature is enabled by default and can be disabled
using the
[`SetInspectMenuEnabled()`](GuiService.md) method.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `boolean` — Whether the avatar inspection menu is enabled.

### GuiService:InspectPlayerFromHumanoidDescription

Allows the avatar inspection menu to appear showing the assets listed in a
[`Class.HumanoidDescription`](HumanoidDescription.md) object.

This method allows the
[Avatar Inspect Menu](../../../players/avatar-inspect-menu.md) to appear
showing the assets listed in a [`Class.HumanoidDescription`](HumanoidDescription.md) object. This
allows further customization with what is shown in the inspection menu
when players inspect other players in your experience.

See also
[`InspectPlayerFromUserId()`](GuiService.md)
which allows the avatar inspection menu to appear showing the user that
has the given [`UserId`](Player.md).

- **Code samples:** opening-an-inspect-menu-with-a-humanoiddescription
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, AvatarAppearance

**Parameters**

- `humanoidDescription` (`Instance`) — A [`Class.HumanoidDescription`](HumanoidDescription.md) object that contains the assets to show in the inspection menu.
- `name` (`string`) — The name of the player being inspected to show in the menu.

**Returns**

- `()`

### GuiService:InspectPlayerFromUserId

Allows the avatar inspection menu to appear showing the user that has the
given [`UserId`](Player.md).

This method allows the
[Avatar Inspect Menu](../../../players/avatar-inspect-menu.md) to appear
showing the user that has the given [`UserId`](Player.md). This is
especially useful when you want to inspect players who aren't in the
current experience.

See also
[`InspectPlayerFromHumanoidDescription()`](GuiService.md)
which allows you to bring up the avatar inspection menu showing the assets
listed in a [`Class.HumanoidDescription`](HumanoidDescription.md) object.

- **Code samples:** opening-the-inspect-menu-for-a-userid
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, AvatarAppearance

**Parameters**

- `userId` (`User`) — The [`UserId`](Player.md) of the player to inspect.

**Returns**

- `()`

### GuiService:IsTenFootInterface

Returns `true` if the client is using the ten foot interface, a special
version of Roblox's UI exclusive to consoles.

Returns `true` if the client is using the ten foot interface, a special
version of Roblox's UI exclusive to consoles.

Note that you should **not** use this property in an attempt to verify if
the player is on a console or not. Instead, consider reading
[`ViewportDisplaySize`](GuiService.md). This method is
hardcoded to return `true` whenever the client runs on a console,
regardless of how the player is actually interacting with the device,
making it an unreliable proxy for rendering context.

- **Deprecated:** This method has been superseded by the
[`ViewportDisplaySize`](GuiService.md) property which
represents the internally‑categorized rendering size of the viewport.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `boolean` — `true` if the client is using the ten foot interface (console UI mode); `false` otherwise.

### GuiService:RemoveSelectionGroup

Removes a group that was created with
[`AddSelectionParent()`](GuiService.md) or
[`AddSelectionTuple()`](GuiService.md).

Removes a group that was created with
[`AddSelectionParent()`](GuiService.md) or
[`AddSelectionTuple()`](GuiService.md).

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `selectionName` (`string`) — The name of the selection group to remove.

**Returns**

- `()`

### GuiService:Select

Sets [`Class.GuiService.SelectedObject`](GuiService.md) to a child of a provided instance
that is the [`Class.PlayerGui`](PlayerGui.md) or its descendants.

When called on an instance `selectionParent` that is the [`Class.PlayerGui`](PlayerGui.md)
or a descendant of it, the engine searches all available selectable,
visible and on-screen [`GuiObjects`](GuiObject.md) that are descendants of
`selectionParent` and sets the
[`SelectedObject`](GuiService.md) to the [`Class.GuiObject`](GuiObject.md)
with the smallest [`SelectionOrder`](GuiObject.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `selectionParent` (`Instance`) — The parent of selection whose descendants are searched.

**Returns**

- `()`

### GuiService:SendNotification

Displays a notification described by `notificationInfo` and returns a
unique identifier for it.

Displays a notification built from the `notificationInfo` dictionary using
Roblox's native notification UI, and returns a unique identifier string
for the notification. The following fields of `notificationInfo` are
recognized:

<table>
<thead>
  <tr>
  	<th>Field</th>
  	<th>Type</th>
  	<th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
  	<td><code>Title</code></td>
  	<td><code>string</code></td>
  	<td>The notification's title text.</td>
  </tr>
  <tr>
  	<td><code>Text</code></td>
  	<td><code>string</code></td>
  	<td>The notification's body text.</td>
  </tr>
  <tr>
  	<td><code>Icon</code></td>
  	<td><code>string</code></td>
  	<td>An image asset to display with the notification.</td>
  </tr>
  <tr>
  	<td><code>Buttons</code></td>
  	<td><code>{[ButtonInfo]}</code></td>
  	<td>An array of button definitions. Each entry is a table with a <code>Text</code> (<code>string</code>), a <code>ButtonType</code> (<code>Enum.NotificationButtonType</code>), and an <code>OnActivated</code> (<code>function</code>) callback invoked when the button is pressed.</td>
  </tr>
  <tr>
  	<td><code>OnDisplay</code></td>
  	<td><code>function</code></td>
  	<td>Invoked when the notification is shown.</td>
  </tr>
  <tr>
  	<td><code>OnDismiss</code></td>
  	<td><code>function</code></td>
  	<td>Invoked when the notification is dismissed.</td>
  </tr>
</tbody>
</table>

The returned identifier can be passed to
[`DismissNotification()`](GuiService.md) to dismiss
the notification programmatically; an empty string is returned if the
notification could not be queued.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `notificationInfo` (`NotificationInfo`) — A dictionary describing the notification. Recognized fields are `Title` (string), `Text` (string), `Icon` (string), `Buttons` (an array of button tables, each with a `Text` string, a `ButtonType` `Enum.NotificationButtonType` value, and an `OnActivated` callback), and `OnDisplay`/`OnDismiss` callback functions.

**Returns**

- `string` — A unique identifier string for the notification, which can be passed to [`DismissNotification()`](GuiService.md). Returns an empty string if the notification could not be queued.

### GuiService:SetEmotesMenuOpen

Opens or closes the player emotes menu.

Opens or closes the player emotes menu.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `isOpen` (`boolean`) — Whether to open (`true`) or close (`false`) the emotes menu.

**Returns**

- `()`

### GuiService:SetGameplayPausedNotificationEnabled

Lets you disable the built-in notification when a player's gameplay is
paused.

This method lets you disable the built-in notification when a player's
gameplay is paused. You can then add in your own UI and customize it.

You can query whether the notification is enabled by calling the
[`GetGameplayPausedNotificationEnabled()`](GuiService.md)
method.

See also [`Class.Workspace.StreamingIntegrityMode`](Workspace.md) and
[`Enum.StreamingIntegrityMode`](../enums/StreamingIntegrityMode.md) for more details on when gameplay is paused.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `enabled` (`boolean`) — Whether or not the built-in notification GUI is disabled.

**Returns**

- `()`

### GuiService:SetInspectMenuEnabled

Allows you to enable or disable the avatar inspection menu.

This method allows you to enable or disable the
[Avatar Inspect Menu](../../../players/avatar-inspect-menu.md). The
feature is enabled by default.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `enabled` (`boolean`) — A boolean indicating whether to enable or disable the menu.

**Returns**

- `()`

## Events

### GuiService.MenuClosed

Fires when the user **closes** the Roblox [`Class.CoreGui`](CoreGui.md) escape menu.

Fires when the user **closes** the Roblox [`Class.CoreGui`](CoreGui.md) escape menu.

- **security:** None
- **capabilities:** UI

### GuiService.MenuOpened

Fires when the user **opens** the Roblox [`Class.CoreGui`](CoreGui.md) escape menu.

Fires when the user **opens** the Roblox [`Class.CoreGui`](CoreGui.md) escape menu.

- **security:** None
- **capabilities:** UI
