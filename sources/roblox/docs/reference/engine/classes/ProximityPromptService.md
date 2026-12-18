---
title: "ProximityPromptService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ProximityPromptService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ProximityPromptService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ProximityPromptService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 43eb99b9d0786a44c80c150af58b95480aab3dc6eb8d8fd8993065177528cfb0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProximityPromptService

Allows developers to interact with [`Class.ProximityPrompt`](ProximityPrompt.md) objects in a global
way.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Service, NotBrowsable

## Description

**ProximityPromptService** allows developers to interact with
[`Class.ProximityPrompt`](ProximityPrompt.md) objects in a global way. It may be more convenient to
listen to events through this service rather than on individual
[`Class.ProximityPrompt`](ProximityPrompt.md) objects.

## Properties

### ProximityPromptService.Enabled

Whether [`ProximityPrompts`](ProximityPrompt.md) are enabled, and
therefore shown, in-experience.

This property determines whether [`ProximityPrompts`](ProximityPrompt.md)
are enabled, and therefore shown, in-experience. When false, no prompts
will be shown.

For example, in a round-based system, you can disable prompts at certain
points in the experience to disable proximity-based interactions:

- **Type:** `boolean`
- **Code samples:** ProximityPromptService-Enabled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### ProximityPromptService.MaxIndicatorsVisible

Maximum number of prompt indicators that can be visible at once.

This property sets the maximum number of prompt indicators that can be
visible at the same time. Indicators are lightweight distance hints shown
for [`ProximityPrompts`](ProximityPrompt.md) when the player is within the
prompt's [`MaxIndicatorDistance`](ProximityPrompt.md)
but still outside its
[`MaxActivationDistance`](ProximityPrompt.md).

This property defaults to `16` and is clamped to the range `[0, 64]`.
Because indicators are opt-in per prompt — a prompt's
[`MaxIndicatorDistance`](ProximityPrompt.md) defaults
to `0`, which disables its indicator — this property has no visible effect
unless at least one prompt sets a non-zero
[`MaxIndicatorDistance`](ProximityPrompt.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### ProximityPromptService.MaxPromptsVisible

Maximum number of [`ProximityPrompts`](ProximityPrompt.md) that will be
shown to the player.

This property indicates the maximum number of
[`ProximityPrompts`](ProximityPrompt.md) that will be shown to the player.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Events

### ProximityPromptService.IndicatorHidden

Triggers client-side when a prompt's indicator becomes hidden.

This event triggers client-side in connected local scripts when the
indicator for a [`Class.ProximityPrompt`](ProximityPrompt.md) is no longer visible, such as when
the player moves outside the prompt's
[`MaxIndicatorDistance`](ProximityPrompt.md) or the
prompt is disabled. It is the counterpart to
[`IndicatorShown`](ProximityPromptService.md) and is
convenient for tearing down custom indicator UI globally rather than
connecting to each individual [`Class.ProximityPrompt`](ProximityPrompt.md).

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt whose indicator becomes hidden.

### ProximityPromptService.IndicatorShown

Triggers client-side when a prompt's indicator becomes visible.

This event triggers client-side in connected local scripts when the
indicator for a [`Class.ProximityPrompt`](ProximityPrompt.md) becomes visible, which happens
when the player moves within the prompt's
[`MaxIndicatorDistance`](ProximityPrompt.md) but
remains outside its
[`MaxActivationDistance`](ProximityPrompt.md).
Indicators are opt-in: a prompt only shows one when its
[`MaxIndicatorDistance`](ProximityPrompt.md) is set
greater than `0` (the default of `0` disables the indicator). Listening on
the service rather than on each [`Class.ProximityPrompt`](ProximityPrompt.md) is convenient when
implementing custom indicator UI globally.

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt whose indicator becomes visible.

### ProximityPromptService.PromptButtonHoldBegan

Triggers when the player begins holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button on a
prompt with a non-zero [`HoldDuration`](ProximityPrompt.md).

This event triggers when the player begins holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button on a
prompt with a non-zero [`HoldDuration`](ProximityPrompt.md).

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt that the player begins interacting with.
- `playerWhoTriggered` (`Player`) — The player who holds the key/button.

### ProximityPromptService.PromptButtonHoldEnded

Triggers when the player stops holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button on a
prompt with a non-zero [`HoldDuration`](ProximityPrompt.md).

This event triggers when the player stops holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button on a
prompt with a non-zero [`HoldDuration`](ProximityPrompt.md).

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt that the player stops interacting with.
- `playerWhoTriggered` (`Player`) — The player who releases the held key/button.

### ProximityPromptService.PromptHidden

Triggers client-side when a prompt becomes hidden.

This event triggers client-side in connected local scripts when a prompt
becomes hidden.

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt instance that becomes hidden.

### ProximityPromptService.PromptShown

Triggers client-side when a prompt becomes visible.

This event triggers client-side in connected local scripts when a prompt
becomes visible.

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt instance that becomes visible.
- `inputType` (`ProximityPromptInputType`) — The input that triggered the event.

### ProximityPromptService.PromptTriggered

Triggers when the user interacts with this prompt.

This event triggers when the player completes interaction with a prompt,
either when the [`KeyboardKeyCode`](ProximityPrompt.md)
key/button is pressed, or after a specified amount of time holding the
key/button if the prompt's
[`HoldDuration`](ProximityPrompt.md) is non-zero.

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt that the player interacts with.
- `playerWhoTriggered` (`Player`) — The interacting player.

### ProximityPromptService.PromptTriggerEnded

Triggers when the player stops holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button while
triggering a prompt.

This event triggers when the player stops holding down the
[`KeyboardKeyCode`](ProximityPrompt.md) key/button while
triggering a prompt. This is intended to allow interactions which require
the player to hold a key/button while something happens in-experience.

- **security:** None
- **capabilities:** Input

**Parameters**

- `prompt` (`ProximityPrompt`) — The prompt that the player stops interacting with.
- `playerWhoTriggered` (`Player`) — The player that releases the key/button.
