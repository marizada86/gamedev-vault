---
title: "TextButton"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextButton.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextButton.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextButton
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 78a835bd47cfc8726c7152d603bec802a1ad1621b295647917c3a221a1088328
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextButton

A 2D user interface element that displays interactive text.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiButton

## Description

A [`Class.TextButton`](TextButton.md) behaves similarly to [`Class.TextLabel`](TextLabel.md) in regards to
rendering, with the additional behaviors of a [`Class.GuiButton`](GuiButton.md).

You can disable text rendering by setting
[`TextTransparency`](TextButton.md) to `1`. This will result
in a plain rectangle that can be used as a button.

## Properties

### TextButton.ContentText

A copy of [`Class.TextButton.Text`](TextButton.md) that contains exactly what is being
rendered by the [`Class.TextButton`](TextButton.md).

This property provides a copy of [`Text`](TextButton.md) that
contains exactly what is being rendered by the [`Class.TextButton`](TextButton.md). This is
useful for eliminating style tags used for
[rich text](../../../ui/rich-text.md) markup; for example, when
[`RichText`](TextButton.md) is enabled, the
[`ContentText`](TextButton.md) property shows the text as it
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

### TextButton.Font

Determines the font used to render text.

This property selects one of several pre-defined fonts with which the
[`Class.TextButton`](TextButton.md) will render its text. Some fonts have bold, italic
and/or light variants.

With the exception of the [`Enum.Font.Legacy`](../enums/Font.md) font, each font will render
text with the line height equal to the
[`TextSize`](TextButton.md) property.

The [`Enum.Font.Code`](../enums/Font.md) font is the only monospace font. It has the unique
property that each character has the exact same width and height ratio of
1:2, where the width of each character is approximately half the
[`TextSize`](TextButton.md) property.

This property is kept in sync with the
[`FontFace`](TextButton.md) property.

- **Type:** [`Enum.Font`](../enums/Font.md)
- **Tags:** Hidden, NotReplicated
- **Code samples:** Show-All-Fonts
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextButton.FontFace

Determines the font used to render text.

This property is similar to the [`Font`](TextButton.md) property but
allows setting fonts that don't exist in [`Enum.Font`](../enums/Font.md).

This property is kept in sync with the [`Font`](TextButton.md)
property, such that when setting [`FontFace`](TextButton.md), the
font is set to the corresponding [`Enum.Font`](../enums/Font.md) value or to
[`Enum.Font.Unknown`](../enums/Font.md) if there are no matches.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.FontSize

Determines the font size to be used.

This property determines the font size to be used.

- **Type:** `FontSize`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated in favor of [`TextSize`](TextButton.md) which
is an integer and not an enum and thus offers far more options for sizes.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextButton.LineHeight

Scales the spacing between lines of text in the [`Class.TextButton`](TextButton.md).

