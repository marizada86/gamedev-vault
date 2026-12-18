---
title: "ProximityPrompt"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ProximityPrompt.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ProximityPrompt.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ProximityPrompt
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09c62ad4ba5cb22a8e8bbf23d6bc4e632a0a4221652e52d1a025788c46208fe0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProximityPrompt

An object that lets you prompt players to interact with an object in the 3D
world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** using-a-proximity-prompt-with-a-seat, generating-a-custom-proximity-prompt, healing-proximity-prompt

## Description

The **ProximityPrompt** instance lets you prompt players to interact with an
object in the 3D world, such as opening a door or picking up an item. A
[`Class.ProximityPrompt`](ProximityPrompt.md) object works when parented to a [`Class.BasePart`](BasePart.md),
[`Class.Attachment`](Attachment.md), or [`Class.Model`](Model.md) (with
[`PrimaryPart`](Model.md) set) in the workspace. When the player's
character approaches, a UI appears to prompt them for input.

Prompts consist of three primary elements, each of which can be controlled by
the noted properties. The default UI can be swapped out for your own custom
appearance as outlined in [`Style`](ProximityPrompt.md).

*[image not included]*

<table>
<thead>
  <tr>
    <td>Property</td>
    <td>Description</td>
    <td>Default</td>
  </tr>
</thead>
<tbody>
  <tr>
    <td><code>Class.ProximityPrompt.ObjectText|ObjectText</code></td>
    <td>An optional name for the object being interacted with.</td>
    <td></td>
  </tr>
  <tr>
    <td><code>Class.ProximityPrompt.ActionText|ActionText</code></td>
    <td>An optional action name shown to the player.</td>
    <td>Interact</td>
  </tr>
  <tr>
    <td><code>Class.ProximityPrompt.KeyboardKeyCode|KeyboardKeyCode</code></td>
    <td>The keyboard key which will trigger the prompt.</td>
    <td>E</td>
  </tr>
  <tr>
    <td><code>Class.ProximityPrompt.GamepadKeyCode|GamepadKeyCode</code></td>
    <td>The gamepad button which will trigger the prompt.</td>
    <td>ButtonX</td>
  </tr>
</tbody>
</table>

You can connect to proximity prompt events either on the
[`Class.ProximityPrompt`](ProximityPrompt.md) object itself or globally through
[`Class.ProximityPromptService`](ProximityPromptService.md). The [`Class.ProximityPromptService`](ProximityPromptService.md) allows you
to manage all proximity prompt behavior from one location, preventing any need
for duplicate code in your experience.

For more information regarding proximity prompts, see the
[Proximity Prompts](../../../ui/proximity-prompts.md) guide.

## Properties

### ProximityPrompt.ActionText

The action text shown to the user.

This property determines the action text shown to the user.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.AutoLocalize

Whether the prompt's [`Class.ProximityPrompt.ActionText`](ProximityPrompt.md) and
[`Class.ProximityPrompt.ObjectText`](ProximityPrompt.md) will be localized according to the
[`Class.ProximityPrompt.RootLocalizationTable`](ProximityPrompt.md).

This property determines whether the prompt's
[`Class.ProximityPrompt.ActionText`](ProximityPrompt.md) and [`Class.ProximityPrompt.ObjectText`](ProximityPrompt.md)
will be localized according to the
[`Class.ProximityPrompt.RootLocalizationTable`](ProximityPrompt.md). When set to true,
localization will be applied.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.ClickablePrompt

Whether the prompt can be activated by clicking/tapping on the prompt UI.

This property determines whether the prompt can be activated by
clicking/tapping on the prompt's UI. When set to false, the prompt cannot
be activated by click/tap except on mobile.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.Enabled

Whether or not this prompt should be shown.

This property indicates whether or this [`Class.ProximityPrompt`](ProximityPrompt.md) should be
shown.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.Exclusivity

Used to customize which prompts can be shown at the same time.

This property is used to customize which prompts can be shown at the same
time.

- **Type:** `ProximityPromptExclusivity`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.GamepadKeyCode

The gamepad button the player should press to trigger the prompt.

This property determines the gamepad button the player should press to
trigger the [`ProximityPrompt`](ProximityPrompt.md). Default is
**ButtonX**.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.HoldDuration

The duration, in seconds, that the player must hold the button/key down to
trigger the prompt.

This property indicates the duration, in seconds, that the player must
hold the button/key down to trigger the prompt.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.KeyboardKeyCode

The key the player should press to trigger the prompt.

