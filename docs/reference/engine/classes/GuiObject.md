---
title: "GuiObject"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GuiObject.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GuiObject.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GuiObject
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54ffd4e91648397d402c5153890c5a89e750ed15f77993bd793aac7212a77430
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiObject

An abstract class for all 2D user interface objects.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiBase2d
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** CanvasGroup, Frame, GuiButton, GuiLabel, InputActionLabel, ScrollingFrame, TextBox, TextChannelWindow, VideoDisplay, VideoFrame, ViewportFrame

## Description

[`Class.GuiObject`](GuiObject.md) is an abstract class (much like [`Class.BasePart`](BasePart.md)) for a 2D
user interface object. It defines all the properties relating to the display
of a graphical user interface (GUI) object such as [`Size`](GuiObject.md)
and [`Position`](GuiObject.md). It also has some useful read‑only
properties like [`AbsolutePosition`](GuiObject.md),
[`AbsoluteSize`](GuiObject.md), and
[`AbsoluteRotation`](GuiObject.md).

To manipulate the layout of GUI objects in special ways, you can use a layout
structure such as [list/flex](../../../ui/list-flex-layouts.md) or
[grid](../../../ui/grid-table-layouts.md), and you can style them beyond their
core properties through
[appearance modifiers](../../../ui/appearance-modifiers.md).

Although it's possible to detect mouse button events on any GUI object using
[`InputBegan`](GuiObject.md) and
[`InputEnded`](GuiObject.md), only [`Class.ImageButton`](ImageButton.md) and
[`Class.TextButton`](TextButton.md) have convenient dedicated events such as
[`Activated`](TextButton.md) to detect click/press.

## Properties

### GuiObject.Active

Determines whether this UI element sinks input.

This property determines whether the [`Class.GuiObject`](GuiObject.md) will sink input to
3D space, such as underlying models with a [`Class.ClickDetector`](ClickDetector.md) class
like [`Class.DragDetector`](DragDetector.md).

For [`Class.GuiButton`](GuiButton.md) objects ([`Class.ImageButton`](ImageButton.md) and
[`Class.TextButton`](TextButton.md)), this property determines whether
[`Activated`](GuiButton.md) fires
([`AutoButtonColor`](GuiButton.md) will still work for
those as well). The events [`InputBegan`](GuiObject.md),
[`InputChanged`](GuiObject.md), and
[`InputEnded`](GuiObject.md) work as normal no matter the value
of this property.

- **Type:** `boolean`
- **Code samples:** TextButton-Active-Debounce
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.AnchorPoint

Determines the origin point of a [`Class.GuiObject`](GuiObject.md), relative to its
absolute size.

This property determines the origin point of a [`Class.GuiObject`](GuiObject.md), relative
to its absolute size. The origin point determines from where the element
is positioned (through [`Class.GuiObject.Position`](GuiObject.md)) and from which the
rendered [`Class.GuiObject.Size`](GuiObject.md) expands.

