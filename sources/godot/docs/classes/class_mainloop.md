---
title: "MainLoop"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_mainloop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_mainloop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_mainloop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6909d70e607b87383bebccc4ce55c0ca1850d123d03c4d77fe8ca560c1978756
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MainLoop

**Inherits:** [Object](class_object.md)

**Inherited By:** [SceneTree](class_scenetree.md)

Abstract base class for the game's main loop.

## Description

**MainLoop** is the abstract base class for a Godot project's game loop. It is inherited by [SceneTree](class_scenetree.md), which is the default game loop implementation used in Godot projects, though it is also possible to write and use one's own **MainLoop** subclass instead of the scene tree.

Upon the application start, a **MainLoop** implementation must be provided to the OS; otherwise, the application will exit. This happens automatically (and a [SceneTree](class_scenetree.md) is created) unless a **MainLoop** [Script](class_script.md) is provided from the command line (with e.g. `godot -s my_loop.gd`) or the [ProjectSettings.application/run/main_loop_type](class_projectsettings.md) project setting is overwritten.

Here is an example script implementing a simple **MainLoop**:

```gdscript
class_name CustomMainLoop
extends MainLoop

var time_elapsed = 0

func _initialize():
    print("Initialized:")
    print("  Starting time: %s" % str(time_elapsed))

func _process(delta):
    time_elapsed += delta
    # Return true to end the main loop.
    return Input.get_mouse_button_mask() != 0 || Input.is_key_pressed(KEY_ESCAPE)

func _finalize():
    print("Finalized:")
    print("  End time: %s" % str(time_elapsed))
```

```csharp
using Godot;

[GlobalClass]
public partial class CustomMainLoop : MainLoop
{
    private double _timeElapsed = 0;

    public override void _Initialize()
    {
        GD.Print("Initialized:");
        GD.Print($"  Starting Time: {_timeElapsed}");
    }

    public override bool _Process(double delta)
    {
        _timeElapsed += delta;
        // Return true to end the main loop.
        return Input.GetMouseButtonMask() != 0 || Input.IsKeyPressed(Key.Escape);
    }

    private void _Finalize()
    {
        GD.Print("Finalized:");
        GD.Print($"  End Time: {_timeElapsed}");
    }
}
```

## Methods

| \|void\| | [_finalize](class_mainloop.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_initialize](class_mainloop.md)() \|virtual\| |
| [bool](class_bool.md) | [_physics_process](class_mainloop.md)(delta\: [float](class_float.md)) \|virtual\| |
| [bool](class_bool.md) | [_process](class_mainloop.md)(delta\: [float](class_float.md)) \|virtual\| |

----

## Signals

**on_request_permissions_result**(permission\: [String](class_string.md), granted\: [bool](class_bool.md)) [🔗](class_mainloop.md)

Emitted when a user responds to a permission request.

----

## Constants

**NOTIFICATION_OS_MEMORY_WARNING** = `2009` [🔗](class_mainloop.md)

Notification received from the OS when the application is exceeding its allocated memory.

Specific to the iOS platform.

**NOTIFICATION_TRANSLATION_CHANGED** = `2010` [🔗](class_mainloop.md)

Notification received when translations may have changed. Can be triggered by the user changing the locale. Can be used to respond to language changes, for example to change the UI strings on the fly. Useful when working with the built-in translation support, like [Object.tr()](class_object.md).

**NOTIFICATION_WM_ABOUT** = `2011` [🔗](class_mainloop.md)

Notification received from the OS when a request for "About" information is sent.

Specific to the macOS platform.

**NOTIFICATION_CRASH** = `2012` [🔗](class_mainloop.md)

Notification received from Godot's crash handler when the engine is about to crash.

Implemented on desktop platforms if the crash handler is enabled.

**NOTIFICATION_OS_IME_UPDATE** = `2013` [🔗](class_mainloop.md)

Notification received from the OS when an update of the Input Method Engine occurs (e.g. change of IME cursor position or composition string).

Implemented on desktop and web platforms.

**NOTIFICATION_APPLICATION_RESUMED** = `2014` [🔗](class_mainloop.md)

Notification received from the OS when the application is resumed.

Specific to the Android and iOS platforms.

**NOTIFICATION_APPLICATION_PAUSED** = `2015` [🔗](class_mainloop.md)

Notification received from the OS when the application is paused.

Specific to the Android and iOS platforms.

**Note:** On iOS, you only have approximately 5 seconds to finish a task started by this signal. If you go over this allotment, iOS will kill the app instead of pausing it.

**NOTIFICATION_APPLICATION_FOCUS_IN** = `2016` [🔗](class_mainloop.md)

Notification received from the OS when the application is focused, i.e. when changing the focus from the OS desktop or a thirdparty application to any open window of the Godot instance.

Implemented on desktop and mobile platforms.

**NOTIFICATION_APPLICATION_FOCUS_OUT** = `2017` [🔗](class_mainloop.md)

Notification received from the OS when the application is defocused, i.e. when changing the focus from any open window of the Godot instance to the OS desktop or a thirdparty application.

Implemented on desktop and mobile platforms.

**NOTIFICATION_TEXT_SERVER_CHANGED** = `2018` [🔗](class_mainloop.md)

Notification received when text server is changed.

**NOTIFICATION_APPLICATION_PIP_MODE_ENTERED** = `2019` [🔗](class_mainloop.md)

Notification received when the application enters picture-in-picture mode.

**NOTIFICATION_APPLICATION_PIP_MODE_EXITED** = `2020` [🔗](class_mainloop.md)

Notification received when the application exits picture-in-picture mode.

----

## Method Descriptions

|void| **_finalize**() |virtual| [🔗](class_mainloop.md)

Called before the program exits.

----

|void| **_initialize**() |virtual| [🔗](class_mainloop.md)

Called once during initialization.

----

[bool](class_bool.md) **_physics_process**(delta\: [float](class_float.md)) |virtual| [🔗](class_mainloop.md)

Called each physics tick. `delta` is the logical time between physics ticks in seconds and is equal to [Engine.time_scale](class_engine.md) / [Engine.physics_ticks_per_second](class_engine.md). Equivalent to [Node._physics_process()](class_node.md).

If implemented, the method must return a boolean value. `true` ends the main loop, while `false` lets it proceed to the next step.

**Note:** [_physics_process()](class_mainloop.md) may be called up to [Engine.max_physics_steps_per_frame](class_engine.md) times per (idle) frame. This step limit may be reached when the engine is suffering performance issues.

**Note:** Accumulated `delta` may diverge from real world seconds.

----

[bool](class_bool.md) **_process**(delta\: [float](class_float.md)) |virtual| [🔗](class_mainloop.md)

Called on each idle frame, prior to rendering, and after physics ticks have been processed. `delta` is the time between frames in seconds. Equivalent to [Node._process()](class_node.md).

If implemented, the method must return a boolean value. `true` ends the main loop, while `false` lets it proceed to the next frame.

**Note:** When the engine is struggling and the frame rate is lowered, `delta` will increase. When `delta` is increased, it's capped at a maximum of [Engine.time_scale](class_engine.md) * [Engine.max_physics_steps_per_frame](class_engine.md) / [Engine.physics_ticks_per_second](class_engine.md). As a result, accumulated `delta` may not represent real world time.

**Note:** When `--fixed-fps` is enabled or the engine is running in Movie Maker mode (see [MovieWriter](class_moviewriter.md)), process `delta` will always be the same for every frame, regardless of how much time the frame took to render.

**Note:** Frame delta may be post-processed by [OS.delta_smoothing](class_os.md) if this is enabled for the project.
