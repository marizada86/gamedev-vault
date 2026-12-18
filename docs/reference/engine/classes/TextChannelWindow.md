---
title: "TextChannelWindow"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChannelWindow.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChannelWindow.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChannelWindow
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e62c9d695f89214a7f868a3d4ddccfb0b8910609a51367631f990fc98a52afba
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChannelWindow

A GuiObject that displays chat messages from an associated TextChannel.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject

## Description

[`Class.TextChannelWindow`](TextChannelWindow.md) is a [`Class.GuiObject`](GuiObject.md) that renders in-experience
text chat messages from a linked [`Class.TextChannel`](TextChannel.md). Place it under a
[`Class.ScreenGui`](ScreenGui.md) or other [`Class.LayerCollector`](LayerCollector.md) descendant to display chat
in a custom location and layout.

Set [`Target`](TextChannelWindow.md) to a [`Class.TextChannel`](TextChannel.md) to choose
which channel's messages the window shows. The window registers itself with
[`Class.TextChatService`](TextChatService.md) when added to the data model.

Properties set on [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md) do not apply to this window.

Accepted children: [`Class.UICorner`](UICorner.md), [`Class.UIAspectRatioConstraint`](UIAspectRatioConstraint.md),
[`Class.UISizeConstraint`](UISizeConstraint.md), and scripts ([`Class.LocalScript`](LocalScript.md), [`Class.Script`](Script.md),
[`Class.ModuleScript`](ModuleScript.md)); other child types are rejected.

## Properties

### TextChannelWindow.Target

The TextChannel whose messages this window displays.

A reference to the [`Class.TextChannel`](TextChannel.md) whose messages this window renders.
When set, the window shows messages from the specified channel. Setting
this property to `nil` disconnects the window from any channel so it
displays no messages.

The default value is `nil` (no channel linked).

- **Type:** `TextChannel`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Chat

### TextChannelWindow.FontFace

Font used to render text in this window.

Font used to render this window's messages and its input bar. Applied only
when [`Class.TextChannelWindow.UseDefaultFont`](TextChannelWindow.md) is `false`.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **Code samples:** TextChannelWindow-FontFace
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Chat

### TextChannelWindow.UseDefaultFont

Whether this window uses the live platform default font.

When `true` (default), the window uses the live platform default font.
When `false`, the window uses [`FontFace`](TextChannelWindow.md).

- **Type:** `boolean`
- **Code samples:** TextChannelWindow-FontFace
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Chat
