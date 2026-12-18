---
title: "UIPageLayout"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIPageLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIPageLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIPageLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 96187e4f994c9fa02c0d774e535e51cec46167d4a5968aa81ab9738c4d6b77ed
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIPageLayout

Positions sibling UI elements as full-size pages in a single row or column
that users can scroll or animate through one page at a time.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIGridStyleLayout

## Description

Creates a paged viewing window, like the home screen of a mobile device. You
can use a UIPageLayout by parenting it to a GuiObject. The UIPageLayout will
then apply itself to all of its GuiObject siblings.

## Properties

### UIPageLayout.Animated

Whether or not to animate transitions between pages.

When set to true, page transitions use the configured
[`Class.UIPageLayout.EasingStyle`](UIPageLayout.md), [`Class.UIPageLayout.EasingDirection`](UIPageLayout.md),
and [`Class.UIPageLayout.TweenTime`](UIPageLayout.md) to animate the movement between pages.
When set to false, page transitions are instantaneous. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.Circular

Whether or not the page layout wraps around at the ends.

When set to true, navigating past the last page wraps around to the first
page, and navigating before the first page wraps to the last. Animated
transitions take the shortest rotational path around the wrap boundary.
When set to false, navigation stops at the first and last pages. Defaults
to `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.CurrentPage

The page that is either currently being displayed or is the target of the
current animation.

A read-only reference to the [`Class.GuiObject`](GuiObject.md) sibling that is currently
displayed or is the target of an in-progress animation. The layout updates
this property when pages change via [`Class.UIPageLayout:Next()`](UIPageLayout.md),
[`Class.UIPageLayout:Previous()`](UIPageLayout.md), [`Class.UIPageLayout:JumpTo()`](UIPageLayout.md),
[`Class.UIPageLayout:JumpToIndex()`](UIPageLayout.md), or through user input (touch swipe,
scroll wheel, or gamepad). If no page has been explicitly navigated to, it
defaults to the first visible [`Class.GuiObject`](GuiObject.md) sibling in layout order.

- **Type:** `GuiObject`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.EasingDirection

The easing direction to use when performing an animation.

Determines the direction component of the easing function applied during
animated page transitions. Combined with [`Class.UIPageLayout.EasingStyle`](UIPageLayout.md)
to form the full tween curve. Only takes effect when
[`Class.UIPageLayout.Animated`](UIPageLayout.md) is true. Defaults to
[`Enum.EasingDirection.Out`](../enums/EasingDirection.md).

- **Type:** `EasingDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.EasingStyle

The easing style to use when performing an animation.

