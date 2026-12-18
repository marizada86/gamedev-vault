---
title: "TextLabel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextLabel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextLabel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextLabel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2591bdc586ffd70b3792fa6705e26b5a64867446d9a155fed0c4b8e78d468991
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextLabel

A 2D user interface element that displays non-interactive text.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiLabel
- **Code samples:** Game-State-Text

## Description

A [`Class.TextLabel`](TextLabel.md) renders a rectangle, like a [`Class.Frame`](Frame.md), with styled
text. The rectangle can be used to define text boundaries, text scaling
([`TextScaled`](TextLabel.md)), wrapping
([`TextWrapped`](TextLabel.md)), and alignment
([`TextXAlignment`](TextLabel.md) and/or
[`TextYAlignment`](TextLabel.md)).

This class contains properties that control the display of the text, such as
[`Font`](TextLabel.md) and [`TextColor3`](TextLabel.md). To
display only text and hide the background rectangle, set
[`BackgroundTransparency`](TextLabel.md) to `1`.

A [`Class.UITextSizeConstraint`](UITextSizeConstraint.md) object can be used to constrain the size of
text with [`TextScaled`](TextLabel.md) enabled. It is recommended
that the size of text is no lower than `9`, otherwise it may not be visible to
many users.

## Properties

### TextLabel.ContentText

A copy of [`Class.TextLabel.Text`](TextLabel.md) that contains exactly what is being
rendered by the [`Class.TextLabel`](TextLabel.md).

This property provides a copy of [`Text`](TextLabel.md) that contains
exactly what is being rendered by the [`Class.TextLabel`](TextLabel.md). This is useful
for eliminating style tags used for [rich text](../../../ui/rich-text.md)
markup; for example, when [`RichText`](TextLabel.md) is enabled,
the [`ContentText`](TextLabel.md) property shows the text as
it appears to the user.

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

### TextLabel.Font

Determines the font used to render text.

This property selects one of several pre-defined fonts with which the
[`Class.TextLabel`](TextLabel.md) will render its text. Some fonts have bold, italic
and/or light variants.

With the exception of the [`Enum.Font.Legacy`](../enums/Font.md) font, each font will render
text with the line height equal to the [`TextSize`](TextLabel.md)
property.

The [`Enum.Font.Code`](../enums/Font.md) font is the only monospace font. It has the unique
property that each character has the exact same width and height ratio of
1:2, where the width of each character is approximately half the
[`TextSize`](TextLabel.md) property.

This property is kept in sync with the [`FontFace`](TextLabel.md)
property.

- **Type:** [`Enum.Font`](../enums/Font.md)
- **Tags:** Hidden, NotReplicated
- **Code samples:** Show-All-Fonts, Cycle-Font
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextLabel.FontFace

Determines the font used to render text.

This property is similar to the [`Font`](TextLabel.md) property but
allows setting fonts that don't exist in [`Enum.Font`](../enums/Font.md).

This property is kept in sync with the [`Font`](TextLabel.md)
property, such that when setting [`FontFace`](TextLabel.md), the
font is set to the corresponding [`Enum.Font`](../enums/Font.md) value or to
[`Enum.Font.Unknown`](../enums/Font.md) if there are no matches.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.FontSize

Determines the font size to be used.

This property determines the font size to be used.

- **Type:** `FontSize`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated in favor of [`TextSize`](TextLabel.md) which
is an integer and not an enum and thus offers far more options for sizes.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextLabel.LineHeight

Scales the spacing between lines of text in the [`Class.TextLabel`](TextLabel.md).