This property determines the key the player should press to trigger the
[`ProximityPrompt`](ProximityPrompt.md). Default is <kbd>E</kbd>.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.MaxActivationDistance

The maximum distance a Player's [`character`](Player.md) can be
from the [`Class.ProximityPrompt`](ProximityPrompt.md) for the prompt to appear.

This property determines the maximum distance a Player's
[`character`](Player.md) can be from the [`Class.ProximityPrompt`](ProximityPrompt.md)
for the prompt to appear.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.MaxIndicatorDistance

The maximum distance at which a lightweight indicator for the prompt is
shown, hinting at a nearby interaction before the player is close enough
to trigger it.

The maximum distance a player's [`character`](Player.md) can be
from the [`Class.ProximityPrompt`](ProximityPrompt.md) for a lightweight indicator to appear. An
indicator is shown while the player is farther than
[`Class.ProximityPrompt.MaxActivationDistance`](ProximityPrompt.md) but no farther than
**MaxIndicatorDistance**, hinting that an interaction is nearby before the
prompt itself becomes active.

The default is `0`, which disables the indicator; an indicator only
appears when this property is set to a value greater than `0`. The number
of indicators shown at once is capped by
[`Class.ProximityPromptService.MaxIndicatorsVisible`](ProximityPromptService.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.ObjectText

An optional property that determines the object name text shown to the
user.

This optional property determines the optional object name text shown to
the user.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.RequiresLineOfSight

Whether the prompt is hidden if the path between the player's
[`Class.Camera`](Camera.md) and object parented to the [`Class.ProximityPrompt`](ProximityPrompt.md) is
obstructed.

This property indicates whether the prompt is hidden if the path between
the player's [`Class.Camera`](Camera.md) and object parented to the
[`Class.ProximityPrompt`](ProximityPrompt.md) is obstructed. If true, this prompt will only be
shown if there is a clear path from the camera to the object.

The parent [`Class.Part`](Part.md) or [`Class.Model`](Model.md) of the prompt will be excluded
from this check.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.RootLocalizationTable

A reference to a [`Class.LocalizationTable`](LocalizationTable.md) to be used to apply automated
localization to this prompt's [`Class.ProximityPrompt.ActionText`](ProximityPrompt.md) and
[`Class.ProximityPrompt.ObjectText`](ProximityPrompt.md).

This property serves as a reference to the [`Class.LocalizationTable`](LocalizationTable.md) used
to apply automated localization to the prompt's
[`Class.ProximityPrompt.ActionText`](ProximityPrompt.md) and [`Class.ProximityPrompt.ObjectText`](ProximityPrompt.md).
In order for this to apply, [`Class.ProximityPrompt.AutoLocalize`](ProximityPrompt.md) must be
set.

Developers can set this to reference a LocalizationTable anywhere in the
[`Class.DataModel`](DataModel.md). It is not required to be a child of
[`Class.LocalizationService`](LocalizationService.md). If there is no translation available in the
referenced table it will look for a translation in the parent of that
table, if it is also a LocalizationTable, and so on.

- **Type:** `LocalizationTable`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.Style

The style of the prompt's UI.

This property indicates the prompt's style. When set to Custom, no default
UI will be provided.

The provided UI can be swapped out for a custom UI. In order to do this,
set Style to Custom. Then, listen to the
[`Class.ProximityPrompt.PromptShown`](ProximityPrompt.md) and
[`Class.ProximityPrompt.PromptHidden`](ProximityPrompt.md) events in a [`Class.LocalScript`](LocalScript.md),
where developers should create and tear down the UI.

Developers may also use [`Class.ProximityPrompt.PromptButtonHoldBegan`](ProximityPrompt.md) and
[`Class.ProximityPrompt.PromptButtonHoldEnded`](ProximityPrompt.md) in order to utilize the
[`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md) progress animation feature.

- **Type:** `ProximityPromptStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

### ProximityPrompt.UIOffset

The pixel offset applied to the prompt's UI.

This property indicates the pixel offset applied to the prompt's UI.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Input

## Methods

### ProximityPrompt:InputHoldBegin

Fires a signal indicating that the user began pressing the prompt GUI
button.

This function triggers a signal indicating that the user began pressing
the [`Class.ProximityPrompt`](ProximityPrompt.md) prompt button. It should be used by developers
who wish to customize the prompt and trigger it from a prompt GUI button
press.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Input

**Returns**

- `()`

### ProximityPrompt:InputHoldEnd

Fires a signal indicating that the user ended pressing the prompt GUI
button.

A counterpoint to [`Class.ProximityPrompt:InputHoldBegin()`](ProximityPrompt.md), this signals
that the user ended pressing the prompt GUI button.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Input

**Returns**

- `()`

## Events

### ProximityPrompt.IndicatorHidden

Fires on the client when a lightweight indicator for the prompt is no
longer shown.

Fires client-side when a lightweight indicator for this
[`Class.ProximityPrompt`](ProximityPrompt.md) is hidden, which occurs when the player's
[`character`](Player.md) moves farther than
[`Class.ProximityPrompt.MaxIndicatorDistance`](ProximityPrompt.md) from the prompt or the prompt
itself becomes active. Use this event to tear down a custom indicator UI.

As with [`Class.ProximityPrompt.IndicatorShown`](ProximityPrompt.md), indicators only appear
when [`Class.ProximityPrompt.MaxIndicatorDistance`](ProximityPrompt.md) is set to a value
greater than `0`; it defaults to `0`.

- **security:** None
- **capabilities:** UI, Input

### ProximityPrompt.IndicatorShown

Fires on the client when a lightweight indicator for the prompt becomes
visible.

Fires client-side when a lightweight indicator for this
[`Class.ProximityPrompt`](ProximityPrompt.md) becomes visible, which occurs when the player's
[`character`](Player.md) is within
[`Class.ProximityPrompt.MaxIndicatorDistance`](ProximityPrompt.md) of the prompt but still
farther away than [`Class.ProximityPrompt.MaxActivationDistance`](ProximityPrompt.md). Listen to
this event to render a custom indicator UI.

Because [`Class.ProximityPrompt.MaxIndicatorDistance`](ProximityPrompt.md) defaults to `0`,
indicators are disabled unless you set it to a value greater than `0`.

- **security:** None
- **capabilities:** UI, Input

### ProximityPrompt.PromptButtonHoldBegan

Triggered when a player begins holding down the
[`key`](ProximityPrompt.md)/button connected to a prompt
with a non-zero [`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md).

This event triggers when a player begins holding down the
[`key`](ProximityPrompt.md)/button on a prompt with a
non-zero [`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md). One possible usage includes
to animate a hold progress bar.

- **security:** None
- **capabilities:** UI, Input

**Parameters**

- `playerWhoTriggered` (`Player`) — The [`Class.Player`](Player.md) who begins holding down the prompt button.

### ProximityPrompt.PromptButtonHoldEnded

Triggers when the player ends holding down the button on a prompt with a
non-zero [`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md).

This event triggers when the player ends holding down the button on a
prompt with a non-zero [`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md). One possible
usage includes to animate a hold progress bar.

- **security:** None
- **capabilities:** UI, Input

**Parameters**

- `playerWhoTriggered` (`Player`) — The player who ended the input hold.

### ProximityPrompt.PromptHidden

Triggers when the [`prompt`](ProximityPrompt.md) becomes hidden.

This event triggers when the [`prompt`](ProximityPrompt.md) becomes
hidden. This event is triggered client-side for `LocalScripts`.

- **security:** None
- **capabilities:** UI, Input

### ProximityPrompt.PromptShown

Triggers when the [`prompt`](ProximityPrompt.md) becomes visible.

This event triggers when the [`prompt`](ProximityPrompt.md) becomes
visible. This event is triggered client-side for `LocalScripts`.

- **security:** None
- **capabilities:** UI, Input

**Parameters**

- `inputType` (`ProximityPromptInputType`) — The input that triggers the prompt.

### ProximityPrompt.Triggered

Triggered when the prompt
[`key`](ProximityPrompt.md)/button is pressed, or after a
specified amount of time holding the button, if
[`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md) is used.

This event is triggered when the prompt
[`key`](ProximityPrompt.md)/button is pressed, or after a
specified amount of time holding the button, if
[`Class.ProximityPrompt.HoldDuration`](ProximityPrompt.md) is used.

- **security:** None
- **capabilities:** UI, Input

**Parameters**

- `playerWhoTriggered` (`Player`) — The [`Class.Player`](Player.md) who triggered the prompt.

### ProximityPrompt.TriggerEnded

Triggers when [`key`](ProximityPrompt.md)/button is
released, for longer events where the user is required to hold down the
button.

This event is triggered when the
[`key`](ProximityPrompt.md)/button is released, for longer
events where the user is required to hold down the button (e.g. heal
another player over time.)

- **security:** None
- **capabilities:** UI, Input

**Parameters**

- `playerWhoTriggered` (`Player`) — The [`Class.Player`](Player.md) who released the key/button, ending the trigger event.
