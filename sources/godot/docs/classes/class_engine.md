---
title: "Engine"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_engine.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_engine.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_engine.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d990c372db72d7dc5a33d2ba3abf93a662e4a996e5fc7879966c557d00de7b35
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Engine

**Inherits:** [Object](class_object.md)

Provides access to engine properties.

## Description

The **Engine** singleton allows you to query and modify the project's run-time parameters, such as frames per second, time scale, and others. It also stores information about the current build of Godot, such as the current version.

## Properties

| [int](class_int.md) | [max_fps](class_engine.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [max_physics_steps_per_frame](class_engine.md) | `8` |
| [float](class_float.md) | [physics_jitter_fix](class_engine.md) | `0.5` |
| [int](class_int.md) | [physics_ticks_per_second](class_engine.md) | `60` |
| [bool](class_bool.md) | [print_error_messages](class_engine.md) | `true` |
| [bool](class_bool.md) | [print_to_stdout](class_engine.md) | `true` |
| [float](class_float.md) | [time_scale](class_engine.md) | `1.0` |

## Methods

| [Array](class_array.md)\[[ScriptBacktrace](class_scriptbacktrace.md)\] | [capture_script_backtraces](class_engine.md)(include_variables\: [bool](class_bool.md) = false) \|const\| |
| --- | --- |
| [String](class_string.md) | [get_architecture_name](class_engine.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_author_info](class_engine.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_copyright_info](class_engine.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_donor_info](class_engine.md)() \|const\| |
| [int](class_int.md) | [get_frames_drawn](class_engine.md)() |
| [float](class_float.md) | [get_frames_per_second](class_engine.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_license_info](class_engine.md)() \|const\| |
| [String](class_string.md) | [get_license_text](class_engine.md)() \|const\| |
| [MainLoop](class_mainloop.md) | [get_main_loop](class_engine.md)() \|const\| |
| [int](class_int.md) | [get_physics_frames](class_engine.md)() \|const\| |
| [float](class_float.md) | [get_physics_interpolation_fraction](class_engine.md)() \|const\| |
| [int](class_int.md) | [get_process_frames](class_engine.md)() \|const\| |
| [ScriptLanguage](class_scriptlanguage.md) | [get_script_language](class_engine.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_script_language_count](class_engine.md)() |
| [Object](class_object.md) | [get_singleton](class_engine.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_singleton_list](class_engine.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_version_info](class_engine.md)() \|const\| |
| [String](class_string.md) | [get_write_movie_path](class_engine.md)() \|const\| |
| [bool](class_bool.md) | [has_singleton](class_engine.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_editor_hint](class_engine.md)() \|const\| |
| [bool](class_bool.md) | [is_embedded_in_editor](class_engine.md)() \|const\| |
| [bool](class_bool.md) | [is_in_physics_frame](class_engine.md)() \|const\| |
| [Error](class_@globalscope.md) | [register_script_language](class_engine.md)(language\: [ScriptLanguage](class_scriptlanguage.md)) |
| \|void\| | [register_singleton](class_engine.md)(name\: [StringName](class_stringname.md), instance\: [Object](class_object.md)) |
| [Error](class_@globalscope.md) | [unregister_script_language](class_engine.md)(language\: [ScriptLanguage](class_scriptlanguage.md)) |
| \|void\| | [unregister_singleton](class_engine.md)(name\: [StringName](class_stringname.md)) |

----

## Property Descriptions

[int](class_int.md) **max_fps** = `0` [🔗](class_engine.md)

- |void| **set_max_fps**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_fps**()

The maximum number of frames that can be rendered every second (FPS). A value of `0` means the framerate is uncapped.

Limiting the FPS can be useful to reduce the host machine's power consumption, which reduces heat, noise emissions, and improves battery life.

If [ProjectSettings.display/window/vsync/vsync_mode](class_projectsettings.md) is **Enabled** or **Adaptive**, the setting takes precedence and the max FPS number cannot exceed the monitor's refresh rate. See also [DisplayServer.screen_get_refresh_rate()](class_displayserver.md).

If [ProjectSettings.display/window/vsync/vsync_mode](class_projectsettings.md) is **Enabled**, on monitors with variable refresh rate enabled (G-Sync/FreeSync), using an FPS limit a few frames lower than the monitor's refresh rate will [reduce input lag while avoiding tearing](https://blurbusters.com/howto-low-lag-vsync-on/). At higher refresh rates, the difference between the FPS limit and the monitor refresh rate should be increased to ensure frames to account for timing inaccuracies. The optimal formula for the FPS limit value in this scenario is `r - (r * r) / 3600.0`, where `r` is the monitor's refresh rate.

**Note:** The actual number of frames per second may still be below this value if the CPU or GPU cannot keep up with the project's logic and rendering.

**Note:** If [ProjectSettings.display/window/vsync/vsync_mode](class_projectsettings.md) is **Disabled**, limiting the FPS to a high value that can be consistently reached on the system can reduce input lag compared to an uncapped framerate. Since this works by ensuring the GPU load is lower than 100%, this latency reduction is only effective in GPU-bottlenecked scenarios, not CPU-bottlenecked scenarios.

----

[int](class_int.md) **max_physics_steps_per_frame** = `8` [🔗](class_engine.md)

- |void| **set_max_physics_steps_per_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_physics_steps_per_frame**()

The maximum number of physics steps that can be simulated each rendered frame.

**Note:** The default value is tuned to prevent expensive physics simulations from triggering even more expensive simulations indefinitely. However, the game will appear to slow down if the rendering FPS is less than `1 / max_physics_steps_per_frame` of [physics_ticks_per_second](class_engine.md). This occurs even if `delta` is consistently used in physics calculations. To avoid this, increase [max_physics_steps_per_frame](class_engine.md) if you have increased [physics_ticks_per_second](class_engine.md) significantly above its default value.

----

[float](class_float.md) **physics_jitter_fix** = `0.5` [🔗](class_engine.md)

- |void| **set_physics_jitter_fix**(value\: [float](class_float.md))
- [float](class_float.md) **get_physics_jitter_fix**()

How much physics ticks are synchronized with real time. If `0` or less, the ticks are fully synchronized. Higher values cause the in-game clock to deviate more from the real clock, but they smooth out framerate jitters.

**Note:** The default value of `0.5` should be good enough for most cases; values above `2` could cause the game to react to dropped frames with a noticeable delay and are not recommended.

**Note:** When using a custom physics interpolation solution, or within a network game, it's recommended to disable the physics jitter fix by setting this property to `0`.

----

[int](class_int.md) **physics_ticks_per_second** = `60` [🔗](class_engine.md)

- |void| **set_physics_ticks_per_second**(value\: [int](class_int.md))
- [int](class_int.md) **get_physics_ticks_per_second**()

The number of fixed iterations per second. This controls how often physics simulation and the [Node._physics_process()](class_node.md) method are run.

CPU usage scales approximately with the physics tick rate. However, at very low tick rates (usually below 30), physics behavior can break down. Input can also become less responsive at low tick rates as there can be a gap between input being registered, and the response on the next physics tick. High tick rates give more accurate physics simulation, particularly for fast moving objects. For example, racing games may benefit from increasing the tick rate above the default 60.

See also [max_fps](class_engine.md) and [ProjectSettings.physics/common/physics_ticks_per_second](class_projectsettings.md).

**Note:** Only [max_physics_steps_per_frame](class_engine.md) physics ticks may be simulated per rendered frame at most. If more physics ticks have to be simulated per rendered frame to keep up with rendering, the project will appear to slow down (even if `delta` is used consistently in physics calculations). Therefore, it is recommended to also increase [max_physics_steps_per_frame](class_engine.md) if increasing [physics_ticks_per_second](class_engine.md) significantly above its default value.

**Note:** Consider enabling [physics interpolation](../tutorials/physics/interpolation/index.md) if you change [physics_ticks_per_second](class_engine.md) to a value that is not a multiple of `60`. Using physics interpolation will avoid jittering when the monitor refresh rate and physics update rate don't exactly match.

----

[bool](class_bool.md) **print_error_messages** = `true` [🔗](class_engine.md)

- |void| **set_print_error_messages**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_printing_error_messages**()

If `false`, stops printing error and warning messages to the console and editor Output log. This can be used to hide error and warning messages during unit test suite runs. This property is equivalent to the [ProjectSettings.application/run/disable_stderr](class_projectsettings.md) project setting.

**Note:** This property does not impact the editor's Errors tab when running a project from the editor.

**Warning:** If set to `false` anywhere in the project, important error messages may be hidden even if they are emitted from other scripts. In a `@tool` script, this will also impact the editor itself. Do *not* report bugs before ensuring error messages are enabled (as they are by default).

----

[bool](class_bool.md) **print_to_stdout** = `true` [🔗](class_engine.md)

- |void| **set_print_to_stdout**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_printing_to_stdout**()

If `false`, stops printing messages (for example using [@GlobalScope.print()](class_@globalscope.md)) to the console, log files, and editor Output log. This property is equivalent to the [ProjectSettings.application/run/disable_stdout](class_projectsettings.md) project setting.

**Note:** This does not stop printing errors or warnings produced by scripts to the console or log files, for more details see [print_error_messages](class_engine.md).

----

[float](class_float.md) **time_scale** = `1.0` [🔗](class_engine.md)

- |void| **set_time_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_time_scale**()

The speed multiplier at which the in-game clock updates, compared to real time. For example, if set to `2.0` the game runs twice as fast, and if set to `0.5` the game runs half as fast.

This value affects [Timer](class_timer.md), [SceneTreeTimer](class_scenetreetimer.md), and all other simulations that make use of `delta` time (such as [Node._process()](class_node.md) and [Node._physics_process()](class_node.md)).

**Note:** It's recommended to keep this property above `0.0`, as the game may behave unexpectedly otherwise.

**Note:** This does not affect audio playback speed. Use [AudioServer.playback_speed_scale](class_audioserver.md) to adjust audio playback speed independently of [time_scale](class_engine.md).

**Note:** This does not automatically adjust [physics_ticks_per_second](class_engine.md). With values above `1.0` physics simulation may become less precise, as each physics tick will stretch over a larger period of engine time. If you're modifying [time_scale](class_engine.md) to speed up simulation by a large factor, consider also increasing [physics_ticks_per_second](class_engine.md) to make the simulation more reliable.

----

## Method Descriptions

[Array](class_array.md)\[[ScriptBacktrace](class_scriptbacktrace.md)\] **capture_script_backtraces**(include_variables\: [bool](class_bool.md) = false) |const| [🔗](class_engine.md)

Captures and returns backtraces from all registered script languages.

By default, the returned [ScriptBacktrace](class_scriptbacktrace.md) will only contain stack frames in editor builds and debug builds. To enable them for release builds as well, you need to enable [ProjectSettings.debug/settings/gdscript/always_track_call_stacks](class_projectsettings.md).

If `include_variables` is `true`, the backtrace will also include the names and values of any global variables (e.g. autoload singletons) at the point of the capture, as well as local variables and class member variables at each stack frame. This will however will only be respected when running the game with a debugger attached, like when running the game from the editor. To enable it for export builds as well, you need to enable [ProjectSettings.debug/settings/gdscript/always_track_local_variables](class_projectsettings.md).

**Warning:** When `include_variables` is `true`, any captured variables can potentially (e.g. with GDScript backtraces) be their actual values, including any object references. This means that storing such a [ScriptBacktrace](class_scriptbacktrace.md) will prevent those objects from being deallocated, so it's generally recommended not to do so.

----

[String](class_string.md) **get_architecture_name**() |const| [🔗](class_engine.md)

Returns the name of the CPU architecture the Godot binary was built for. Possible return values include `"x86_64"`, `"x86_32"`, `"arm64"`, `"arm32"`, `"rv64"`, `"ppc64"`, `"loongarch64"`, `"wasm64"`, and `"wasm32"`.

To detect whether the current build is 64-bit, or the type of architecture, don't use the architecture name. Instead, use [OS.has_feature()](class_os.md) to check for the `"64"` feature tag, or tags such as `"x86"` or `"arm"`. See the [Feature Tags](../tutorials/export/feature_tags.md) documentation for more details.

**Note:** This method does *not* return the name of the system's CPU architecture (like [OS.get_processor_name()](class_os.md)). For example, when running an `x86_32` Godot binary on an `x86_64` system, the returned value will still be `"x86_32"`.

----

[Dictionary](class_dictionary.md) **get_author_info**() |const| [🔗](class_engine.md)

Returns the engine author information as a [Dictionary](class_dictionary.md), where each entry is an [Array](class_array.md) of strings with the names of notable contributors to the Godot Engine: `lead_developers`, `founders`, `project_managers`, and `developers`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_copyright_info**() |const| [🔗](class_engine.md)

Returns an [Array](class_array.md) of dictionaries with copyright information for every component of Godot's source code.

Every [Dictionary](class_dictionary.md) contains a `name` identifier, and a `parts` array of dictionaries. It describes the component in detail with the following entries:

- `files` - [Array](class_array.md) of file paths from the source code affected by this component;

- `copyright` - [Array](class_array.md) of owners of this component;

- `license` - The license applied to this component (such as "[Expat](https://en.wikipedia.org/wiki/MIT_License#Ambiguity_and_variants)" or "[CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)").

----

[Dictionary](class_dictionary.md) **get_donor_info**() |const| [🔗](class_engine.md)

Returns a [Dictionary](class_dictionary.md) of categorized donor names. Each entry is an [Array](class_array.md) of strings:

{`platinum_sponsors`, `gold_sponsors`, `silver_sponsors`, `bronze_sponsors`, `mini_sponsors`, `gold_donors`, `silver_donors`, `bronze_donors`}

----

[int](class_int.md) **get_frames_drawn**() [🔗](class_engine.md)

Returns the total number of frames drawn since the engine started.

**Note:** On headless platforms, or if rendering is disabled with `--disable-render-loop` via command line, this method always returns `0`. See also [get_process_frames()](class_engine.md).

----

[float](class_float.md) **get_frames_per_second**() |const| [🔗](class_engine.md)

Returns the average frames rendered every second (FPS), also known as the framerate.

----

[Dictionary](class_dictionary.md) **get_license_info**() |const| [🔗](class_engine.md)

Returns a [Dictionary](class_dictionary.md) of licenses used by Godot and included third party components. Each entry is a license name (such as "[Expat](https://en.wikipedia.org/wiki/MIT_License#Ambiguity_and_variants)") and its associated text.

----

[String](class_string.md) **get_license_text**() |const| [🔗](class_engine.md)

Returns the full Godot license text.

----

[MainLoop](class_mainloop.md) **get_main_loop**() |const| [🔗](class_engine.md)

Returns the instance of the [MainLoop](class_mainloop.md). This is usually the main [SceneTree](class_scenetree.md) and is the same as [Node.get_tree()](class_node.md).

**Note:** The type instantiated as the main loop can changed with [ProjectSettings.application/run/main_loop_type](class_projectsettings.md).

----

[int](class_int.md) **get_physics_frames**() |const| [🔗](class_engine.md)

Returns the total number of frames passed since the engine started. This number is increased every **physics frame**. See also [get_process_frames()](class_engine.md).

This method can be used to run expensive logic less often without relying on a [Timer](class_timer.md):

```gdscript
func _physics_process(_delta):
    if Engine.get_physics_frames() % 2 == 0:
        pass # Run expensive logic only once every 2 physics frames here.
```

```csharp
public override void _PhysicsProcess(double delta)
{
    base._PhysicsProcess(delta);

    if (Engine.GetPhysicsFrames() % 2 == 0)
    {
        // Run expensive logic only once every 2 physics frames here.
    }
}
```

----

[float](class_float.md) **get_physics_interpolation_fraction**() |const| [🔗](class_engine.md)

Returns the fraction through the current physics tick we are at the time of rendering the frame. This can be used to implement fixed timestep interpolation.

----

[int](class_int.md) **get_process_frames**() |const| [🔗](class_engine.md)

Returns the total number of frames passed since the engine started. This number is increased every **process frame**, regardless of whether the render loop is enabled. See also [get_frames_drawn()](class_engine.md) and [get_physics_frames()](class_engine.md).

This method can be used to run expensive logic less often without relying on a [Timer](class_timer.md):

```gdscript
func _process(_delta):
    if Engine.get_process_frames() % 5 == 0:
        pass # Run expensive logic only once every 5 process (render) frames here.
```

```csharp
public override void _Process(double delta)
{
    base._Process(delta);

    if (Engine.GetProcessFrames() % 5 == 0)
    {
        // Run expensive logic only once every 5 process (render) frames here.
    }
}
```

----

[ScriptLanguage](class_scriptlanguage.md) **get_script_language**(index\: [int](class_int.md)) |const| [🔗](class_engine.md)

Returns an instance of a [ScriptLanguage](class_scriptlanguage.md) with the given `index`.

----

[int](class_int.md) **get_script_language_count**() [🔗](class_engine.md)

Returns the number of available script languages. Use with [get_script_language()](class_engine.md).

----

[Object](class_object.md) **get_singleton**(name\: [StringName](class_stringname.md)) |const| [🔗](class_engine.md)

Returns the global singleton with the given `name`, or `null` if it does not exist. Often used for plugins. See also [has_singleton()](class_engine.md) and [get_singleton_list()](class_engine.md).

**Note:** Global singletons are not the same as autoloaded nodes, which are configurable in the project settings.

----

[PackedStringArray](class_packedstringarray.md) **get_singleton_list**() |const| [🔗](class_engine.md)

Returns a list of names of all available global singletons. See also [get_singleton()](class_engine.md).

----

[Dictionary](class_dictionary.md) **get_version_info**() |const| [🔗](class_engine.md)

Returns the current engine version information as a [Dictionary](class_dictionary.md) containing the following entries:

- `major` - Major version number as an int;

- `minor` - Minor version number as an int;

- `patch` - Patch version number as an int;

- `hex` - Full version encoded as a hexadecimal int with one byte (2 hex digits) per number (see example below);

- `status` - Status (such as "beta", "rc1", "rc2", "stable", etc.) as a String;

- `build` - Build name (e.g. "custom_build") as a String;

- `hash` - Full Git commit hash as a String;

- `timestamp` - Holds the Git commit date UNIX timestamp in seconds as an int, or `0` if unavailable;

- `string` - `major`, `minor`, `patch`, `status`, and `build` in a single String.

The `hex` value is encoded as follows, from left to right: one byte for the major, one byte for the minor, one byte for the patch version. For example, "3.1.12" would be `0x03010C`.

**Note:** The `hex` value is still an [int](class_int.md) internally, and printing it will give you its decimal representation, which is not particularly meaningful. Use hexadecimal literals for quick version comparisons from code:

```gdscript
if Engine.get_version_info().hex >= 0x040100:
    pass # Do things specific to version 4.1 or later.
else:
    pass # Do things specific to versions before 4.1.
```

```csharp
if ((int)Engine.GetVersionInfo()["hex"] >= 0x040100)
{
    // Do things specific to version 4.1 or later.
}
else
{
    // Do things specific to versions before 4.1.
}
```

----

[String](class_string.md) **get_write_movie_path**() |const| [🔗](class_engine.md)

Returns the path to the [MovieWriter](class_moviewriter.md)'s output file, or an empty string if the engine wasn't started in Movie Maker mode. The default path can be changed in [ProjectSettings.editor/movie_writer/movie_file](class_projectsettings.md).

----

[bool](class_bool.md) **has_singleton**(name\: [StringName](class_stringname.md)) |const| [🔗](class_engine.md)

Returns `true` if a singleton with the given `name` exists in the global scope. See also [get_singleton()](class_engine.md).

```gdscript
print(Engine.has_singleton("OS"))          # Prints true
print(Engine.has_singleton("Engine"))      # Prints true
print(Engine.has_singleton("AudioServer")) # Prints true
print(Engine.has_singleton("Unknown"))     # Prints false
```

```csharp
GD.Print(Engine.HasSingleton("OS"));          // Prints True
GD.Print(Engine.HasSingleton("Engine"));      // Prints True
GD.Print(Engine.HasSingleton("AudioServer")); // Prints True
GD.Print(Engine.HasSingleton("Unknown"));     // Prints False
```

**Note:** Global singletons are not the same as autoloaded nodes, which are configurable in the project settings.

----

[bool](class_bool.md) **is_editor_hint**() |const| [🔗](class_engine.md)

Returns `true` if the script is currently running inside the editor, otherwise returns `false`. This is useful for `@tool` scripts to conditionally draw editor helpers, or prevent accidentally running "game" code that would affect the scene state while in the editor:

```gdscript
if Engine.is_editor_hint():
    draw_gizmos()
else:
    simulate_physics()
```

```csharp
if (Engine.IsEditorHint())
    DrawGizmos();
else
    SimulatePhysics();
```

See [Running code in the editor](../tutorials/plugins/running_code_in_the_editor.md) in the documentation for more information.

**Note:** To detect whether the script is running on an editor *build* (such as when pressing `F5`), use [OS.has_feature()](class_os.md) with the `"editor"` argument instead. `OS.has_feature("editor")` evaluate to `true` both when the script is running in the editor and when running the project from the editor, but returns `false` when run from an exported project.

----

[bool](class_bool.md) **is_embedded_in_editor**() |const| [🔗](class_engine.md)

Returns `true` if the engine is running embedded in the editor. This is useful to prevent attempting to update window mode or window flags that are not supported when running the project embedded in the editor.

----

[bool](class_bool.md) **is_in_physics_frame**() |const| [🔗](class_engine.md)

Returns `true` if the engine is inside the fixed physics process step of the main loop.

```
func _enter_tree():
    # Depending on when the node is added to the tree,
    # prints either "true" or "false".
    print(Engine.is_in_physics_frame())

func _process(delta):
    print(Engine.is_in_physics_frame()) # Prints false

func _physics_process(delta):
    print(Engine.is_in_physics_frame()) # Prints true
```

----

[Error](class_@globalscope.md) **register_script_language**(language\: [ScriptLanguage](class_scriptlanguage.md)) [🔗](class_engine.md)

Registers a [ScriptLanguage](class_scriptlanguage.md) instance to be available with `ScriptServer`.

Returns:

- [@GlobalScope.OK](class_@globalscope.md) on success;

- [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md) if `ScriptServer` has reached the limit and cannot register any new language;

- [@GlobalScope.ERR_ALREADY_EXISTS](class_@globalscope.md) if `ScriptServer` already contains a language with similar extension/name/type.

----

|void| **register_singleton**(name\: [StringName](class_stringname.md), instance\: [Object](class_object.md)) [🔗](class_engine.md)

Registers the given [Object](class_object.md) `instance` as a singleton, available globally under `name`. Useful for plugins.

----

[Error](class_@globalscope.md) **unregister_script_language**(language\: [ScriptLanguage](class_scriptlanguage.md)) [🔗](class_engine.md)

Unregisters the [ScriptLanguage](class_scriptlanguage.md) instance from `ScriptServer`.

Returns:

- [@GlobalScope.OK](class_@globalscope.md) on success;

- [@GlobalScope.ERR_DOES_NOT_EXIST](class_@globalscope.md) if the language is not registered in `ScriptServer`.

----

|void| **unregister_singleton**(name\: [StringName](class_stringname.md)) [🔗](class_engine.md)

Removes the singleton registered under `name`. The singleton object is *not* freed. Only works with user-defined singletons registered with [register_singleton()](class_engine.md).
