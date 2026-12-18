---
title: "Mouse and input coordinates"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/inputs/mouse_and_input_coordinates.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/inputs/mouse_and_input_coordinates.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/inputs/mouse_and_input_coordinates.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a770df73a4af886ed95bcd0e6cde8f0a143e7f8928db96999e2db061c937f5e9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Mouse and input coordinates

## About

The reason for this small tutorial is to clear up many common mistakes
about input coordinates, obtaining mouse position and screen resolution,
etc.

## Hardware display coordinates

Using hardware coordinates makes sense in the case of writing complex
UIs meant to run on PC, such as editors, MMOs, tools, etc. However, it does
not make as much sense outside of that scope.

## Viewport display coordinates

Godot uses viewports to display content, and viewports can be scaled by
several options (see [Multiple resolutions](../rendering/multiple_resolutions.md) tutorial). Use, then, the
functions in nodes to obtain the mouse coordinates and viewport size,
for example:

```gdscript
func _input(event):
    # Mouse in viewport coordinates.
    if event is InputEventMouseButton:
        print("Mouse Click/Unclick at: ", event.position)
    elif event is InputEventMouseMotion:
        print("Mouse Motion at: ", event.position)

    # Print the size of the viewport.
    print("Viewport Resolution is: ", get_viewport().get_visible_rect().size)
```

```csharp
public override void _Input(InputEvent @event)
{
    // Mouse in viewport coordinates.
    if (@event is InputEventMouseButton eventMouseButton)
    {
        GD.Print("Mouse Click/Unclick at: ", eventMouseButton.Position);
    }
    else if (@event is InputEventMouseMotion eventMouseMotion)
    {
        GD.Print("Mouse Motion at: ", eventMouseMotion.Position);
    }

    // Print the size of the viewport.
    GD.Print("Viewport Resolution is: ", GetViewport().GetVisibleRect().Size);
}
```

Alternatively, it's possible to ask the viewport for the mouse position:

```gdscript
get_viewport().get_mouse_position()
```

```csharp
GetViewport().GetMousePosition();
```

> **Note**
> When the mouse mode is set to `Input.MOUSE_MODE_CAPTURED`, the `event.position`
> value from `InputEventMouseMotion` is the center of the screen.
> Use `event.relative` instead of `event.position` and `event.velocity`
> to process mouse movement and position changes.
>
> When implementing features such as mouselook, it's recommended to use
> `event.screen_relative` and `event.screen_velocity` instead of `event.relative`
> and `event.velocity` so that mouse movement behaves the same across
> [multiple resolutions](../rendering/multiple_resolutions.md).