See [here](../../../ui/position-and-size.md#anchorpoint) for illustrated
diagrams and details.

- **Type:** `Vector2`
- **Code samples:** AnchorPoint-Demo
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.AutomaticSize

Determines whether resizing occurs based on child content.

This property is used to automatically size parent UI objects based on the
size of its descendants. You can use this property to dynamically add text
and other content to a UI object at edit or run time, and the size will
adjust to fit that content.

When [`AutomaticSize`](GuiObject.md) is set to an
[`Enum.AutomaticSize`](../enums/AutomaticSize.md) value to anything other than
[`None`](../enums/AutomaticSize.md), this UI object may resize depending on its
child content.

For more information on how to use this property and how it works, please
see [here](../../../ui/size-modifiers.md#automatic-sizing).

- **Type:** `AutomaticSize`
- **Code samples:** automaticsize-uilistlayout
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.BackgroundColor

Determines the color of the [`Class.GuiObject`](GuiObject.md) background.

Determines the color of the [`Class.GuiObject`](GuiObject.md) background.

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated in favor of the [`Datatype.Color3`](../datatypes/Color3.md) property
[`Class.GuiObject.BackgroundColor3`](GuiObject.md), which should be used in new work
instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### GuiObject.BackgroundColor3

Determines the [`Class.GuiObject`](GuiObject.md) background color.

This property determines the color of a [`Class.GuiObject`](GuiObject.md) background (the
fill color). If your element contains text, such as a [`Class.TextBox`](TextBox.md),
[`Class.TextButton`](TextButton.md), or [`Class.TextLabel`](TextLabel.md), make sure the color of your
background contrasts the text's color.

Another property that determines the visual properties of the background
is [`Class.GuiObject.BackgroundTransparency`](GuiObject.md); if this is set to `1`,
neither the background nor the border will render.

See also [`BorderColor3`](GuiObject.md).

- **Type:** `Color3`
- **Code samples:** Rainbow-Frame
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.BackgroundTransparency

Determines the transparency of the [`Class.GuiObject`](GuiObject.md) background and
border.

This property determines the transparency of the [`Class.GuiObject`](GuiObject.md)
background and border. It does not, however, determine the transparency of
text if the GUI is a [`Class.TextBox`](TextBox.md), [`Class.TextButton`](TextButton.md), or
[`Class.TextLabel`](TextLabel.md); text transparency is determined
[`Class.TextBox.TextTransparency`](TextBox.md), [`Class.TextButton.TextTransparency`](TextButton.md), and
[`Class.TextLabel.TextTransparency`](TextLabel.md) respectively.

If this property is set to `1`, neither the background nor the border will
render and the GUI background will be completely transparent.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.BorderColor

Determines the color of the [`Class.GuiObject`](GuiObject.md) border.

Determines the color of the [`Class.GuiObject`](GuiObject.md) border.

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated in favor of the [`Datatype.Color3`](../datatypes/Color3.md) property
BorderColor3, which should be used in new work instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### GuiObject.BorderColor3

Determines the color of the [`Class.GuiObject`](GuiObject.md) border.

Determines the color of the [`Class.GuiObject`](GuiObject.md) rectangular border (also
known as the stroke color). This is separate from the object's
[`Class.GuiObject.BackgroundColor3`](GuiObject.md). You will not be able to see the
object's border if its [`Class.GuiObject.BorderSizePixel`](GuiObject.md) property is set
to `0`.

Note that the [`Class.UIStroke`](UIStroke.md) component allows for more advanced border
effects.

- **Type:** `Color3`
- **Code samples:** Button-Highlight
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.BorderMode

Determines in what manner the [`Class.GuiObject`](GuiObject.md) border is laid out
relative to its dimensions.

This property determines in what manner the [`Class.GuiObject`](GuiObject.md) border is
laid out relative to its dimensions using the enum of the same name,
[`Enum.BorderMode`](../enums/BorderMode.md).

Note that [`Class.UIStroke`](UIStroke.md) can override this property and allow for more
advanced border effects.

- **Type:** `BorderMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.BorderSizePixel

Determines the pixel width of the [`Class.GuiObject`](GuiObject.md) border.

This property determines how wide the [`Class.GuiObject`](GuiObject.md) border renders, in
pixels. Setting this to 0 disables the border altogether.

Note that [`Class.UIStroke`](UIStroke.md) can override this property and allow for more
advanced border effects.

- **Type:** `int`
- **Code samples:** Button-Highlight
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.ClipsDescendants

Determines if descendant [`GuiObjects`](GuiObject.md) outside of the
bounds of a parent GUI element should render.

This property determines if the [`Class.GuiObject`](GuiObject.md) will clip (make
invisible) any portion of descendant GUI elements that would otherwise
render outside the bounds of the rectangle.

###### Rotation Behavior

When [`Class.StarterGui.ClipsDescendantsSupportsRotation`](StarterGui.md) is enabled,
clipping works correctly for rotated shapes. However, clipping **by**
rotated shapes (when the clipping parent itself is rotated) or by rounded
corners ([`Class.UICorner`](UICorner.md)) is not supported.

When [`Class.StarterGui.ClipsDescendantsSupportsRotation`](StarterGui.md) is **not**
enabled and this [`Class.GuiObject`](GuiObject.md) or any ancestor [`Class.GuiObject`](GuiObject.md) has a
**non‑zero** [`Rotation`](GuiObject.md), this property is
**ignored** and descendant GUI elements will render regardless of this
property's value.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Draggable

Determines whether a [`Class.GuiObject`](GuiObject.md) (and its descendants) can be
dragged around the screen.

This indicates whether a [`Class.GuiObject`](GuiObject.md) (and its descendants) can be
dragged around the screen.

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This property is deprecated. Use [`Class.UIDragDetector`](UIDragDetector.md) instead, as it
supports more input types and can be better customized.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.GuiState

Determines whether the player's mouse is being actively pressed on the
[`Class.GuiObject`](GuiObject.md) or not.

When the player's finger is being tapped and held on the
[`Class.GuiObject`](GuiObject.md), the [`GuiState`](GuiObject.md) of the
[`Class.GuiObject`](GuiObject.md) will be set to [`Press`](../enums/GuiState.md). Similarly,
When the player's finger is being released from the [`Class.GuiObject`](GuiObject.md), the
[`GuiState`](GuiObject.md) of the [`Class.GuiObject`](GuiObject.md) will be set
to [`Idle`](../enums/GuiState.md), and when
[`Interactable`](GuiObject.md) is turned off on the
[`Class.GuiObject`](GuiObject.md), the `Class.GuiState` of the [`Class.GuiObject`](GuiObject.md) will be
set to [`NonInteractable`](../enums/GuiState.md).

- **Type:** `GuiState`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### GuiObject.InputSink

Controls whether, and how, the [`Class.GuiObject`](GuiObject.md) sinks input that occurs
over it.

Controls whether, and to what degree, the [`Class.GuiObject`](GuiObject.md) sinks input
that occurs over it, using [`Enum.InputSink`](../enums/InputSink.md). Sinking input prevents it
from passing through to objects behind the element, including 3D objects
in the world such as those with a [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md). It defaults to [`Enum.InputSink.None`](../enums/InputSink.md), except on
[`Class.GuiButton`](GuiButton.md) objects ([`Class.ImageButton`](ImageButton.md) and [`Class.TextButton`](TextButton.md)),
where it defaults to [`Enum.InputSink.Activate`](../enums/InputSink.md).

- [`Enum.InputSink.None`](../enums/InputSink.md) — the object does not sink input on its own.
- [`Enum.InputSink.Activate`](../enums/InputSink.md) — the object sinks the mouse-button and touch
  press/release input used to activate it, but lets other input (such as
  mouse movement) pass through.
- [`Enum.InputSink.All`](../enums/InputSink.md) — the object sinks all input that occurs over it.

This property is a more granular successor to the boolean
[`Active`](GuiObject.md) property, which can only sink all input or
none. The [`InputBegan`](GuiObject.md),
[`InputChanged`](GuiObject.md), and
[`InputEnded`](GuiObject.md) events fire regardless of this
property's value.

- **Type:** `InputSink`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiObject.Interactable

Determines whether the [`Class.GuiButton`](GuiButton.md) can be interacted with or not, or
if the [`GuiState`](../enums/GuiState.md) of the [`Class.GuiObject`](GuiObject.md) is changing or
not.

Determines whether the [`Class.GuiButton`](GuiButton.md) can be interacted with or not, or
if the [`GuiState`](../enums/GuiState.md) of the [`Class.GuiObject`](GuiObject.md) is changing or
not.

On a [`Class.GuiButton`](GuiButton.md):

- When the [`Interactable`](GuiObject.md) setting on the
  [`Class.GuiButton`](GuiButton.md) is set to `false`, the [`Class.GuiButton`](GuiButton.md) will no
  longer be able to be pressed or clicked, and the
  [`GuiState`](GuiObject.md) will be constantly set to
  [`NonInteractable`](../enums/GuiState.md).
- When the [`Interactable`](GuiObject.md) setting on the
  [`Class.GuiButton`](GuiButton.md) is set to `true`, the [`Class.GuiButton`](GuiButton.md) will behave
  normally again and the [`GuiState`](GuiObject.md) will behave
  normally.

On a [`Class.GuiObject`](GuiObject.md):

- When the [`Interactable`](GuiObject.md) setting on the
  [`Class.GuiButton`](GuiButton.md) is set to `false`, the
  [`GuiState`](GuiObject.md) will be constantly set to
  [`NonInteractable`](../enums/GuiState.md).
- When the [`Interactable`](GuiObject.md) setting on the
  [`Class.GuiButton`](GuiButton.md) is set to `true`, the
  [`GuiState`](GuiObject.md) will behave normally again.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.LayoutOrder

Controls the sort order of the [`Class.GuiObject`](GuiObject.md) when used with a
[`Class.UIGridStyleLayout`](UIGridStyleLayout.md).

This property controls the sorting order of the [`Class.GuiObject`](GuiObject.md) when
using a [`Class.UIGridStyleLayout`](UIGridStyleLayout.md) (such as [`Class.UIListLayout`](UIListLayout.md) or
[`Class.UIPageLayout`](UIPageLayout.md)) with [`SortOrder`](UIGridStyleLayout.md)
set to [`Enum.SortOrder.LayoutOrder`](../enums/SortOrder.md). It has no functionality if the object
does not have a sibling UI layout structure.

[`GuiObjects`](GuiObject.md) are sorted in ascending order where lower
values take priority over higher values. Objects with equal values fall
back to the order they were added in.

If you are unsure if you'll need to add an element between two existing
elements in the future, it's a good practice to use multiples of `100`
(`0`, `100`, `200`, etc.). This ensures a large gap of layout order values
which you can use for elements ordered in-between other elements.

See also [`ZIndex`](GuiObject.md) which determines the object's
**rendering** order instead of sorting order.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.NextSelectionDown

Sets the [`Class.GuiObject`](GuiObject.md) which will be selected when the gamepad
selector is moved downward.

This property sets the [`Class.GuiObject`](GuiObject.md) selected when the user moves the
[gamepad](../../../input/gamepad.md) selector downward. If this property
is empty, moving the gamepad downward will not change the selected GUI.

Moving the gamepad selector downward sets the
[`Class.GuiService.SelectedObject`](GuiService.md) to this object unless the GUI is not
[`Selectable`](GuiObject.md). Note that this property can be
set to a GUI element even if it is not
[`Selectable`](GuiObject.md), so you should ensure that the
value of a GUI's selectable property matches your expected behavior.

See also [`NextSelectionUp`](GuiObject.md),
[`NextSelectionLeft`](GuiObject.md), and
[`NextSelectionRight`](GuiObject.md).

- **Type:** `GuiObject`
- **Code samples:** creating-a-gamepad-selection-grid
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.NextSelectionLeft

Sets the [`Class.GuiObject`](GuiObject.md) which will be selected when the gamepad
selector is moved to the left.

This property sets the [`Class.GuiObject`](GuiObject.md) selected when the user moves the
[gamepad](../../../input/gamepad.md) selector to the left. If this
property is empty, moving the gamepad to the left will not change the
selected GUI.

Moving the gamepad selector to the left sets the
[`Class.GuiService.SelectedObject`](GuiService.md) to this object unless the GUI is not
[`Selectable`](GuiObject.md). Note that this property can be
set to a GUI element even if it is not
[`Selectable`](GuiObject.md), so you should ensure that the
value of a GUI's selectable property matches your expected behavior.

See also [`NextSelectionUp`](GuiObject.md),
[`NextSelectionDown`](GuiObject.md), and
[`NextSelectionRight`](GuiObject.md).

- **Type:** `GuiObject`
- **Code samples:** creating-a-gamepad-selection-grid
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.NextSelectionRight

Sets the [`Class.GuiObject`](GuiObject.md) which will be selected when the gamepad
selector is moved to the right.

This property sets the [`Class.GuiObject`](GuiObject.md) selected when the user moves the
[gamepad](../../../input/gamepad.md) selector to the right. If this
property is empty, moving the gamepad to the right will not change the
selected GUI.

Moving the gamepad selector to the right sets the
[`Class.GuiService.SelectedObject`](GuiService.md) to this object unless the GUI is not
[`Selectable`](GuiObject.md). Note that this property can be
set to a GUI element even if it is not
[`Selectable`](GuiObject.md), so you should ensure that the
value of a GUI's selectable property matches your expected behavior.

See also [`NextSelectionUp`](GuiObject.md),
[`NextSelectionDown`](GuiObject.md), and
[`NextSelectionLeft`](GuiObject.md).

- **Type:** `GuiObject`
- **Code samples:** creating-a-gamepad-selection-grid
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.NextSelectionUp

Sets the [`Class.GuiObject`](GuiObject.md) which will be selected when the gamepad
selector is moved upward.

This property sets the [`Class.GuiObject`](GuiObject.md) selected when the user moves the
[gamepad](../../../input/gamepad.md) selector upward. If this property is
empty, moving the gamepad upward will not change the selected GUI.

Moving the gamepad selector upward sets the
[`Class.GuiService.SelectedObject`](GuiService.md) to this object unless the GUI is not
[`Selectable`](GuiObject.md). Note that this property can be
set to a GUI element even if it is not
[`Selectable`](GuiObject.md), so you should ensure that the
value of a GUI's selectable property matches your expected behavior.

See also [`NextSelectionDown`](GuiObject.md),
[`NextSelectionLeft`](GuiObject.md),
[`NextSelectionRight`](GuiObject.md).

- **Type:** `GuiObject`
- **Code samples:** creating-a-gamepad-selection-grid
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Position

Determines the pixel and scalar position of the [`Class.GuiObject`](GuiObject.md).

This property determines the [`Class.GuiObject`](GuiObject.md) pixel and scalar position
using a [`Datatype.UDim2`](../datatypes/UDim2.md). Position is centered around the object's
[`Class.GuiObject.AnchorPoint`](GuiObject.md).

The scalar position is relative to the size of the parent GUI element, if
any.

The pixel portions of the [`Datatype.UDim2`](../datatypes/UDim2.md) value are the same regardless
of the parent GUI's size. The values represent the position of the object
in pixels. An object's actual pixel position can be read from the
[`Class.GuiBase2d.AbsolutePosition`](GuiBase2d.md) property.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Rotation

Determines the number of degrees by which the [`Class.GuiObject`](GuiObject.md) is
rotated.

This property determines the number of degrees by which the
[`Class.GuiObject`](GuiObject.md) is rotated. Rotation is relative to the **center** of
the object, **not** the [`AnchorPoint`](GuiObject.md), meaning
you cannot change the point of rotation. Additionally, this property is
not compatible with [`ClipsDescendants`](GuiObject.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Selectable

Determine whether the [`Class.GuiObject`](GuiObject.md) can be selected by a gamepad.

This property determines whether the [`Class.GuiObject`](GuiObject.md) can be selected
when navigating GUIs using a gamepad.

If this property is `true`, a GUI can be selected. Selecting a GUI also
sets the [`Class.GuiService.SelectedObject`](GuiService.md) property to that object.

When this is `false`, the GUI cannot be selected. However, setting this to
`false` when a GUI is selected will not deselect it nor change the value
of the [`Class.GuiService.SelectedObject`](GuiService.md) property.

Add [`Class.GuiObject.SelectionGained`](GuiObject.md) and [`Class.GuiObject.SelectionLost`](GuiObject.md)
will not fire for the element. To deselect a GuiObject, you must change
the [`Class.GuiService.SelectedObject`](GuiService.md) property.

This property is useful if a GUI is connected to several GUIs via
properties such as this [`Class.GuiObject.NextSelectionUp`](GuiObject.md),
[`Class.GuiObject.NextSelectionDown`](GuiObject.md), [`NextSelectionRight`](GuiObject.md),
or [`NextSelectionLeft`](GuiObject.md). Rather than change all of the
properties so that the Gamepad cannot select the GUI, you can disable its
Selectable property to temporarily prevent it from being selected. Then,
when you want the gamepad selector to be able to select the GUI, simply
re-enable its selectable property.

- **Type:** `boolean`
- **Code samples:** limiting-textbox-selection
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.SelectionImageObject

Overrides the default selection adornment used for gamepads.

This property overrides the default selection adornment used for gamepads.

Note that the chosen
[`SelectionImageObject`](GuiObject.md) overlays the
selected [`Class.GuiObject`](GuiObject.md) with the [`Size`](GuiObject.md) of the
image. For best results, you should size the custom `SelectionImageObject`
via the scale [`Datatype.UDim2`](../datatypes/UDim2.md) values to help ensure that the object
scales properly over the selected element.

Changing the [`SelectionImageObject`](GuiObject.md)
for a [`Class.GuiObject`](GuiObject.md) element only affects that element. To affect all
of a user's GUI elements, set the [`Class.PlayerGui.SelectionImageObject`](PlayerGui.md)
property.

To determine or set which GUI element is selected by the user, you can use
the [`Class.GuiService.SelectedObject`](GuiService.md) property. The player uses the
gamepad to select different GUI elements, invoking the
[`NextSelectionUp`](GuiObject.md),
[`NextSelectionDown`](GuiObject.md),
[`NextSelectionLeft`](GuiObject.md), and
[`NextSelectionRight`](GuiObject.md) events.

- **Type:** `GuiObject`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.SelectionOrder

The order of [`GuiObjects`](GuiObject.md) selected by the gamepad UI
selection.

GuiObjects with a lower SelectionOrder are selected earlier than
GuiObjects with a higher SelectionOrder when starting the gamepad
selection or calling [`Class.GuiService:Select()`](GuiService.md) on an ancestor. This
property does not affect directional navigation. Default value is 0.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Size

Determines the pixel and scalar size of the [`Class.GuiObject`](GuiObject.md).

This property determines the [`Class.GuiObject`](GuiObject.md) scalar and pixel size using
a [`Datatype.UDim2`](../datatypes/UDim2.md).

The scalar size is relative to the size of the parent GUI element, if any.

The pixel portions of the [`Datatype.UDim2`](../datatypes/UDim2.md) value are the same regardless
of the parent GUI's size. The values represent the size of the object in
pixels. An object's actual pixel size can be read from the
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) property.

If the [`Class.GuiObject`](GuiObject.md) has a parent, its size along each axis is also
influenced by the parent's
[`SizeConstraint`](GuiObject.md).

- **Type:** `UDim2`
- **Code samples:** Health-Bar
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.SizeConstraint

Sets the [`Size`](GuiObject.md) axes that the [`Class.GuiObject`](GuiObject.md) will
be based on, relative to the size of its parent.

This property sets the [`Size`](GuiObject.md) axes that the
[`Class.GuiObject`](GuiObject.md) will be based on, relative to the size of its parent.

This property is useful for creating GUI objects that are meant to scale
with either the width **or** height of a parent object, but not both,
effectively preserving the aspect ratio of the object.

- **Type:** `SizeConstraint`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.Transparency

A mixed property of
[`BackgroundTransparency`](GuiObject.md) and
[`TextTransparency`](TextLabel.md).

A mixed property of
[`BackgroundTransparency`](GuiObject.md) and
[`TextTransparency`](TextLabel.md).

- **Type:** `float`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated and indexing it will return
[`BackgroundTransparency`](GuiObject.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### GuiObject.Visible

Determines whether the [`Class.GuiObject`](GuiObject.md) and its descendants will be
rendered.

This property whether the [`Class.GuiObject`](GuiObject.md) and its descendants will be
rendered.

The rendering of individual components of a [`Class.GuiObject`](GuiObject.md) can be
controlled individually through transparency properties such as
[`Class.GuiObject.BackgroundTransparency`](GuiObject.md),
[`Class.TextLabel.TextTransparency`](TextLabel.md) and
[`Class.ImageLabel.ImageTransparency`](ImageLabel.md).

When this property is `false`, the [`Class.GuiObject`](GuiObject.md) will be ignored by
layout structures such as [`Class.UIListLayout`](UIListLayout.md), [`Class.UIGridLayout`](UIGridLayout.md), and
[`Class.UITableLayout`](UITableLayout.md). In other words, the space that the element would
otherwise occupy in the layout is used by other elements instead.

- **Type:** `boolean`
- **Code samples:** UI-Window
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiObject.ZIndex

Determines the order in which a [`Class.GuiObject`](GuiObject.md) renders relative to
others.

This property determines the order in which a [`Class.GuiObject`](GuiObject.md) renders
relative to others.

By default, [`GuiObjects`](GuiObject.md) render in ascending priority
order where those with lower [`ZIndex`](GuiObject.md) values are
rendered under those with higher values. You can change the render order
within a [`Class.ScreenGui`](ScreenGui.md), [`Class.SurfaceGui`](SurfaceGui.md), or [`Class.BillboardGui`](BillboardGui.md) by
changing the value of its
[`ZIndexBehavior`](LayerCollector.md).

If you are unsure if you'll need to add an element between two existing
elements in the future, it's a good practice to use multiples of `100`
(`0`, `100`, `200`, etc.). This ensures a large gap of render order values
which you can use for elements layered in-between other elements.

See also [`LayoutOrder`](GuiObject.md) which controls the
**sorting** order of a [`Class.GuiObject`](GuiObject.md) when used with a layout structure
such as [`Class.UIListLayout`](UIListLayout.md) or [`Class.UIGridLayout`](UIGridLayout.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### GuiObject:TweenPosition

Smoothly moves a GUI to a new [`Datatype.UDim2`](../datatypes/UDim2.md).

Smoothly moves a GUI to a new [`Datatype.UDim2`](../datatypes/UDim2.md) position in the specified
time using the specified [`Enum.EasingDirection`](../enums/EasingDirection.md) and [`Enum.EasingStyle`](../enums/EasingStyle.md).
This method raises an error if `easingStyle` is [`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md)
or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md).