Controls the height of lines as a multiple of the font's `em` square size
by scaling the spacing between lines of text in the [`Class.TextButton`](TextButton.md).
Valid values range from `1.0` to `3.0`, defaulting to `1.0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.LocalizedText

Sets whether a [`Class.TextButton`](TextButton.md) should be [`Class.GuiBase2d.Localize`](GuiBase2d.md) or
not.

This property sets whether a [`Class.TextButton`](TextButton.md) should regard
[`Class.GuiBase2d.Localize`](GuiBase2d.md) or not.

- **Type:** `string`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### TextButton.MaxVisibleGraphemes

The maximum number of graphemes the [`Class.TextButton`](TextButton.md) can show.

This property controls the maximum number of graphemes (or units of text)
that are shown on the [`Class.TextButton`](TextButton.md). It is primarily provided as an
easy way to create a
[typewriter effect](../../../ui/animation.md#typewriter-effect) where the
characters appear one at a time.

Changing the property does not change the position or size of the visible
graphemes; the layout will be calculated as if all graphemes are visible.

Setting the property to `-1` disables the limit and shows the entirety of
the [`Text`](TextButton.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.OpenTypeFeatures

Applies OpenType font features, such as stylistic sets, to the text
rendered by the [`Class.TextButton`](TextButton.md).

A comma-separated list of
[OpenType](https://learn.microsoft.com/typography/opentype/spec/featuretags)
feature tags applied to text rendered by the [`Class.TextButton`](TextButton.md) (for
example, `zero` for slashed zeros). Whitespace around each tag is ignored.
Defaults to an empty string, which applies no additional features.

Only a supported subset of tags is applied. If a tag can't be parsed,
isn't supported, or uses unsupported partial enabling with brackets, all
tags are discarded.
[`OpenTypeFeaturesError`](TextButton.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.OpenTypeFeaturesError

Read-only property that contains the error message, if any, produced while
applying [`OpenTypeFeatures`](TextButton.md).

Read-only message produced when a tag in
[`OpenTypeFeatures`](TextButton.md) can't be applied —
for example, when a tag fails to parse, isn't supported, or uses
unsupported partial (bracketed) enabling. Empty while the current
[`OpenTypeFeatures`](TextButton.md) value applies
successfully.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### TextButton.RichText

Determines whether the [`Class.TextButton`](TextButton.md) renders its text using rich text
formatting.

This property determines whether the [`Class.TextButton`](TextButton.md) renders its text
using [rich text](../../../ui/rich-text.md) markup to style sections of
the string in bold, italics, specific colors, and more.

To use rich text, simply include rich text formatting tags in the
[`Text`](TextButton.md) string.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.Text

Determines the string rendered by the [`Class.TextButton`](TextButton.md).

This property determines the text content rendered by the
[`Class.TextButton`](TextButton.md). The visual properties of the string rendered to the
screen is determined by [`TextColor3`](TextButton.md),
[`TextTransparency`](TextButton.md),
[`TextSize`](TextButton.md), [`Font`](TextButton.md),
[`TextScaled`](TextButton.md),
[`TextWrapped`](TextButton.md),
[`TextXAlignment`](TextButton.md) and
[`TextYAlignment`](TextButton.md).

It is possible to render emoji such as 🔒 and other symbols which aren't
affected by the [`TextColor3`](TextButton.md) property. These
can be pasted into [`Class.Script`](Script.md) and [`Class.LocalScript`](LocalScript.md) objects, as well
as the field within the [Properties](../../../studio/properties.md)
window.

This property may contain newline characters. Similarly, this property may
contain a tab character, but it will render as a space instead.

- **Type:** `string`
- **Code samples:** Fading-Banner, Emoji-in-Text
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextBounds

Read-only property which reflects the absolute size of rendered text in
offsets.

This read-only property reflects the absolute size of rendered text in
offsets, meaning that if you try to fit text into a rectangle, this
property would reflect the minimum dimensions of the rectangle you'd need
in order to fit the text.

Using [`Class.TextService:GetTextSize()`](TextService.md), you can predict what
[`TextBounds`](TextButton.md) will be given a string,
[`Font`](TextButton.md), [`TextSize`](TextButton.md), and
frame size.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextButton.TextColor

Determines the color of text.

This property determines the color of text.

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextButton.TextColor3`](TextButton.md) which
should be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextButton.TextColor3

Determines the color of rendered text.

This property determines the color of all the text rendered by the
[`Class.TextButton`](TextButton.md) element.

- **Type:** `Color3`
- **Code samples:** Countdown-Text
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextDirection

Direction in which the text is rendered.

[`Enum.TextDirection`](../enums/TextDirection.md) in which the text is rendered.

