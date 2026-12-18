---
title: "TextBox"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextBox.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextBox.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextBox
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6397a7a79a5c19b410e14132381523c7414d30522977899c982816ad457e842
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextBox

A 2D user interface element that displays player-editable text.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject
- **Code samples:** TextBox-Secret-Word

## Description

A `TextBox` allows the player to provide text input. It behaves similarly to a
[`Class.TextButton`](TextButton.md), except that a single `TextBox` can be put in focus by
clicking, tapping, or gamepad selection. While in focus, the player can use a
keyboard to change the [`Text`](TextBox.md) property.

- If there is no text, the [`PlaceholderText`](TextBox.md)
  will be visible. This is useful prompting players of the kind or format of
  data they should input.
- By default, the [`ClearTextOnFocus`](TextBox.md) property
  is enabled and ensures there is no existing text when a `TextBox` is
  focused. This may not be desirable for text that should be editable by the
  player.
- The [`MultiLine`](TextBox.md) property allows players to enter
  multiple lines of text with newline characters (`\n`).

###### Focus State

It is possible to detect and change the focus state of a `TextBox`:

- You can use [`CaptureFocus`](TextBox.md) when a dialogue
  appears so that the player doesn't have to click on a `TextBox` when it
  becomes available; you can use [`Class.ContextActionService:BindAction()`](ContextActionService.md) to
  bind a certain key to focus a `TextBox` using this function. When a
  `TextBox` comes into focus, the [`Focused`](TextBox.md) event fires.
- You can detect if a certain `TextBox` is in focus by using
  [`IsFocused`](TextBox.md). Alternatively,
  [`Class.UserInputService:GetFocusedTextBox()`](UserInputService.md) can be used to check if any
  `TextBox` is in focus.
- When the player is done inputting text, the
  [`FocusLost`](TextBox.md) event fires, indicating if the player
  pressed <kbd>Enter</kbd> to submit text along with the [`Class.InputObject`](InputObject.md)
  that caused the loss of focus. When using on-screen keyboards on mobile and
  console,
  [`ReturnPressedFromOnScreenKeyboard`](TextBox.md)
  may also fire.
- If some more important matter comes up during gameplay, you can
  [`ReleaseFocus`](TextBox.md) of the `TextBox` so that a
  player's keyboard input returns to your game.

###### Text Editing

A `TextBox` supports text selection through its
[`CursorPosition`](TextBox.md) and
[`SelectionStart`](TextBox.md) properties. Using
[`GetPropertyChangedSignal`](Object.md), you can
detect when a selection changes. Additionally, it is possible for players to
copy and paste text within a TextBox, enabling basic clipboard support. When
the cursor moves outside the visible area while typing or navigating, the
`TextBox` automatically scrolls its viewport to keep the cursor in view.

**Text Filtering Notice** Games that facilitate player-to-player communication
using text, such as custom chat or nametags, must properly filter such text
using [`Class.TextService:FilterStringAsync()`](TextService.md) or
[`Class.Chat:FilterStringAsync()`](Chat.md). If this is not properly done, your game may
receive moderation action.

## Properties

### TextBox.ClearTextOnFocus

Determines whether clicking on the `TextBox` will clear its
[`Class.TextBox.Text`](TextBox.md) property.

Determines whether clicking on the `TextBox` will clear its
[`Class.TextBox.Text`](TextBox.md) property

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.ContentText

A copy of [`Class.TextBox.Text`](TextBox.md) that contains exactly what is being
rendered by the [`Class.TextBox`](TextBox.md).

This property provides a copy of [`Text`](TextBox.md) that contains
exactly what is being rendered by the [`Class.TextBox`](TextBox.md). This is useful for
eliminating style tags used for [rich text](../../../ui/rich-text.md)
markup; for example, when [`RichText`](TextBox.md) is enabled,
the [`ContentText`](TextBox.md) property shows the text as it
appears to the user.

<table>
    <thead>
        <tr>
            <th>RichText</th>
            <th>Text</th>
            <th>ContentText</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>false</code></td>
            <td>&lt;b&gt;Hello,&lt;br/&gt; world!&lt;/b&gt;</td>
            <td>&lt;b&gt;Hello,&lt;br/&gt; world!&lt;/b&gt;</td>
        </tr>
        <tr>
            <td><code>true</code></td>
            <td>&lt;b&gt;Hello,&lt;br/&gt; world!&lt;/b&gt;</td>
            <td>Hello,<br/> world!</td>
        </tr>
    </tbody>
  </table>

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextBox.CursorPosition

Determines the offset of the text cursor in bytes, or `-1` if there is no
cursor.