This function will return whether the tween will play. It will not play if
another tween is acting on the [`Class.GuiObject`](GuiObject.md) and the override
parameter is `false`.

See also [`Class.GuiObject:TweenSize()`](GuiObject.md) and
[`Class.GuiObject:TweenSizeAndPosition()`](GuiObject.md).

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated in favor of using [`Class.TweenService`](TweenService.md), which
allows for better customization using an object-oriented and event-based
approach.

- The `easingDirection`, `easingStyle`, and `time` parameters are handled
  by a [`Datatype.TweenInfo`](../datatypes/TweenInfo.md)
- The `override` parameter is no longer relevant; tweens always override
  previous tweens on the same property.
- The `callback` parameter is better suited by the [`Class.Tween.Completed`](Tween.md)
  event. The [`Enum.PlaybackState`](../enums/PlaybackState.md) enum passed by that event provides a
  more detailed description of the tween's completion state.
- **Code samples:** GuiObject-TweenPosition1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `endPosition` (`UDim2`) — Where the GUI should move to.
- `easingDirection` (`EasingDirection`, default `Out`) — The direction in which to ease the GUI to the _endPosition_.
- `easingStyle` (`EasingStyle`, default `Quad`) — The style in which to ease the GUI to the _endPosition_.
- `time` (`float`, default `1`) — How long, in seconds, the tween should take to complete.
- `override` (`boolean`, default `false`) — Whether the tween will override an in-progress tween.
- `callback` (`Function`, default `nil`) — A callback function to execute when the tween completes.

