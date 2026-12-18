---
title: "BubbleChatConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BubbleChatConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BubbleChatConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BubbleChatConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec43cae744101d955e409905bae6a08a2ef8b2b8fe76e8daa07bdd80cb803924
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BubbleChatConfiguration

Allows for customization of text chat bubbles through [`Class.TextChatService`](TextChatService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatConfigurations
- **Tags:** NotCreatable

## Description

Allows for customization of text chat bubbles through [`Class.TextChatService`](TextChatService.md).
See [Bubble Chat](../../../chat/bubble-chat.md) for implementation details.

## Properties

### BubbleChatConfiguration.AdorneeName

Body part or [`Class.Attachment`](Attachment.md) that bubbles will attach to.

String name of the body part or [`Class.Attachment`](Attachment.md) that bubbles attach to;
if multiple instances of the same name exist, the system attaches to the
first instance found. Default is `"HumanoidRootPart"`.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.BackgroundColor3

Background color of bubbles.

[`Datatype.Color3`](../datatypes/Color3.md) background color of bubbles. Default is
[`Color3.fromRGB(250, 250, 250)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.BackgroundTransparency

Determines the background transparency of the default bubble chat as a
number between 0 and 1.

Determines the background transparency of the default bubble chat as a
number between 0 and 1. This value is multiplied with the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) to create the effective
background transparency used by the bubble chat, which may be more opaque
than this value set here. Default value is 0.1.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.BubbleDuration

Time before a bubble fades out, in seconds.

Time before a bubble fades out, in seconds. Default is `30`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.BubblesSpacing

Vertical space between stacked bubbles, in pixels.

Vertical space between stacked bubbles, in pixels. Default is `6`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.Enabled

Whether text chat bubbles are enabled.

Whether text chat bubbles are enabled. Default is `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.Font

[`Datatype.Font`](../datatypes/Font.md) of the bubble text.

[`Datatype.Font`](../datatypes/Font.md) of the bubble text. Default is [`Enum.Font.GothamMedium`](../enums/Font.md).

- **Type:** [`Enum.Font`](../enums/Font.md)
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.FontFace

[`Datatype.Font`](../datatypes/Font.md) of the bubble text.

[`Datatype.Font`](../datatypes/Font.md) of the bubble text. Similar to
[`Class.BubbleChatConfiguration.Font`](BubbleChatConfiguration.md) but allows setting fonts that don't
exist in [`Enum.Font`](../enums/Font.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.LocalPlayerStudsOffset

Offset of bubbles from their adornee, in studs.

If adorned to the local player, [`Datatype.Vector3`](../datatypes/Vector3.md) offset of bubbles from
their adornee, in studs, relative to the camera orientation.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.MaxBubbles

Maximum number of text chat bubbles shown per user.

Maximum number of text chat bubbles shown per user. If the number of
bubbles exceeds this maximum, the system removes bubbles from the oldest
one. Default is `3`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.MaxDistance

Maximum distance from the camera that bubbles are shown.

Maximum distance from the camera that bubbles are shown. Default is `100`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.MinimizeDistance

Distance from the camera when bubbles turn into a single bubble with an
ellipsis to indicate chatter.

Distance from the camera when bubbles turn into a single bubble with an
ellipsis (**&ctdot;**) to indicate chatter.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.TailVisible

Determines if the tail at the bottom of the text chat bubbles is visible.

Determines if the tail at the bottom of the text chat bubbles is visible.
Default is `True`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.TextColor3

Color of bubble text.

[`Datatype.Color3`](../datatypes/Color3.md) color of bubble text. Default is
[`Color3.fromRGB(57, 59, 61)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.TextSize

Size of bubble text.

Size of bubble text. Default is `16`.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### BubbleChatConfiguration.VerticalStudsOffset

Extra space between bubbles and their adornee, in studs.

Extra space between bubbles and their adornee, in studs. Default is `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat
