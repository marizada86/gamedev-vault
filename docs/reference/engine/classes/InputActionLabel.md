---
title: "InputActionLabel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InputActionLabel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InputActionLabel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InputActionLabel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1fddd86f36b3355759084bed02ea36803972f28b4fc82dc43928897d49b9632e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputActionLabel

A [`Class.GuiObject`](GuiObject.md) that automatically displays the keybinding for an action
as text or an image.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject

## Description

`InputActionLabel` is a drag-and-drop [`Class.GuiObject`](GuiObject.md) that automatically
shows the appropriate key or icon for an [`Class.InputAction`](InputAction.md) based on the
player's current input device (keyboard/mouse, gamepad, touch, VR). When the
player switches devices or the binding is rebound, the label updates instantly
without scripting.

Rendering of the `InputActionLabel` depends on the [`Class.InputAction`](InputAction.md) (linked
through [`Class.InputActionLabel.InputAction`](InputActionLabel.md)) and that action's child
[`InputBindings`](InputBinding.md). As the label resolves what to show, it
follows this order:

1. **Custom Images** — If child [`InputBindings`](InputBinding.md) have their
   [`DisplayImage`](InputBinding.md) property set, the label
   renders those images directly, optionally modified by
   [`ImageColor3`](InputActionLabel.md) and
   [`ImageTransparency`](InputActionLabel.md).

2. **Platform Key Images** — Lacking custom images, the label renders
   platform-provided images for child [`InputBindings`](InputBinding.md)
   through [`Class.UserInputService:GetImageForKeyCode()`](UserInputService.md), if such images are
   available. Composite bindings with modifiers show multiple icons with `+`
   separators.

3. **Custom Names** — Lacking available images, if child
   [`InputBindings`](InputBinding.md) have their
   [`DisplayName`](InputBinding.md) property set, the label
   renders that text in a style defined by
   [`FontFace`](InputActionLabel.md),
   [`TextColor3`](InputActionLabel.md),
   [`TextSize`](InputActionLabel.md),
   [`TextTransparency`](InputActionLabel.md),
   [`TextWrapped`](InputActionLabel.md),
   [`TextXAlignment`](InputActionLabel.md), and
   [`TextYAlignment`](InputActionLabel.md).

4. **Platform Key Strings** — Lacking all of the above, the label renders
   platform-provided strings through
   [`Class.UserInputService:GetStringForKeyCode()`](UserInputService.md).

5. If no [`Class.InputAction`](InputAction.md) is assigned or no child [`Class.InputBinding`](InputBinding.md)
   exists, the label renders a placeholder icon.

## Properties

### InputActionLabel.FontFace

Determines the font used to render text.

This property is similar to [`Class.TextLabel.FontFace`](TextLabel.md) and determines the
font family, weight, and style used when the label renders in a text mode.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.ImageColor3

Determines how rendered label images will be colorized.

This property determines how label images are colorized. When set to
white, no colorization occurs. This property is useful for reusing image
assets; if the source images are completely white with transparency, you
can set the entire label color at once with this property.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.ImageTransparency

Determines the transparency of rendered label images.

This property determines the alpha of rendered label images. A value of
`0` is completely opaque and a value of `1` is completely transparent
(invisible).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.InputAction

The [`Class.InputAction`](InputAction.md) whose preferred binding this label displays.

The [`Class.InputAction`](InputAction.md) instance for which to have the label automatically
resolve and display its preferred binding. When the binding changes (due
to rebinding or input device switching), the label updates automatically.

Setting this to `nil` clears the display and shows the placeholder.

- **Type:** `InputAction`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.ResolvedImageContent

Read-only. The resolved image content currently being displayed.

Contains the [`Datatype.Content`](../datatypes/Content.md) of the first resolved image when the label
renders in an image mode. Empty when in text or placeholder mode. This is
a read-only property set by the engine when the binding resolves.

- **Type:** `Content`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### InputActionLabel.ResolvedText

The resolved key name string currently being displayed.

Contains the composed key name string such as `Ctrl + Shift + Space` when
the label renders in text mode. Empty when the label renders in image or
placeholder mode. This is a read-only property set by the engine when the
binding resolves.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### InputActionLabel.TextColor3

Determines the color of rendered text.

This property determines the color of all text rendered by the label.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.TextSize

Determines the line height of text in offsets.

Controls the font size in pixels for text mode rendering. Value is clamped
between `1` and `200`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.TextTransparency

Determines the transparency of rendered text.

This property determines the transparency of all text rendered by the
label.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.TextWrapped

Determines if text wraps to multiple lines within the label's space.

When `true`, text renders on multiple lines within the label's space so
that [`TextSize`](InputActionLabel.md) lines never exceed the
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the object. This is achieved by breaking
long lines of text into multiple lines.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.TextXAlignment

Determines the horizontal alignment of rendered text.

This property determines the horizontal alignment of text rendered within
the label's space.

- **Type:** `TextXAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### InputActionLabel.TextYAlignment

Determines the vertical alignment of rendered text.

This property determines the vertical alignment of text rendered within
the label's space.

- **Type:** `TextYAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