This property determines the offset of the text cursor in bytes, or `-1`
if the `TextBox` is not currently being edited. A value of `1` represents
the position before the first byte in the [`Text`](TextBox.md)
property. When used in conjunction with the
[`SelectionStart`](TextBox.md) property, it is possible to
both get and set selected text within a `TextBox`.

Note that the units of this property are **bytes** and that many unicode
characters such as emoji are longer than 1 byte. For instance, if a player
types in "Hello👋" ("Hello" immediately followed by the waving hand sign),
the cursor position would be `10`, not `7`, since the emoji uses 4 bytes.

- **Type:** `int`
- **Code samples:** textbox-selections
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextBox.Font

Determines the font used to render text.

This property selects one of several pre-defined [`Enum.Font`](../enums/Font.md) fonts with
which the UI element will render its text. Some fonts have bold, italic,
and/or light variants.

This property is kept in sync with the [`Class.TextBox.FontFace`](TextBox.md) property.
When setting `Font`, the [`FontFace`](TextBox.md) property will
be set to [`Datatype.Font.fromEnum(value)`](../datatypes/Font.md).

- **Type:** [`Enum.Font`](../enums/Font.md)
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextBox.FontFace

Determines the font face used to render text.

This property is similar to the [`Font`](TextBox.md) property but
allows setting fonts that don't exist in [`Enum.Font`](../enums/Font.md).

This property is kept in sync with the [`Class.TextBox.Font`](TextBox.md) property. When
setting `FontFace`, the [`Font`](TextBox.md) property is set to the
corresponding enum value, or to [`Enum.Font.Unknown`](../enums/Font.md) if there are no
matches.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.FontSize

Determines the font size of a `TextBox` object.

This property determines the font size of a `TextBox` object.

- **Type:** `FontSize`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextBox.TextSize`](TextBox.md) which should be
used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextBox.LineHeight

Scales the spacing between lines of text in the `TextBox`.

Controls the height of lines, as a multiple of the font's em square size,
by scaling the spacing between lines of text in the `TextBox`. Valid
values range from `1.0` (default) to `3.0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.MaxVisibleGraphemes

The maximum number of graphemes the `TextBox` can show.

This property controls the maximum number of graphemes (or units of text)
that are shown on the `TextBox`, regardless of whether it's showing the
[`PlaceholderText`](TextBox.md) or
[`Text`](TextBox.md).

Changing the property does not change the position or size of the visible
graphemes; the layout will be calculated as if all graphemes are visible.