**Returns**

- `boolean` — Whether the tween will play.

### GuiObject:TweenSize

Smoothly resizes a [`Class.GuiObject`](GuiObject.md) to a new [`Datatype.UDim2`](../datatypes/UDim2.md).

Smoothly resizes a [`Class.GuiObject`](GuiObject.md) to a new [`Datatype.UDim2`](../datatypes/UDim2.md) in the
specified time using the specified [`Enum.EasingDirection`](../enums/EasingDirection.md) and
[`Enum.EasingStyle`](../enums/EasingStyle.md). This method raises an error if `easingStyle` is
[`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md) or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md).

This function will return whether the tween will play. Normally this will
always return `true`, but it will return `false` if another tween is
active and override is set to `false`.

See also [`Class.GuiObject:TweenSize()`](GuiObject.md) and
[`Class.GuiObject:TweenSizeAndPosition()`](GuiObject.md).

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated in favor of using [`Class.TweenService`](TweenService.md), which
allows for better customization using an object-oriented and event-based
approach.

- The `easingDirection`, `easingStyle`, and `time` parameters are handled
  by a [`Datatype.TweenInfo`](../datatypes/TweenInfo.md)
- The `override` parameter is no longer relevant; tweens always override
  previous tweens on the same property.
- The `callback` parameter is better suited by the [`Class.Tween.Completed`](Tween.md)
  event. The [`Enum.PlaybackState`](../enums/PlaybackState.md) enum passed by that event provides a
  more detailed description of the tween's completion state.
- **Code samples:** tween-a-gui-s-size
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `endSize` (`UDim2`) — The size that the GUI should resize.
- `easingDirection` (`EasingDirection`, default `Out`) — The direction in which to ease the GUI to the _endSize_.
- `easingStyle` (`EasingStyle`, default `Quad`) — The style in which to ease the GUI to the _endSize_.
- `time` (`float`, default `1`) — How long, in seconds, the tween should take to complete.
- `override` (`boolean`, default `false`) — Whether the tween will override an in-progress tween.
- `callback` (`Function`, default `nil`) — A callback function to execute when the tween completes.

**Returns**

- `boolean` — Whether the tween will play.

### GuiObject:TweenSizeAndPosition

Smoothly moves a GUI to a new size and position.

Smoothly resizes and moves a GUI to a new [`Datatype.UDim2`](../datatypes/UDim2.md) size and
position in the specified time using the specified [`Enum.EasingDirection`](../enums/EasingDirection.md)
and [`Enum.EasingStyle`](../enums/EasingStyle.md). This method raises an error if `easingStyle` is
[`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md) or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md).

