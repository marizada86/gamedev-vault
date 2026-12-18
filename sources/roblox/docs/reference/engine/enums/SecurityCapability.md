---
title: "SecurityCapability"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SecurityCapability.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SecurityCapability.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SecurityCapability
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6f8a9e864b498dbcb27480d77afdfae3d5642bc66351275e682948021a2c26f2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SecurityCapability

Identifies a specific permission capability that a sandboxed script container
may grant or restrict.

- **Kind:** enum

## Description

`SecurityCapability` is a bitmask-based permission system that controls which
engine APIs and Luau language features are accessible to scripts running
inside sandboxed containers. Each value represents one capability bit that can
be granted or restricted.

When an [`Class.Instance`](../classes/Instance.md) has its [`Sandboxed`](../classes/Instance.md) property
enabled, the engine intersects the capabilities of all ancestor containers to
determine the effective permission set of any script that executes within that
container. API members, classes, and Luau built-ins are each annotated with
one or more `SecurityCapability` values; a script's thread must hold every
required capability to call them.

## Items

### RunClientScript

Indicates that a script container is permitted to execute scripts on the
client ([`Class.LocalScript`](../classes/LocalScript.md)).

- **Value:** 0

### RunServerScript

Indicates that a script container is permitted to execute scripts on the
server ([`Class.Script`](../classes/Script.md)).

- **Value:** 1

### AccessOutsideWrite

Grants a script read-write access to instances that live outside its
sandboxed container.

- **Value:** 2

### AssetRequire

Deprecated. Use [`Enum.SecurityCapability.LoadUnownedAsset`](SecurityCapability.md) instead.

- **Value:** 3
- **Tags:** Deprecated
- **Deprecated:** Use [`Enum.SecurityCapability.LoadUnownedAsset`](SecurityCapability.md) instead.

### LoadString

Allows a script to use the `loadstring()` Luau built-in to compile and
execute a string as code.

- **Value:** 4

### ScriptGlobals

Allows a script to access the `shared` and `_G` shared global variable
tables.

- **Value:** 5

### CreateInstances

Allows a script to create new `Instance` objects using `Instance.new()`.

- **Value:** 6

### Basic

Guards access to a broad set of general-purpose engine APIs that do not
belong to a more specific capability category.

- **Value:** 7

### Audio

Guards access to audio engine APIs such as [`Class.Sound`](../classes/Sound.md),
[`Class.AudioPlayer`](../classes/AudioPlayer.md), and related classes.

- **Value:** 8

### DataStore

Guards access to data store APIs such as [`Class.DataStoreService`](../classes/DataStoreService.md) and its
associated objects.

- **Value:** 9

### Network

Guards access to low-level networking APIs such as [`Class.HttpService`](../classes/HttpService.md).

- **Value:** 10

### Physics

Guards access to physics engine APIs such as [`Class.Constraint`](../classes/Constraint.md) classes
and [`Class.BasePart`](../classes/BasePart.md) physics properties.

- **Value:** 11

### UI

Guards access to UI engine APIs such as [`Class.ScreenGui`](../classes/ScreenGui.md), [`Class.Frame`](../classes/Frame.md),
and other [`Class.GuiObject`](../classes/GuiObject.md) classes.

- **Value:** 12

### CSG

Guards access to Constructive Solid Geometry (CSG) APIs such as
[`Class.UnionOperation`](../classes/UnionOperation.md) and [`Class.NegateOperation`](../classes/NegateOperation.md).

- **Value:** 13

### Chat

Guards access to chat engine APIs such as [`Class.TextChatService`](../classes/TextChatService.md) and
related chat classes.

- **Value:** 14

### Animation

Guards access to animation engine APIs such as [`Class.AnimationController`](../classes/AnimationController.md)
and related classes.

- **Value:** 15

### Avatar

Deprecated. Use [`Enum.SecurityCapability.AvatarAppearance`](SecurityCapability.md) instead.

- **Value:** 16
- **Tags:** Deprecated
- **Deprecated:** Use [`Enum.SecurityCapability.AvatarAppearance`](SecurityCapability.md) instead.

### Input

Guards access to user input APIs such as [`Class.UserInputService`](../classes/UserInputService.md) and
[`Class.ContextActionService`](../classes/ContextActionService.md).

- **Value:** 17

### Environment

Guards access to environment and world-setting APIs such as
[`Class.Lighting`](../classes/Lighting.md) and [`Class.Atmosphere`](../classes/Atmosphere.md).

- **Value:** 18

### RemoteEvent

Guards access to remote event and function APIs such as
[`Class.RemoteEvent`](../classes/RemoteEvent.md) and [`Class.RemoteFunction`](../classes/RemoteFunction.md).

- **Value:** 19

### LegacySound

Guards access to the legacy [`Class.Sound`](../classes/Sound.md) and
pre-[`Class.VoiceChatService.UseAudioApi`](../classes/VoiceChatService.md) sound stack APIs.

- **Value:** 20

### Players

Guards access to [`Class.Players`](../classes/Players.md) service APIs that query or manage
connected players.