Setting the property to `-1` disables the limit and shows the entirety of
the [`Text`](TextBox.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.MultiLine

When set to `true`, text inside a `TextBox` is able to move onto multiple
lines.

When set to `true`, text inside a `TextBox` is able to move onto multiple
lines. This also enables players to use the <kbd>Enter</kbd> key to move
onto a new line.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.OpenTypeFeatures

Applies OpenType typographic features to the text rendered by the
[`Class.TextBox`](TextBox.md).

Comma-separated list of OpenType feature tags applied when the
[`Class.TextBox`](TextBox.md) shapes and renders its text, such as `zero` for slashed
zeros or `ss03` for a stylistic set. Defaults to an empty string (no
additional features).

Each entry uses standard OpenType feature-string syntax (for example,
`zero` or `ss03`). Only a supported subset is applied; an unsupported
feature, malformed string, or bracketed partial-enabling syntax (for
example, `zero[1:3]`) is rejected, with the reason in
[`OpenTypeFeaturesError`](TextBox.md).

Supports [styling](../../../ui/styling/index.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.OpenTypeFeaturesError

Read-only property that describes why the [`Class.TextBox.OpenTypeFeatures`](TextBox.md)
string could not be applied.

Read-only error, if any, from parsing and applying
[`OpenTypeFeatures`](TextBox.md). Defaults to an empty
string when the requested features applied successfully.

An error is produced when:

- The feature string is malformed and cannot be parsed.
- A requested feature is not in the supported set.
- A bracketed range syntax is used (partial feature enabling is not
  supported).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### TextBox.PlaceholderColor3

Sets the text color that gets used when no text has been entered into the
`TextBox`.

Sets the text color that gets used when no text has been entered into the
`TextBox`.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.PlaceholderText

Sets the text that gets displayed when no text has been entered into the
`TextBox`.

Sets the text that gets displayed when no text has been entered into the
`TextBox`.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.RichText

Determines whether the `TextBox` renders the [`Text`](TextBox.md)
string using rich text formatting.

This property determines whether the `TextBox` renders the
[`Text`](TextBox.md) string using
[rich text](../../../ui/rich-text.md) formatting. Rich text uses simple
markup tags to style sections of the string in bold, italics, specific
colors, and more.

Note that when the `TextBox` has this property enabled and the box gains
focus, the player will be able to edit and interact with the complete XML
string, including all of the formatting tags. When focus is lost, the text
will automatically parse and render the tags as rich text.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.SelectionStart

Determines the starting position of a text selection.

Determines the starting position of a text selection, or `-1` if the
`TextBox` has no range of selected text. This property uses the same
positioning logic as [`CursorPosition`](TextBox.md).
`SelectionStart` will be greater than
[`CursorPosition`](TextBox.md) if the cursor is at the
beginning of a selection, and less than
[`CursorPosition`](TextBox.md) if the cursor is at the end.

- **Type:** `int`
- **Code samples:** textbox-selections
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextBox.ShowNativeInput

If set to `true`, input native to the platform is used instead of Roblox's
built-in keyboard.

If set to `true`, input native to the platform is used instead of Roblox's
built-in keyboard.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.Text

Determines the string rendered by the `TextBox` element.

This property determines the text content rendered by the `TextBox`
element. The visual properties of the string rendered to the screen is
determined by [`TextColor3`](TextBox.md),
[`TextTransparency`](TextBox.md),
[`TextSize`](TextBox.md), [`FontFace`](TextBox.md), and
other properties.

It is possible to render emoji such as 👋 and other symbols. These special
symbols aren't affected by the [`TextColor3`](TextBox.md)
property.

This property may contain newline characters, but it is not possible to
type newline characters within the **Properties** window. Similarly, this
property may contain a tab character, but it will render as a space
instead.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextBounds

The size of a `TextBox` element's text in offsets.

This read-only property reflects the absolute size of rendered text in
offsets. In other words, if you were to try to fit text into a rectangle,
this property would reflect the minimum dimensions of the rectangle you
would need in order to fit the text.

Using [`Class.TextService:GetTextSize()`](TextService.md), you can predict what `TextBounds`
will be on a `TextLabel` given a string, [`Font`](TextBox.md),
[`TextSize`](TextBox.md) and frame size.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextBox.TextColor

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextBox.TextColor3`](TextBox.md) which should
be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextBox.TextColor3

Determines the color of non-placeholder rendered text.

This property determines the color of non-placeholder text rendered by the
`TextBox`. Text is rendered after the text stroke.

- **Type:** `Color3`
- **Code samples:** Vowel-Detector
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextDirection

Direction in which the text is rendered.

[`Enum.TextDirection`](../enums/TextDirection.md) in which the [`Class.TextBox`](TextBox.md) renders its text.
Defaults to [`Enum.TextDirection.Auto`](../enums/TextDirection.md), which picks direction from the text
content so right-to-left scripts render right-to-left.
[`Enum.TextDirection.LeftToRight`](../enums/TextDirection.md) and [`Enum.TextDirection.RightToLeft`](../enums/TextDirection.md)
force left-to-right or right-to-left rendering.

Supports [styling](../../../ui/styling/index.md).

- **Type:** `TextDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextEditable

Determines whether the player can change the [`Text`](TextBox.md).

This property determines whether the player can change the
[`Text`](TextBox.md) through input. It is recommended to disable
[`ClearTextOnFocus`](TextBox.md) when this property is
disabled, otherwise the text can be cleared on-focus.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextFits

Whether the text fits within the constraints of the `TextBox`.

Whether the text fits within the constraints of the `TextBox`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextBox.TextScaled

Changes whether text is resized to fit within the `TextBox`.

This property determines whether text is scaled so that it fills the box's
entire space. When enabled, [`TextSize`](TextBox.md) is ignored
and [`TextWrapped`](TextBox.md) is automatically enabled. When
this property is used for on-screen UI, it may be helpful to use a
[`Class.UITextSizeConstraint`](UITextSizeConstraint.md) to restrict the range of possible text sizes.

See [`Class.TextLabel.TextScaled`](TextLabel.md) for additional recommendations when using
this property.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextSize

Determine the line height of text in offsets.

This property determines the height in offsets of one line of rendered
text. The unit is in offsets, not points as in many document editing
programs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextStrokeColor3

Determines the color of the text stroke (outline).

This property sets the color of the stroke (outline) of the rendered text.
This property and
[`TextStrokeTransparency`](TextBox.md) determine
the visual appearance of the text stroke.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextStrokeTransparency

Determines the transparency of the text stroke (outline).

This property sets the transparency of the stroke (outline) of the
rendered text. This property and
[`TextStrokeColor3`](TextBox.md) determine the visual
appearance of the text stroke.

Since text stroke is simply multiple renderings of the same transparency,
this property is essentially multiplicative on itself four times over; for
example a `TextStrokeTransparency` of `0.5` appears about the same as
[`TextTransparency`](TextBox.md) of `0.0625`, or `0.5^4`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextTransparency

Determines the transparency of the rendered text.

This property determines the transparency of all the text rendered by the
`TextBox`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextTruncate

Controls the truncation of the text displayed in the `TextBox`.

Controls the truncation of the text displayed in the `TextBox`.

- **Type:** `TextTruncate`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextWrap

- **Type:** `boolean`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextBox.TextWrapped`](TextBox.md) which should
be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextBox.TextWrapped

Determines if text wraps to multiple lines within the `TextBox` element
space, truncating excess text.

When enabled, this property will render text on multiple lines within a
`TextBox` element's space so that [`TextBounds`](TextBox.md)
will never exceed the [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the element.

This is achieved by breaking long lines of text into multiple lines. Line
breaks will prefer whitespace; should a long unbroken word exceed the
width of the element, that word will be broken into multiple lines.

If further line breaks would cause the vertical height of the text (the
**Y** component of [`Class.TextBox.TextBounds`](TextBox.md)) to exceed the vertical
height of the element (the **Y** component of
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md)), then that line will not be rendered at
all.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextXAlignment

Determines the horizontal alignment of the rendered text.

This property determines the horizontal alignment of text rendered within
the `TextBox` element's space. It can be used in conjunction with
[`TextYAlignment`](TextBox.md) to fully determine text
alignment on both axes.

This property does not affect the read-only properties
[`TextBounds`](TextBox.md) and
[`TextFits`](TextBox.md).

- **Type:** `TextXAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextBox.TextYAlignment

Determines the vertical alignment of the rendered text.

This property determines the vertical alignment of text rendered within
the `TextBox` element's space. It can be used in conjunction with
[`TextXAlignment`](TextBox.md) to fully determine text
alignment on both axes.

This property does not affect the read-only properties
[`TextBounds`](TextBox.md) and
[`TextFits`](TextBox.md).

- **Type:** `TextYAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### TextBox:CaptureFocus

Forces the client to focus on the `TextBox`.

Forces the client to focus on the `TextBox`.

- **Code samples:** TextBox-CaptureFocus1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`

### TextBox:IsFocused

Whether the TextBox currently has focus.

Returns `true` if the `TextBox` is focused or `false` if it is not.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `boolean` — Returns `true` if the `TextBox` is focused or `false` if it is not.

### TextBox:ReleaseFocus

Forces the client to unfocus the TextBox.

Forces the client to unfocus the `TextBox`. The `submitted` parameter lets
you override the `enterPressed` parameter in the [`Class.TextBox.FocusLost`](TextBox.md)
event.

- **Code samples:** TextBox-ReleaseFocus1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `submitted` (`boolean`, default `false`) — Whether the [`Class.TextBox.FocusLost`](TextBox.md) event's `enterPressed` parameter reports `true`, as if the player pressed Enter to submit text. Defaults to `false`.

**Returns**

- `()`

## Events

### TextBox.Focused

Fires when the `TextBox` gains focus.

This event fires when the `TextBox` gains focus, typically when a player
clicks/taps on the `TextBox` to begin text entry. Also fires if `TextBox`
focus is forced through [`CaptureFocus()`](TextBox.md).

This event can be used alongside [`FocusLost`](TextBox.md) to
track when a `TextBox` both gains and loses focus.

- **Code samples:** TextBox-Focus
- **security:** None
- **capabilities:** UI

### TextBox.FocusLost

Fires when the `TextBox` loses its focus.

This event fires when the `TextBox` loses its focus, typically when a
player clicks/taps outside of it or presses <kbd>Enter</kbd>. Also fires
if `TextBox` focus release is forced through
[`ReleaseFocus()`](TextBox.md).

This event can be used alongside [`FocusLost`](TextBox.md) to
track when a `TextBox` both gains and loses focus.

- **Code samples:** TextBox-Focus, TextBox-FocusLost, TextBox-FocusLost1
- **security:** None
- **capabilities:** UI

**Parameters**

- `enterPressed` (`boolean`) — A boolean indicating whether the client pressed <kbd>Enter</kbd> to lose focus (`true`) or not (`false`).
- `inputThatCausedFocusLoss` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance indicating the type of input that caused the `TextBox` to lose focus.

### TextBox.ReturnPressedFromOnScreenKeyboard

Fires when the `TextBox` is focused and the player presses the on-screen
keyboard's return/enter button.

On mobile and console, this event fires when the `TextBox` is focused and
the player presses the on-screen keyboard's return/enter button.

- **security:** None
- **capabilities:** UI