This function will return whether the tween will play. Normally this will
always return `true`, but it will return `false` if another tween is
active and override is set to `false`.

See also [`Class.GuiObject:TweenSize()`](GuiObject.md) and
[`Class.GuiObject:TweenSizeAndPosition()`](GuiObject.md).

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated in favor of using [`Class.TweenService`](TweenService.md), which
allows for better customization using an object-oriented and event-based
approach.

- The `easingDirection`, `easingStyle`, and `time` parameters are handled
  by a [`Datatype.TweenInfo`](../datatypes/TweenInfo.md)
- The `override` parameter is no longer relevant; tweens always override
  previous tweens on the same property.
- The `callback` parameter is better suited by the [`Class.Tween.Completed`](Tween.md)
  event. The [`Enum.PlaybackState`](../enums/PlaybackState.md) enum passed by that event provides a
  more detailed description of the tween's completion state.
- **Code samples:** GuiObject-TweenSizeAndPosition1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `endSize` (`UDim2`) — The size that the GUI should resize.
- `endPosition` (`UDim2`) — Where the GUI should move to.
- `easingDirection` (`EasingDirection`, default `Out`) — The direction in which to ease the GUI to the _endSize_ and _endPosition_.
- `easingStyle` (`EasingStyle`, default `Quad`) — The style in which to ease the GUI to the _endSize_ and _endPosition_.
- `time` (`float`, default `1`) — How long, in seconds, the tween should take to complete.
- `override` (`boolean`, default `false`) — Whether the tween will override an in-progress tween.
- `callback` (`Function`, default `nil`) — A callback function to execute when the tween completes.

**Returns**

- `boolean` — Whether the tween will play.

## Events

### GuiObject.DragBegin

Fired when a player begins dragging the object.

This event fires when a player begins dragging the object.

See also [`Class.GuiObject.DragStopped`](GuiObject.md).

- **Tags:** Deprecated
- **Deprecated:** This property is deprecated. Use [`Class.UIDragDetector`](UIDragDetector.md) instead, as it
supports more input types and can be better customized.
- **Code samples:** GuiObject-DragBegin1
- **security:** None
- **capabilities:** UI

**Parameters**

- `initialPosition` (`UDim2`) — A [`Datatype.UDim2`](../datatypes/UDim2.md) value of the position of the [`Class.GuiObject`](GuiObject.md) before any drag operation began.