Controls the height of lines as a multiple of the font's `em` square size
by scaling the spacing between lines of text in the [`Class.TextLabel`](TextLabel.md).
Valid values range from `1.0` to `3.0`, defaulting to `1.0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.LocalizedText

Read-only string containing the automatically-localized text that the
[`Class.TextLabel`](TextLabel.md) renders.

This read-only property holds the automatically-localized text that the
[`Class.TextLabel`](TextLabel.md) renders. When automatic localization is enabled through
[`AutoLocalize`](GuiBase2d.md) and the label's
[`Text`](TextLabel.md) matches an entry in an applicable localization
table for the player's locale, this property contains the translated
string that is actually displayed; when no translation applies, it falls
back to the label's own text. It defaults to an empty string and can't be
set from a script.

- **Type:** `string`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### TextLabel.MaxVisibleGraphemes

The maximum number of graphemes the [`Class.TextLabel`](TextLabel.md) can show.

This property controls the maximum number of graphemes (or units of text)
that are shown on the [`Class.TextLabel`](TextLabel.md). It is primarily provided as an
easy way to create a
[typewriter effect](../../../ui/animation.md#typewriter-effect) where the
characters appear one at a time.

Changing the property does not change the position or size of the visible
graphemes; the layout will be calculated as if all graphemes are visible.

Setting the property to `-1` disables the limit and shows the entirety of
the [`Text`](TextLabel.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.OpenTypeFeatures

Applies OpenType typographic features to the text rendered by the
[`Class.TextLabel`](TextLabel.md).

This property is a comma-separated list of OpenType feature tags that are
applied when the [`Class.TextLabel`](TextLabel.md) shapes and renders its text, such as
`zero` for slashed zeros or `ss03` for a stylistic set. It defaults to an
empty string, which applies no additional features.

Each entry uses the standard OpenType feature-string syntax (for example,
`zero` or `ss03`). Only a supported subset of features is applied; a
feature that isn't supported, a malformed string, or the bracketed
partial-enabling syntax (for example, `zero[1:3]`) is rejected, and the
reason is reported through
[`OpenTypeFeaturesError`](TextLabel.md).

This property supports [styling](../../../ui/styling/index.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.OpenTypeFeaturesError

Read-only property that describes why the
[`Class.TextLabel.OpenTypeFeatures`](TextLabel.md) string could not be applied.

This read-only property reports the error, if any, encountered while
parsing and applying the
[`OpenTypeFeatures`](TextLabel.md) string. It defaults to
an empty string, which indicates that the requested features were applied
successfully.

When a feature can't be applied, this property is set to one of the
following messages:

- `Failed to parse features.` when a feature string is malformed.
- `Unsupported feature: <tag>` when a feature isn't part of the supported
  set.
- `Partial feature enabling not supported.` when the string uses the
  bracketed range syntax.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### TextLabel.RichText

Determines whether the [`Class.TextLabel`](TextLabel.md) renders its text using rich text
formatting.

This property determines whether the [`Class.TextLabel`](TextLabel.md) renders its text
using [rich text](../../../ui/rich-text.md) markup to style sections of
the string in bold, italics, specific colors, and more.

To use rich text, simply include rich text formatting tags in the
[`Text`](TextLabel.md) string.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.Text

Determines the string rendered by the [`Class.TextLabel`](TextLabel.md).

This property determines the text content rendered by the
[`Class.TextLabel`](TextLabel.md). The visual properties of the string rendered to the
screen is determined by [`TextColor3`](TextLabel.md),
[`TextTransparency`](TextLabel.md),
[`TextSize`](TextLabel.md), [`Font`](TextLabel.md),
[`TextScaled`](TextLabel.md),
[`TextWrapped`](TextLabel.md),
[`TextXAlignment`](TextLabel.md) and
[`TextYAlignment`](TextLabel.md).

It is possible to render emoji such as 🔒 and other symbols which aren't
affected by the [`TextColor3`](TextLabel.md) property. These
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

### TextLabel.TextBounds

Read-only property which reflects the absolute size of rendered text in

This read-only property reflects the absolute size of rendered text in
offsets, meaning that if you try to fit text into a rectangle, this
property would reflect the minimum dimensions of the rectangle you'd need
in order to fit the text.

Using [`Class.TextService:GetTextSize()`](TextService.md), you can predict what
[`TextBounds`](TextLabel.md) will be given a string,
[`Font`](TextLabel.md), [`TextSize`](TextLabel.md), and
frame size.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Dynamic-TextBox-Size
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextLabel.TextColor

Determines the color of text.

This property determines the color of text.

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.TextLabel.TextColor3`](TextLabel.md) which should
be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextLabel.TextColor3