- **Type:** `TextDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextFits

A boolean representation of whether the button's text fits within the size
of it.

A boolean representation of whether the button's text fits within the size
of it.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextButton.TextScaled

Changes whether text is resized to fit within the [`Class.TextButton`](TextButton.md).

This property determines whether text is scaled so that it fills the
button's entire space. When enabled, [`TextSize`](TextButton.md)
is ignored and [`TextWrapped`](TextButton.md) is automatically
enabled. This property is useful for rendering text elements within
[`BillboardGuis`](BillboardGui.md). When this property is used for
[on-screen UI](../../../ui/on-screen-containers.md), it may be helpful to
use a [`Class.UITextSizeConstraint`](UITextSizeConstraint.md) to restrict the range of possible text
sizes.

###### Automatic Sizing

It's recommended that you avoid usage of
[`TextScaled`](TextButton.md) and adjust UI to take advantage
of the [`AutomaticSize`](GuiObject.md) property instead.
Here are the core differences between the two properties:

- [`TextScaled`](TextButton.md) scales the content (text) to
  accommodate the UI. Without careful consideration, some text may become
  unreadable if scaled too small.

- [`AutomaticSize`](GuiObject.md) resizes the UI to
  accommodate content while maintaining a consistent font size. For more
  information, see [here](../../../ui/size-modifiers.md#automatic-sizing).

Additionally, it's recommended that you avoid applying both
[`AutomaticSize`](GuiObject.md) and
[`TextScaled`](TextButton.md) and to the same
[`Class.TextButton`](TextButton.md). [`AutomaticSize`](GuiObject.md)
determines the maximum amount of available space that a [`Class.GuiObject`](GuiObject.md)
can use (in this case, text), while
[`TextScaled`](TextButton.md) uses the available space
determined by [`AutomaticSize`](GuiObject.md) to scale the
font size up to the maximum font size (100) if there are no size
constraints.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextSize

Determines the line height of text in offsets.

This property determines the height of one line of rendered text. The unit
is in offsets, not points (which is used in most document editing
programs). The [`Enum.Font.Legacy`](../enums/Font.md) font does not hold this property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextStrokeColor3

Determines the color of the text stroke (outline).

This property sets the color of the stroke, or outline, of rendered text.
Along with
[`TextStrokeTransparency`](TextButton.md), it
determines the final visual appearance of the text stroke.

As a powerful alternative which supports color gradients, see
[`Class.UIStroke`](UIStroke.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextStrokeTransparency

Determines the transparency of the text stroke (outline).

This property sets the transparency of the stroke, or outline, of rendered
text. Along with [`TextStrokeColor3`](TextButton.md), it
determines the final visual appearance of the text stroke.

Note that text stroke is multiple renderings of the same transparency, so
this property is essentially multiplicative on itself four times over.
Therefore, it's recommended to set
[`TextStrokeTransparency`](TextButton.md) to a
value in the range of `0.75` to `1` for more a more subtle effect.

As a powerful alternative which supports color gradients, see
[`Class.UIStroke`](UIStroke.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextTransparency

Determines the transparency of rendered text.

This property determines the transparency of all the text rendered by the
[`Class.TextButton`](TextButton.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextTruncate

Controls the truncation of the text displayed in the [`Class.TextButton`](TextButton.md).

Controls the truncation of the text displayed in the [`Class.TextButton`](TextButton.md).

- **Type:** `TextTruncate`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextWrap

Determines whether or not text should wrap at the edges of the
[`Class.TextButton`](TextButton.md) element's space.

This property determines whether or not text should wrap at the edges of
the [`Class.TextButton`](TextButton.md) element's space.

- **Type:** `boolean`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextButton.TextWrapped`](TextButton.md) which
should be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextButton.TextWrapped

Determines if text wraps to multiple lines within the [`Class.TextButton`](TextButton.md)
element's space, truncating excess text.

When enabled, this property will render text on multiple lines within a
[`Class.TextButton`](TextButton.md) element's space so that
[`TextBounds`](TextButton.md) will never exceed the
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the element. This is achieved by
breaking long lines of text into multiple lines.

Line breaks will prefer whitespace; should a long unbroken word exceed the
width of the element, that word will be broken into multiple lines.

If further line breaks would cause the vertical height of the text (the
**Y** component of [`TextBounds`](TextButton.md)) to exceed the
vertical height of the element (the **Y** component of
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md)), then that line will not be rendered at
all.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextXAlignment

Determines the horizontal alignment of rendered text.

This property determines the horizontal alignment of text rendered within
the object's space. It is used in conjunction with
[`TextYAlignment`](TextButton.md) to fully determine text
alignment on both axes.

Note that this property won't affect the read-only properties
[`TextBounds`](TextButton.md) and
[`TextFits`](TextButton.md).

- **Type:** `TextXAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextButton.TextYAlignment

Determines the vertical alignment of rendered text.

This property determines the vertical alignment of text rendered within
the object's space. It is used in conjunction with
[`TextXAlignment`](TextButton.md) to fully determine text
alignment on both axes.

Note that this property won't affect the read-only properties
[`TextBounds`](TextButton.md) and
[`TextFits`](TextButton.md).

- **Type:** `TextYAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
