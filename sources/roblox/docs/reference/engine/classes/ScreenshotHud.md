---
title: "ScreenshotHud"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScreenshotHud.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScreenshotHud.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScreenshotHud
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a34de507c21f6128f232a7ae27395da1f859d343c616ad691be9d72ced399482
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScreenshotHud

A 2D user interface that allows users to capture and save screenshots to their
local device.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** ScreenshotHud

## Description

The [`Class.ScreenshotHud`](ScreenshotHud.md) is a 2D user interface that allows users to capture
and save screenshots to their local device. It consists of the following UI
elements:

- An overlay containing the experience name and Roblox branding. These remain
  on screen when a screenshot is taken, although the experience name can be
  disabled through the [`Class.ScreenshotHud.ExperienceNameOverlayEnabled`](ScreenshotHud.md)
  property.
- A camera button that hides all UI except for the overlay and takes a
  screenshot.
- A close button that closes the [`Class.ScreenshotHud`](ScreenshotHud.md).

*[image not included]*

## Properties

### ScreenshotHud.CameraButtonIcon

Asset ID of the icon used for the camera button.

Asset ID of the icon used for the camera button.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.CameraButtonIconContent

The image content used as the icon for the camera button.

The image [`Datatype.Content`](../datatypes/Content.md) used as the icon for the camera button on the
[`Class.ScreenshotHud`](ScreenshotHud.md). This is the [`Datatype.Content`](../datatypes/Content.md)-type equivalent of
the legacy [`Class.ScreenshotHud.CameraButtonIcon`](ScreenshotHud.md) property and supports
asset URIs. When set, the camera button displays the specified image
instead of the default icon.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.CameraButtonPosition

Screen location of the camera button.

Screen location of the camera button.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.CloseButtonPosition

Screen location of the close button.

Screen location of the close button.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.CloseWhenScreenshotTaken

Whether the [`Class.ScreenshotHud`](ScreenshotHud.md) closes automatically when a screenshot
is taken.

Determines whether the [`Class.ScreenshotHud`](ScreenshotHud.md) closes automatically when a
screenshot is taken.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.ExperienceNameOverlayEnabled

Whether the experience name in the overlay is enabled.

Determines whether the experience name in the overlay is enabled.

- **Type:** `boolean`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.HideCoreGuiForCaptures

Whether Roblox's core GUI is hidden while a screenshot is captured.

Determines whether Roblox's core GUI is hidden while a screenshot is
captured through the [`Class.ScreenshotHud`](ScreenshotHud.md). Defaults to `true`, so any
enabled [`Enum.CoreGuiType`](../enums/CoreGuiType.md) elements are hidden for the duration of the
capture and restored afterward. A saved capture is only flagged as
GUI-free when both this property and
[`Class.ScreenshotHud.HidePlayerGuiForCaptures`](ScreenshotHud.md) are enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.HidePlayerGuiForCaptures

Whether the local player's GUI is hidden while a screenshot is captured.

Determines whether the local player's GUI is hidden while a screenshot is
captured through the [`Class.ScreenshotHud`](ScreenshotHud.md). Defaults to `true`, so any
enabled [`Class.ScreenGui`](ScreenGui.md) instances under the
[`Class.Players.LocalPlayer`](Players.md)'s [`Class.PlayerGui`](PlayerGui.md) are hidden for the
duration of the capture and restored afterward. A saved capture is only
flagged as GUI-free when both this property and
[`Class.ScreenshotHud.HideCoreGuiForCaptures`](ScreenshotHud.md) are enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.OverlayFont

[`Datatype.Font`](../datatypes/Font.md) used for the experience name in the overlay.

The [`Datatype.Font`](../datatypes/Font.md) used for the experience name in the overlay.

- **Type:** [`Enum.Font`](../enums/Font.md)
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.UsernameOverlayEnabled

Has no effect.

Currently has no effect.

- **Type:** `boolean`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenshotHud.Visible

Determines whether the [`Class.ScreenshotHud`](ScreenshotHud.md) is visible.

Determines whether the [`Class.ScreenshotHud`](ScreenshotHud.md) is visible.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