Determines the color of rendered text.

This property determines the color of all the text rendered by the
[`Class.TextLabel`](TextLabel.md) element.

- **Type:** `Color3`
- **Code samples:** Countdown-Text
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextDirection

Direction in which the text is rendered.

This property sets the base direction in which the [`Class.TextLabel`](TextLabel.md)
orders and renders its text, using a value of the [`Enum.TextDirection`](../enums/TextDirection.md)
enum. It defaults to [`Enum.TextDirection.Auto`](../enums/TextDirection.md), which infers the direction
from the content of [`Text`](TextLabel.md) so that left-to-right and
right-to-left scripts are ordered correctly. Set it to
[`Enum.TextDirection.LeftToRight`](../enums/TextDirection.md) or [`Enum.TextDirection.RightToLeft`](../enums/TextDirection.md) to
force a specific direction regardless of the text content.

This property supports [styling](../../../ui/styling/index.md).

- **Type:** `TextDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextFits

A boolean representation of whether the label's text fits within the size
of it.

This read-only property is `true` when the text rendered by the
[`Class.TextLabel`](TextLabel.md) fits entirely within the element's
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md), and `false` when the text is too large and
is therefore clipped or truncated. It's computed from
[`TextBounds`](TextLabel.md) relative to the available space,
so it reflects the combined effect of
[`TextWrapped`](TextLabel.md),
[`TextTruncate`](TextLabel.md), and
[`TextScaled`](TextLabel.md).

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextLabel.TextScaled

Changes whether text is resized to fit within the [`Class.TextLabel`](TextLabel.md).

This property determines whether text is scaled so that it fills the
label's entire space. When enabled, [`TextSize`](TextLabel.md) is
ignored and [`TextWrapped`](TextLabel.md) is automatically
enabled. This property is useful for rendering text elements within
[`BillboardGuis`](BillboardGui.md). When this property is used for
[on-screen UI](../../../ui/on-screen-containers.md), it may be helpful to
use a [`Class.UITextSizeConstraint`](UITextSizeConstraint.md) to restrict the range of possible text
sizes.

###### Automatic Sizing

It's recommended that you avoid usage of
[`TextScaled`](TextLabel.md) and adjust UI to take advantage of
the [`AutomaticSize`](GuiObject.md) property instead. Here
are the core differences between the two properties:

- [`TextScaled`](TextLabel.md) scales the content (text) to
  accommodate the UI. Without careful consideration, some text may become
  unreadable if scaled too small.

- [`AutomaticSize`](GuiObject.md) resizes the UI to
  accommodate content while maintaining a consistent font size. For more
  information, see [here](../../../ui/size-modifiers.md#automatic-sizing).

Additionally, it's recommended that you avoid applying both
[`AutomaticSize`](GuiObject.md) and
[`TextScaled`](TextLabel.md) and to the same [`Class.TextLabel`](TextLabel.md).
[`AutomaticSize`](GuiObject.md) determines the maximum
amount of available space that a [`Class.GuiObject`](GuiObject.md) can use (in this case,
text), while [`TextScaled`](TextLabel.md) uses the available
space determined by [`AutomaticSize`](GuiObject.md) to scale
the font size up to the maximum font size (100) if there are no size
constraints.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextSize

Determines the line height of text in offsets.

This property determines the height of one line of rendered text. The unit
is in offsets, not points (which is used in most document editing
programs). The [`Enum.Font.Legacy`](../enums/Font.md) font does not hold this property.

- **Type:** `float`
- **Code samples:** Kaboom-Text
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextStrokeColor3

Determines the color of the text stroke (outline).

This property sets the color of the stroke, or outline, of rendered text.
Along with
[`TextStrokeTransparency`](TextLabel.md), it
determines the final visual appearance of the text stroke.

As a powerful alternative which supports color gradients, see
[`Class.UIStroke`](UIStroke.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextStrokeTransparency

Determines the transparency of the text stroke (outline).

This property sets the transparency of the stroke, or outline, of rendered
text. Along with [`TextStrokeColor3`](TextLabel.md), it
determines the final visual appearance of the text stroke.

Note that text stroke is multiple renderings of the same transparency, so
this property is essentially multiplicative on itself four times over.
Therefore, it's recommended to set
[`TextStrokeTransparency`](TextLabel.md) to a value
in the range of `0.75` to `1` for more a more subtle effect.

As a powerful alternative which supports color gradients, see
[`Class.UIStroke`](UIStroke.md).

- **Type:** `float`
- **Code samples:** Text-Highlight-Oscillation
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextTransparency

Determines the transparency of rendered text.

This property determines the transparency of all the text rendered by the
[`Class.TextLabel`](TextLabel.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextTruncate

Controls the truncation of the text displayed in the [`Class.TextLabel`](TextLabel.md).

This property controls how the [`Class.TextLabel`](TextLabel.md) truncates text that is
too large to fit within the element, using a value of the
[`Enum.TextTruncate`](../enums/TextTruncate.md) enum. It defaults to [`Enum.TextTruncate.None`](../enums/TextTruncate.md), which
leaves text untruncated. [`Enum.TextTruncate.AtEnd`](../enums/TextTruncate.md) truncates at word
boundary and replaces the overflowing graphemes with an ellipsis (`...`),
respecting word boundaries where possible, while
[`Enum.TextTruncate.SplitWord`](../enums/TextTruncate.md) truncates inside a word when the line ends
in the middle of one.

This property supports [styling](../../../ui/styling/index.md).

- **Type:** `TextTruncate`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextWrap

Determines whether or not text should wrap at the edges of the
[`Class.TextLabel`](TextLabel.md) element's space.

This property determines whether or not text should wrap at the edges of
the [`Class.TextLabel`](TextLabel.md) element's space.

- **Type:** `boolean`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is simply an alias for [`TextWrapped`](TextLabel.md). Use
the past-tense version instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### TextLabel.TextWrapped

Determines if text wraps to multiple lines within the [`Class.TextLabel`](TextLabel.md)

When enabled, this property will render text on multiple lines within a
[`Class.TextLabel`](TextLabel.md) element's space so that
[`TextBounds`](TextLabel.md) will never exceed the
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the element. This is achieved by
breaking long lines of text into multiple lines.

Line breaks will prefer whitespace; should a long unbroken word exceed the
width of the element, that word will be broken into multiple lines.

If further line breaks would cause the vertical height of the text (the
**Y** component of [`TextBounds`](TextLabel.md)) to exceed the
vertical height of the element (the **Y** component of
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md)), then that line will not be rendered at
all.

- **Type:** `boolean`
- **Code samples:** Long-Text-Wrapping
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextXAlignment

Determines the horizontal alignment of rendered text.

This property determines the horizontal alignment of text rendered within
the object's space. It is used in conjunction with
[`TextYAlignment`](TextLabel.md) to fully determine text
alignment on both axes.

Note that this property won't affect the read-only properties
[`TextBounds`](TextLabel.md) and
[`TextFits`](TextLabel.md).

- **Type:** `TextXAlignment`
- **Code samples:** Text-Alignment
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### TextLabel.TextYAlignment

Determines the vertical alignment of rendered text.

This property determines the vertical alignment of text rendered within
the object's space. It is used in conjunction with
[`TextXAlignment`](TextLabel.md) to fully determine text
alignment on both axes.

Note that this property won't affect the read-only properties
[`TextBounds`](TextLabel.md) and
[`TextFits`](TextLabel.md).

- **Type:** `TextYAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Text
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
