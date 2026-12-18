---
title: "Customizing the mouse cursor"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/inputs/custom_mouse_cursor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/inputs/custom_mouse_cursor.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/inputs/custom_mouse_cursor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0410ba8e8a3969c61426f8ce19cb468d2311f90cd9bf620ebf850e19559024a1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Customizing the mouse cursor

You might want to change the appearance of the mouse cursor in your game in
order to suit the overall design. There are two ways to customize the mouse
cursor:

1. Using project settings. This is simpler, but more limited.
2. Using a script. This is more customizable, but involves scripting.

> **Note**
> You could display a "software" mouse cursor by hiding the mouse cursor and
> moving a Sprite2D to the cursor position in a `_process()` method, but
> this will add at least one frame of latency compared to a "hardware" mouse
> cursor. Therefore, it's recommended to use the approach described here
> whenever possible.
>
> If you have to use the "software" approach, consider adding an extrapolation step
> to better display the actual mouse input.

## Using project settings

Open the **Project Settings** and go to **Display > Mouse Cursor**. You will see the settings
[Custom Image](../../classes/class_projectsettings.md),
[Custom Image Hotspot](../../classes/class_projectsettings.md),
and [Tooltip Position Offset](../../classes/class_projectsettings.md).

*[image not included]*

**Custom Image** is the desired image that you would like to set as the mouse cursor.
**Custom Hotspot** is the point in the image that you would like to use as the cursor's detection point.

> **Warning**
> The custom image **must** be 256×256 pixels at most. To avoid rendering
> issues, sizes of 128×128 or smaller are recommended.
>
> On the web platform, the maximum allowed cursor image size is 128×128.

## Using a script

Create a Node and attach the following script.

```gdscript
extends Node

# Load the custom images for the mouse cursor.
var arrow = load("res://arrow.png")
var beam = load("res://beam.png")

func _ready():
    # Changes only the arrow shape of the cursor.
    # This is similar to changing it in the project settings.
    Input.set_custom_mouse_cursor(arrow)

    # Changes a specific shape of the cursor (here, the I-beam shape).
    Input.set_custom_mouse_cursor(beam, Input.CURSOR_IBEAM)
```

```csharp
using Godot;

public partial class MyNode : Node
{
    public override void _Ready()
    {
        // Load the custom images for the mouse cursor.
        var arrow = ResourceLoader.Load("res://arrow.png");
        var beam = ResourceLoader.Load("res://beam.png");

        // Changes only the arrow shape of the cursor.
        // This is similar to changing it in the project settings.
        Input.SetCustomMouseCursor(arrow);

        // Changes a specific shape of the cursor (here, the I-beam shape).
        Input.SetCustomMouseCursor(beam, Input.CursorShape.Ibeam);
    }
}
```

> **See also**
> Check [Input.set_custom_mouse_cursor()](../../classes/class_input.md)'s
> documentation for more information on usage and platform-specific caveats.

## Cursor list

There are multiple mouse cursors you can define, documented in the
[Input.CursorShape](../../classes/class_input.md) enum. Which ones you want to use
depends on your use case.