- **Value:** 21

### CapabilityControl

Guards access to the `Instance.Capabilities` and `Instance.Sandboxed`
properties that configure script sandboxing.

- **Value:** 22

### Plugin

Mirrors the legacy `Plugin` permission level, granting access to Studio
plugin APIs.

- **Value:** 23

### LocalUser

Mirrors the legacy `LocalUser` permission level, granting access to
IDE-only and Studio-level APIs.

- **Value:** 24

### WritePlayer

Mirrors the legacy `WritePlayer` permission level, granting the ability to
modify player identity properties such as name and `UserId`.

- **Value:** 25

### RobloxScript

Mirrors the legacy `RobloxScript` permission level, granting access to
`CoreScript` APIs.

- **Value:** 26

### RobloxEngine

Mirrors the legacy `RobloxEngine` permission level, granting access to
internal engine-level APIs.

- **Value:** 27

### Unassigned

The default capability assigned to API members that have not been
explicitly assigned to any other capability category.

- **Value:** 28

### InternalTest

Restricts access to non-sensitive APIs that are intentionally kept
internal.

- **Value:** 29

### PluginOrOpenCloud

Restricts access to APIs callable only from Studio plugin or Open Cloud
Luau execution sessions.

- **Value:** 30

### Assistant

Restricts access to APIs that may only be called from Studio Assistant
execution contexts.

- **Value:** 31

### RemoteCommand

Restricts access to APIs that are executable only from Studio's
`RemoteCommandService` in Team Create sessions.

- **Value:** 32

### AssetRead

Guards access to APIs that read or query asset metadata from the Roblox
catalog.

- **Value:** 33

### AssetManagement

Guards access to asset management APIs such as
[`Class.ContentProvider:PreloadAsync()`](../classes/ContentProvider.md) and encryption-key registration.

- **Value:** 34

### DynamicGeneration

Guards access to procedural and AI-driven content generation APIs such as
[`Class.EditableMesh`](../classes/EditableMesh.md) and [`Class.AvatarCreationService`](../classes/AvatarCreationService.md).

- **Value:** 35

### PlatformAvatarEditing

Guards access to platform-level avatar editing APIs provided by
[`Class.AvatarEditorService`](../classes/AvatarEditorService.md).

- **Value:** 36

### AssetCreateUpdate

Guards access to APIs that create or update published Roblox assets.

- **Value:** 37

### Capture

Guards access to [`Class.CaptureService`](../classes/CaptureService.md) APIs that take screenshots and
record video.

- **Value:** 38

### SensitiveInput

Guards access to sensitive user input APIs such as those that can read raw
keyboard or mouse data beyond normal game input.

- **Value:** 39

### Monetization

Guards access to in-experience purchase and monetization APIs such as
[`Class.MarketplaceService`](../classes/MarketplaceService.md).

- **Value:** 40

### LoadOwnedAsset

Allows a script to load assets that are owned by the experience's creator
using [`Class.InsertService`](../classes/InsertService.md) or [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md).

- **Value:** 41

### Social

Guards access to social APIs such as [`Class.SocialService`](../classes/SocialService.md),
[`Class.FriendPages`](../classes/FriendPages.md), and [`Class.ExperienceInviteOptions`](../classes/ExperienceInviteOptions.md).

- **Value:** 42

### ServerCommunication

Guards access to server-to-server messaging APIs such as
[`Class.MessagingService`](../classes/MessagingService.md).

- **Value:** 43

### Logging

Guards access to [`Class.LogService`](../classes/LogService.md) and logging-related APIs.

- **Value:** 44

### PromptExternalPurchase

Guards access to APIs that initiate external (non-Roblox) purchase
prompts.

- **Value:** 45

### Groups

Guards access to group-related APIs such as [`Class.GroupService`](../classes/GroupService.md).

- **Value:** 46

### Teleport

Guards access to teleportation APIs such as [`Class.TeleportService`](../classes/TeleportService.md),
[`Class.TeleportOptions`](../classes/TeleportOptions.md), and [`Class.TeleportAsyncResult`](../classes/TeleportAsyncResult.md).

- **Value:** 47

### Consequences

Guards access to moderation and player-consequence APIs such as
[`Class.Players:BanAsync()`](../classes/Players.md) and [`Class.ModerationService`](../classes/ModerationService.md).

- **Value:** 48

### Material

Guards access to [`Class.MaterialService`](../classes/MaterialService.md), [`Class.MaterialVariant`](../classes/MaterialVariant.md), and
custom material APIs.

- **Value:** 49

### AvatarBehavior

Guards access to APIs that control avatar locomotion and behavior at
runtime.

- **Value:** 50

### AvatarAppearance

Guards access to APIs that read or modify avatar appearance, such as
[`Class.HumanoidDescription`](../classes/HumanoidDescription.md).

- **Value:** 51

### LoadUnownedAsset

Allows a script to [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) asset IDs or call
[`Class.InsertService:LoadAsset()`](../classes/InsertService.md) for assets not owned by the creator.

- **Value:** 52