### GuiObject.DragStopped

Fired when a player stops dragging the object.

This event fires when a player stops dragging the object.

See also [`Class.GuiObject.DragBegin`](GuiObject.md).

- **Tags:** Deprecated
- **Deprecated:** This property is deprecated. Use [`Class.UIDragDetector`](UIDragDetector.md) instead, as it
supports more input types and can be better customized.
- **Code samples:** GuiObject-DragStopped1
- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen location in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The mouse's **Y** screen location in pixels, relative to the top left corner of the screen.

### GuiObject.InputBegan

Fired when a user begins interacting via a Human-Computer Interface device
(Mouse button down, touch begin, keyboard button down, etc).

This event fires when a user begins interacting with the [`Class.GuiObject`](GuiObject.md)
via a Human-Computer Interface device (Mouse button down, touch begin,
keyboard button down, etc).

The [`Class.UserInputService`](UserInputService.md) has a similarly named event that is not
restricted to a specific UI element: [`Class.UserInputService.InputBegan`](UserInputService.md).

This event will always fire regardless of game state.

See also [`Class.GuiObject.InputEnded`](GuiObject.md) and [`Class.GuiObject.InputChanged`](GuiObject.md).

- **Code samples:** tracking-the-beginning-of-input-on-a-guiobject
- **security:** None
- **capabilities:** UI

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md), which contains useful data for querying user input such as the [`type of input`](../enums/UserInputType.md), [`state of input`](../enums/UserInputState.md), and [`screen coordinates of the input`](InputObject.md).

### GuiObject.InputChanged

Fired when a user changes how they're interacting via a Human-Computer
Interface device (Mouse button down, touch begin, keyboard button down,
etc).

This event fires when a user changes how they're interacting via a
Human-Computer Interface device (Mouse button down, touch begin, keyboard
button down, etc).

The [`Class.UserInputService`](UserInputService.md) has a similarly named event that is not
restricted to a specific UI element:
[`Class.UserInputService.InputChanged`](UserInputService.md).

This event will always fire regardless of game state.

See also [`Class.GuiObject.InputBegan`](GuiObject.md) and [`Class.GuiObject.InputEnded`](GuiObject.md).

- **Code samples:** guiobject-inputchanged-demo
- **security:** None
- **capabilities:** UI

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md), which contains useful data for querying user input such as the [`type of input`](../enums/UserInputType.md), [`state of input`](../enums/UserInputState.md), and [`screen coordinates of the input`](InputObject.md).

### GuiObject.InputEnded

Fired when a user stops interacting via a Human-Computer Interface device
(Mouse button down, touch begin, keyboard button down, etc).

The InputEnded event fires when a user stops interacting via a
Human-Computer Interface device (Mouse button down, touch begin, keyboard
button down, etc).

The [`Class.UserInputService`](UserInputService.md) has a similarly named event that is not
restricted to a specific UI element: [`Class.UserInputService.InputEnded`](UserInputService.md).

This event will always fire regardless of game state.

See also [`Class.GuiObject.InputBegan`](GuiObject.md) and [`Class.GuiObject.InputChanged`](GuiObject.md).

- **Code samples:** tracking-the-end-of-input-on-a-guiobject
- **security:** None
- **capabilities:** UI

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md), which contains useful data for querying user input such as the [`Enum.UserInputType`](../enums/UserInputType.md), [`Enum.UserInputState`](../enums/UserInputState.md), and [`Class.InputObject.Position`](InputObject.md).

### GuiObject.MouseEnter

Fires when a user moves their mouse into a GUI element.

The MouseEnter event fires when a user moves their mouse into a
[`Class.GuiObject`](GuiObject.md) element.

Please do not rely on the `x` and `y` arguments passed by this event as a
fool-proof way to determine where the user's mouse is when it enters a
GUI. These coordinates may vary even when the mouse enters the GUI via the
same edge - particularly when the mouse enters the element quickly. This
is due to the fact the coordinates indicate the position of the mouse when
the event fires rather than the exact moment the mouse enters the GUI.

This event fires even when the GUI element renders beneath another
element.

If you would like to track when a user's mouse leaves a GUI element, you
can use the [`Class.GuiObject.MouseLeave`](GuiObject.md) event.

###### See Also

- [`Class.GuiObject.MouseLeave`](GuiObject.md)
- [`Class.GuiObject.MouseMoved`](GuiObject.md)
- [`Class.GuiObject.MouseWheelForward`](GuiObject.md)
- [`Class.GuiObject.MouseWheelBackward`](GuiObject.md)

- **Code samples:** GuiObject-MouseEnter1
- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen coordinate in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The mouse's **Y** screen coordinate in pixels, relative to the top left corner of the screen.

### GuiObject.MouseLeave

Fires when a user moves their mouse out of a GUI element.

The MouseLeave event fires when a user moves their mouse out of a
[`Class.GuiObject`](GuiObject.md) element.

Please do not rely on the `x` and `y` arguments passed by this event as a
fool-proof way to determine where the user's mouse is when it leaves a
GUI. These coordinates may vary even when the mouse leaves the GUI via the
same edge - particularly when the mouse leaves the element quickly. This
is due to the fact the coordinates indicate the position of the mouse when
the event fires rather than the exact moment the mouse leaves the GUI.

This event fires even when the GUI element renders beneath another
element.

###### See Also

- [`Class.GuiObject.MouseEnter`](GuiObject.md)
- [`Class.GuiObject.MouseMoved`](GuiObject.md)
- [`Class.GuiObject.MouseWheelForward`](GuiObject.md)
- [`Class.GuiObject.MouseWheelBackward`](GuiObject.md)

- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen coordinate in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The mouse's **Y** screen coordinate in pixels, relative to the top left corner of the screen.

### GuiObject.MouseMoved

Fires whenever a user moves their mouse while it is inside a GUI element.

Fires whenever a user moves their mouse while it is inside a
[`Class.GuiObject`](GuiObject.md) element. It is similar to [`Class.Mouse.Move`](Mouse.md), which
fires regardless whether the user's mouse is over a GUI element.

Note, this event fires when the mouse's position is updated, therefore it
will fire repeatedly while being moved.

The `x` and `y` arguments indicate the updated screen coordinates of the
user's mouse in pixels. These can be useful to determine the mouse's
location on the GUI, screen, and delta since the mouse's previous position
if it is being tracked in a global variable.