Determines the easing curve applied during animated page transitions.
Combined with [`Class.UIPageLayout.EasingDirection`](UIPageLayout.md) to form the full tween
curve. Only takes effect when [`Class.UIPageLayout.Animated`](UIPageLayout.md) is true.
Defaults to [`Enum.EasingStyle.Back`](../enums/EasingStyle.md). Assigning [`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md)
or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md) emits a warning and leaves this property
unchanged.

- **Type:** `EasingStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.GamepadInputEnabled

Controls the overrides of `NextSelection{Up, Down, Left, Right}`. Defaults
to true.

When set to true, the layout overrides sibling
[`Class.GuiObject.NextSelectionLeft`](GuiObject.md) and
[`Class.GuiObject.NextSelectionRight`](GuiObject.md) (for horizontal fill direction) or
[`Class.GuiObject.NextSelectionUp`](GuiObject.md) and [`Class.GuiObject.NextSelectionDown`](GuiObject.md)
(for vertical fill direction) so that gamepad directional navigation moves
between pages. Additionally, the L1 and R1 bumper buttons advance to the
previous and next page respectively. When false, gamepad input does not
interact with the layout. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.Padding

Determines the amount that pages are separated from each other by.

Determines the amount that pages are separated from each other by. Can be
set either using scale (Percentage of parent's size in the current
direction) or offset (a static spacing value, similar to pixel size).

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.ScrollWheelInputEnabled

Controls the use of scroll wheel, in case that it is intended for
something else. Defaults to true.

When set to true, mouse scroll wheel input navigates between pages.
Scrolling up moves to the previous page and scrolling down moves to the
next page. Set this to false when the scroll wheel is intended for other
interactions in the UI. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.TouchInputEnabled

Controls touch scrolling, in case this is a non-interactive layout.
Defaults to true.

When set to true, touch-based swipe gestures navigate between pages. Set
this to false for layouts where touch input should not trigger page
transitions, such as non-interactive displays. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPageLayout.TweenTime

The length of the animation.

The duration, in seconds, of the animated transition when navigating
between pages. The value is clamped to a minimum of 0.01. Only takes
effect when [`Class.UIPageLayout.Animated`](UIPageLayout.md) is true. Defaults to `1`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### UIPageLayout:JumpTo

If the `page` is in the UIPageLayout, then it sets
[`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to it and animates to it. If the circular
layout is enabled, it will take the shortest path to this page.

Navigates to a specific page within the layout. The `page` argument must
be a [`Class.GuiObject`](GuiObject.md) that is a visible sibling managed by this layout;
passing `nil` or an instance that is not part of the layout throws an
error. Sets [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to the target and animates
the transition (or jumps instantly if [`Class.UIPageLayout.Animated`](UIPageLayout.md) is
false). When [`Class.UIPageLayout.Circular`](UIPageLayout.md) is true, the animation takes
the shortest rotational path to the target page.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `page` (`Instance`) — The [`Class.GuiObject`](GuiObject.md) sibling to navigate to.

**Returns**

- `()`

### UIPageLayout:JumpToIndex

If the index is `>= 0` and less than the size of the layout, this method
acts like [`Class.UIPageLayout:JumpTo()`](UIPageLayout.md). Out-of-bounds indices are wrapped
modulo the page count to determine the target page.

Navigates to the page at the given zero-based `index` in layout order. If
the index is within the valid range (0 to page count minus 1), this method
behaves like [`Class.UIPageLayout:JumpTo()`](UIPageLayout.md). Out-of-bounds indices are
wrapped modulo the page count to determine the final page.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `index` (`int`) — The zero-based position of the target page in layout order.

**Returns**

- `()`

### UIPageLayout:Next

Sets [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to the page after the current page
and animates to it, or does nothing if there isn't a next page.

Advances [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to the next page in layout order
and animates the transition (or jumps instantly if
[`Class.UIPageLayout.Animated`](UIPageLayout.md) is false). If the current page is already
the last page and [`Class.UIPageLayout.Circular`](UIPageLayout.md) is false, this method does
nothing. If [`Class.UIPageLayout.Circular`](UIPageLayout.md) is true, it wraps from the last
page to the first.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`

### UIPageLayout:Previous

Sets [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to the page before the current page
and animates to it, or does nothing if there isn't a previous page.

Moves [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) to the previous page in layout
order and animates the transition (or jumps instantly if
[`Class.UIPageLayout.Animated`](UIPageLayout.md) is false). If the current page is already
the first page and [`Class.UIPageLayout.Circular`](UIPageLayout.md) is false, this method
does nothing. If [`Class.UIPageLayout.Circular`](UIPageLayout.md) is true, it wraps from the
first page to the last.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`

## Events

### UIPageLayout.PageEnter

Fires when a page comes into view, and is going to be rendered.

Fires when a sibling page's bounding rect begins intersecting the parent's
clip region, causing it to become visible and rendered. The `page`
parameter is the [`Class.GuiObject`](GuiObject.md) that entered view. This event fires on
the frame the page's visibility flips from hidden to shown, whether due to
an animated transition, a programmatic jump, or user input scrolling.

- **security:** None
- **capabilities:** UI

**Parameters**

- `page` (`Instance`) — The [`Class.GuiObject`](GuiObject.md) that entered view.

### UIPageLayout.PageLeave

Fires when a page leaves view, and will not be rendered.

Fires when a sibling page's bounding rect stops intersecting the parent's
clip region, causing it to become hidden and no longer rendered. The
`page` parameter is the [`Class.GuiObject`](GuiObject.md) that left view. This event fires
on the frame the page's visibility flips from shown to hidden, whether due
to an animated transition, a programmatic jump, or user input scrolling.

- **security:** None
- **capabilities:** UI

**Parameters**

- `page` (`Instance`) — The [`Class.GuiObject`](GuiObject.md) that left view.

### UIPageLayout.Stopped

Fires when an animation to [`Class.UIPageLayout.CurrentPage`](UIPageLayout.md) is completed
without being canceled, and the view stops scrolling.

Fires when a page-navigation animation reaches its target without being
interrupted by new input, and the view comes to rest. The `currentPage`
parameter is the [`Class.GuiObject`](GuiObject.md) now displayed. This event does not fire
for programmatic transitions made while [`Class.UIPageLayout.Animated`](UIPageLayout.md) is
false, since those snap to the target page instantly.

- **security:** None
- **capabilities:** UI

**Parameters**

- `currentPage` (`Instance`) — The [`Class.GuiObject`](GuiObject.md) now displayed after the transition completed.
