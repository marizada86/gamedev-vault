---
title: "VoiceChatService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VoiceChatService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VoiceChatService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VoiceChatService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24056f88c5b0579f5b09f622684b077b30cbc4b58bfc844037719b3e7a2d22b4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VoiceChatService

**VoiceChatService** is responsible for voice chat's high-level functionality.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

**VoiceChatService** is responsible for voice chat's high-level functionality.
This mostly consists of configuration options, and functions that are not
specifically-controlled by more-specific instances.

## Properties

### VoiceChatService.DefaultDistanceAttenuation

Determines which distance attenuation curve the default voice chat setup
uses when [`Class.AudioDeviceInput`](AudioDeviceInput.md) and [`Class.AudioEmitter`](AudioEmitter.md) objects are
generated.

This property controls the default distance attenuation curve assigned to
any generated [`Class.AudioEmitter`](AudioEmitter.md) instances in the default voice chat
setup.

This property only has an effect if
[`EnableDefaultVoice`](VoiceChatService.md) and
[`UseAudioApi`](VoiceChatService.md) are both enabled, since
no [`AudioEmitters`](AudioEmitter.md) are otherwise generated.

- **Type:** `VoiceChatDistanceAttenuationType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Chat, PluginOrOpenCloud

### VoiceChatService.EnableDefaultVoice

Controls whether each voice-eligible player can be heard as though they
were speaking through their character.

When enabled, each voice-eligible player can be heard as though they were
speaking through their character. The implementation details of the voice
setup depend on [`UseAudioApi`](VoiceChatService.md).

When [`UseAudioApi`](VoiceChatService.md) is
[`Enabled`](../enums/AudioApiRollout.md), disabling this property disables the
default setup, but [`Class.AudioDeviceInput`](AudioDeviceInput.md) will still work. Conversely,
when [`UseAudioApi`](VoiceChatService.md) is
[`Disabled`](../enums/AudioApiRollout.md), disabling the default voice setup
effectively disables voice chat altogether.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Chat, PluginOrOpenCloud

### VoiceChatService.EnableVoiceVolumeControls

Controls whether Roblox's built-in voice chat volume controls are
available to players.

This [`Enum.RolloutState`](../enums/RolloutState.md) property controls whether Roblox's built-in voice
chat volume controls are available to players, including a global voice
chat volume slider and per-user volume adjustments.

When set to [`Enabled`](../enums/RolloutState.md), these controls are available to
players. When set to [`Disabled`](../enums/RolloutState.md), the built-in controls
are hidden, though creators can still implement their own custom voice
volume controls. [`Default`](../enums/RolloutState.md) follows the default for this
feature.

If [`UseAudioApi`](VoiceChatService.md) is disabled, this
property has no effect and built-in controls will be hidden.

- **Type:** `RolloutState`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Chat

### VoiceChatService.UseAudioApi

Controls whether voice chat is represented and controlled by
[`Class.AudioDeviceInput`](AudioDeviceInput.md) objects.

If [`Enabled`](../enums/AudioApiRollout.md), the voice chat setup is represented and
controlled by [`Class.AudioDeviceInput`](AudioDeviceInput.md) objects. More specifically:

- An [`Class.AudioDeviceInput`](AudioDeviceInput.md) will be created and parented to each
  voice-eligible [`Class.Player`](Player.md).
- An [`Class.AudioEmitter`](AudioEmitter.md) will be created and parented to each
  voice-eligible player's [`Class.Player.Character`](Player.md).
- An [`Class.AudioListener`](AudioListener.md) will be created and parented to
  [`Class.Workspace.CurrentCamera`](Workspace.md).

You can disable the default setup by setting
[`Class.VoiceChatService.EnableDefaultVoice`](VoiceChatService.md) to `false`.

If [`Disabled`](../enums/AudioApiRollout.md), the voice chat setup is done through
an internal-only system.

Currently, setting this to [`Automatic`](../enums/AudioApiRollout.md) has the same
meaning as [`Disabled`](../enums/AudioApiRollout.md). However, in the future,
[`Automatic`](../enums/AudioApiRollout.md) will become
[`Enabled`](../enums/AudioApiRollout.md), so that new experiences can achieve
greater customization over voice.

- **Type:** `AudioApiRollout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Chat, PluginOrOpenCloud

## Methods

### VoiceChatService:GetChatGroupsAsync

Returns chat group IDs that indicate which players can voice chat
together.

Returns a sorted array of arrays of chat group IDs for the given players.
Each chat group ID is a string that represents a communication-compatible
group within the current universe.

If two or more players share the same chat group ID, those players are
eligible to voice chat with each other based on their age-check status,
voice chat eligibility, and communication settings.

This method is server-side only and intended for real-time use cases such
as matchmaking and teleporting. Chat group IDs are unique to the current
universe, may change over time, and should not be stored once the user has
left the experience. While you can hold onto the data returned for the
purposes of gameplay while the user is in the experience, this data should
not be stored after they've left.

To use this method, you must enable **Chat & Voice Groups APIs** in
**Experience Settings** ⟩ **Communication** in Roblox Studio and agree to
the Roblox Terms of Use.

In Roblox Studio this API is only available when the experience is running
in **Team Test**.

- **Tags:** Yields
- **Code samples:** VoiceChatService-Chat-Groups-Teleport, VoiceChatService-GetChatGroupsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Chat

**Parameters**

- `players` (`Instances`) — A list of [`Players`](Player.md) currently in the experience to evaluate for voice chat compatibility.

**Returns**

- `Array` — A sorted array of arrays of chat group ID strings. Players who share a matching chat group ID are eligible to voice chat with each other.

### VoiceChatService:IsVoiceEnabledForUserIdAsync

Returns whether or not the given user has voice enabled.

Returns whether or not the given user has voice enabled. On the
client-side, this can only be used to check the voice status of the local
player. On the server-side, this can only check the voice status for
players in that server.

This function can throw an error if the HTTP call fails.

- **Tags:** Yields
- **Code samples:** VoiceChatService-IsVoiceEnabledForUserIdAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Chat

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) to check.

**Returns**

- `boolean` — If that user has voice enabled.