The code below demonstrates how to determine the [`Datatype.Vector2`](../datatypes/Vector2.md) offset
of the user's mouse relative to a GUI element.
[`AbsolutePosition`](GuiObject.md) is measured inside the
screen's GUI inset, while the `x` and `y` arguments of this event are
screen coordinates that include it, so the sample calls
[`GetGuiInset()`](GuiService.md) to reconcile the two spaces
instead of assuming a fixed inset size.

```lua
local Players = game:GetService("Players")
local GuiService = game:GetService("GuiService")

local CustomScrollingFrame = script.Parent
local SubFrame = CustomScrollingFrame:FindFirstChild("SubFrame")

local mouse = Players.LocalPlayer:GetMouse()

local function getPosition(X, Y)
	local topLeftInset = GuiService:GetGuiInset()

	local gui_X = CustomScrollingFrame.AbsolutePosition.X
	local gui_Y = CustomScrollingFrame.AbsolutePosition.Y

	local pos = Vector2.new(math.abs(X - gui_X), math.abs(Y - gui_Y - topLeftInset.Y))
	print(pos)
end

CustomScrollingFrame.MouseMoved:Connect(getPosition)
```

Note that this event may not fire exactly when the user's mouse enters or
exits a GUI element. Therefore, the `x` and `y` arguments may not match up
perfectly to the coordinates of the GUI's edges.

###### See Also

- [`Class.GuiObject.MouseEnter`](GuiObject.md)
- [`Class.GuiObject.MouseLeave`](GuiObject.md)
- [`Class.GuiObject.MouseWheelForward`](GuiObject.md)
- [`Class.GuiObject.MouseWheelBackward`](GuiObject.md)

- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen coordinate in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The mouse's **Y** screen coordinate in pixels, relative to the top left corner of the screen.

### GuiObject.MouseWheelBackward

Fires when a user scrolls their mouse wheel back when the mouse is over a
GUI element.

The WheelBackward event fires when a user scrolls their mouse wheel back
when the mouse is over a [`Class.GuiObject`](GuiObject.md) element. It is similar to
[`Class.Mouse.WheelBackward`](Mouse.md), which fires regardless whether the user's
mouse is over a GUI element.

This event fires merely as an indicator of the wheel's backward movement.
This means that the `x` and `y` mouse coordinate arguments don't change as
a result of this event. These coordinates only change when the mouse
moves, which can be tracked by the [`Class.GuiObject.MouseMoved`](GuiObject.md) event.

###### See Also

- [`Class.GuiObject.MouseEnter`](GuiObject.md)
- [`Class.GuiObject.MouseLeave`](GuiObject.md)
- [`Class.GuiObject.MouseMoved`](GuiObject.md)
- [`Class.GuiObject.MouseWheelForward`](GuiObject.md)

- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen coordinate in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The mouse's **Y** screen coordinate in pixels, relative to the top left corner of the screen.

### GuiObject.MouseWheelForward

Fires when a user scrolls their mouse wheel forward when the mouse is over
a GUI element.

The WheelForward event fires when a user scrolls their mouse wheel forward
when the mouse is over a [`Class.GuiObject`](GuiObject.md) element. It is similar to
[`Class.Mouse.WheelForward`](Mouse.md), which fires regardless whether the user's
mouse is over a GUI element.

This event fires merely as an indicator of the wheel's forward movement.
This means that the **X** and **Y** mouse coordinate arguments do not
change as a result of this event. These coordinates only change when the
mouse moves, which can be tracked by the [`Class.GuiObject.MouseMoved`](GuiObject.md)
event.

###### See Also

- [`Class.GuiObject.MouseEnter`](GuiObject.md)
- [`Class.GuiObject.MouseLeave`](GuiObject.md)
- [`Class.GuiObject.MouseMoved`](GuiObject.md)
- [`Class.GuiObject.MouseWheelBackward`](GuiObject.md)

- **security:** None
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The mouse's **X** screen coordinate in pixels, relative to the top left corner of the screen.
- `y` (`int`) — The **Y** coordinate of the user's mouse.

### GuiObject.SelectionGained

Fired when the GuiObject is being focused on with the Gamepad selector.

This event fires when the Gamepad selector starts focusing on the
[`Class.GuiObject`](GuiObject.md).

If you want to check from the Gamepad select stops focusing on the GUI
element, you can use the [`Class.GuiObject.SelectionLost`](GuiObject.md) event.

When a GUI gains selection focus, the value of the
[`SelectedObject`](GuiService.md) property also changes to
the that gains selection. To determine which GUI gained selection, check
the value of this property.

- **Code samples:** GuiObject-SelectionGained1
- **security:** None
- **capabilities:** UI

**Parameters**

- `inputDirection` (`GuiNavigationDirection`) — The navigation direction that moved selection to this object, or [`Enum.GuiNavigationDirection.None`](../enums/GuiNavigationDirection.md) if selection did not change through navigation input.

### GuiObject.SelectionLost

Fired when the Gamepad selector stops focusing on the GuiObject.

This event fires when the Gamepad selector stops focusing on the
[`Class.GuiObject`](GuiObject.md).

If you want to check from the Gamepad select starts focusing on the GUI
element, you can use the [`Class.GuiObject.SelectionGained`](GuiObject.md) event.

When a GUI loses selection focus, the value of the
[`SelectionObject`](GuiService.md) property changes either
to `nil` or to the GUI element that gains selection focus. To determine
which GUI gained selection, or if no GUI is selected, check the value of
this property.

- **Code samples:** GuiObject-SelectionLost1
- **security:** None
- **capabilities:** UI

**Parameters**

- `inputDirection` (`GuiNavigationDirection`) — The navigation direction that moved selection away from this object, or [`Enum.GuiNavigationDirection.None`](../enums/GuiNavigationDirection.md) if selection did not change through navigation input.

### GuiObject.TouchLongPress

Fires when the player starts, continues and stops long-pressing the UI
element.

This event fires after a brief moment when the player holds their finger
on the UI element using a touch-enabled device. It fires with a table of
[`Datatype.Vector2`](../datatypes/Vector2.md) that describe the relative screen positions of the
fingers involved in the gesture. In addition, it fires multiple times:
[`Enum.UserInputState.Begin`](../enums/UserInputState.md) after a brief delay,
[`Enum.UserInputState.Change`](../enums/UserInputState.md) if the player moves their finger during the
gesture, and finally [`Enum.UserInputState.End`](../enums/UserInputState.md). The delay is platform
dependent; in Studio it is a little longer than one second.

- **Code samples:** Move-UI-Element-with-TouchLongPress
- **security:** None
- **capabilities:** UI

**Parameters**

- `touchPositions` (`Array`) — An array of [`Datatype.Vector2`](../datatypes/Vector2.md) that describe the **relative** positions of the fingers involved in the gesture.
- `state` (`UserInputState`) — A [`Enum.UserInputState`](../enums/UserInputState.md) that describes the state of the gesture: - Begin fires once at the beginning of the gesture (after the brief   delay) - Change fires if the player moves their finger while pressing down - End fires once at the end of the gesture when they release their   finger.

### GuiObject.TouchPan

Fires when the player moves their finger on the UI element.

This event fires when the player moves their finger on the UI element
using a touch-enabled device. It fires shortly before
[`Class.GuiObject.TouchSwipe`](GuiObject.md) would, and does not fire with
[`Class.GuiObject.TouchTap`](GuiObject.md). This event is useful for allowing the player
to manipulate the position of UI elements on the screen.

This event fires with a table of [`Datatype.Vector2`](../datatypes/Vector2.md) that describe the
relative screen positions of the fingers involved in the gesture. In
addition, it fires multiple times: [`Enum.UserInputState.Begin`](../enums/UserInputState.md) after a
brief delay, [`Enum.UserInputState.Change`](../enums/UserInputState.md) when the player moves their
finger during the gesture, and finally with [`Enum.UserInputState.End`](../enums/UserInputState.md).

- **Code samples:** Panning-UI-Element
- **security:** None
- **capabilities:** UI

**Parameters**

- `touchPositions` (`Array`) — A Luau array of [`Datatype.Vector2`](../datatypes/Vector2.md) objects, each indicating the position of all the fingers involved in the gesture.
- `totalTranslation` (`Vector2`) — Indicates how far the pan gesture has gone from its starting point.
- `velocity` (`Vector2`) — Indicates how quickly the gesture is being performed in each dimension.
- `state` (`UserInputState`) — Indicates the [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.

### GuiObject.TouchPinch

Fires when the player performs a pinch or pull gesture using two fingers
on the UI element.

This event fires when the player uses two fingers to make a pinch or pull
gesture on the UI element using a touch-enabled device. A **pinch**
happens when two or more fingers move closer together, and a **pull**
happens when they move apart. This event fires in conjunction with
[`Class.GuiObject.TouchPan`](GuiObject.md). This event is useful for allowing the player
to manipulate the scale (size) of UI elements on the screen, and is most
often used for zooming features.

This event fires with a table of [`Datatype.Vector2`](../datatypes/Vector2.md) that describe the
relative screen positions of the fingers involved in the gesture. In
addition, it fires multiple times: [`Enum.UserInputState.Begin`](../enums/UserInputState.md) after a
brief delay, [`Enum.UserInputState.Change`](../enums/UserInputState.md) when the player moves a finger
during the gesture, and finally with [`Enum.UserInputState.End`](../enums/UserInputState.md). It should
be noted that the scale should be used **multiplicatively**.

- **Code samples:** Pinch-Pull-Scaling
- **security:** None
- **capabilities:** UI

**Parameters**

- `touchPositions` (`Array`) — A Luau array of [`Datatype.Vector2`](../datatypes/Vector2.md) objects, each indicating the position of all the fingers involved in the pinch gesture.
- `scale` (`float`) — A float that indicates the difference from the beginning of the pinch gesture.
- `velocity` (`float`) — A float indicating how quickly the pinch gesture is happening.
- `state` (`UserInputState`) — Indicates the [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.

### GuiObject.TouchRotate

Fires when the player performs a rotation gesture using two fingers on the
UI element.

This event fires when the player uses two fingers to make a pinch or pull
gesture on the UI element using a touch-enabled device. Rotation occurs
when the angle of the line between two fingers changes. This event fires
in conjunction with [`Class.GuiObject.TouchPan`](GuiObject.md). This event is useful for
allowing the player to manipulate the rotation of UI elements on the
screen.

This event fires with a table of [`Datatype.Vector2`](../datatypes/Vector2.md) that describe the
relative screen positions of the fingers involved in the gesture. In
addition, it fires multiple times: [`Enum.UserInputState.Begin`](../enums/UserInputState.md) after a
brief delay, [`Enum.UserInputState.Change`](../enums/UserInputState.md) when the player moves a finger
during the gesture, and finally with [`Enum.UserInputState.End`](../enums/UserInputState.md).

- **Code samples:** Touch-Rotation
- **security:** None
- **capabilities:** UI

**Parameters**

- `touchPositions` (`Array`) — A Luau array of [`Datatype.Vector2`](../datatypes/Vector2.md) objects, each indicating the position of all the fingers involved in the gesture.
- `rotation` (`float`) — A float indicating how much the rotation has gone from the start of the gesture.
- `velocity` (`float`) — A float that indicates how quickly the gesture is being performed.
- `state` (`UserInputState`) — Indicates the [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.

### GuiObject.TouchSwipe

Fires when the player performs a swipe gesture on the UI element.

This event fires when the player performs a swipe gesture on the UI
element using a touch-enabled device. It fires with the direction of the
gesture (Up, Down, Left or Right) and the number of touch points involved
in the gesture. Swipe gestures are often used to change tabs in mobile
UIs.

- **Code samples:** Bouncing-Color-Picker
- **security:** None
- **capabilities:** UI

**Parameters**

- `swipeDirection` (`SwipeDirection`) — A [`Enum.SwipeDirection`](../enums/SwipeDirection.md) indicating the direction of the swipe gesture (Up, Down, Left or Right).
- `numberOfTouches` (`int`) — The number of touch points involved in the gesture (usually 1).

### GuiObject.TouchTap

Fires when the player performs a tap gesture on the UI element.

This event fires when the player performs a tap gesture on the UI element
using a touch-enabled device. A tap is a quick single touch without any
movement involved (a longer press would fire
[`Class.GuiObject.TouchLongPress`](GuiObject.md), and moving during the touch would fire
[`Class.GuiObject.TouchPan`](GuiObject.md) and/or [`Class.GuiObject.TouchSwipe`](GuiObject.md)). It fires
with a table of [`Datatype.Vector2`](../datatypes/Vector2.md) objects that describe the relative
positions of the fingers involved in the gesture.

- **Code samples:** Tap-Transparency-Toggle
- **security:** None
- **capabilities:** UI

**Parameters**

- `touchPositions` (`Array`) — An array of [`Datatype.Vector2`](../datatypes/Vector2.md) that describe the **relative** positions of the fingers involved in the gesture.
