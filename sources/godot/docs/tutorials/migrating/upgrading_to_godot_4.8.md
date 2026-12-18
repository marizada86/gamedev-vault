---
title: "Upgrading from Godot 4.7 to Godot 4.8"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/migrating/upgrading_to_godot_4.8.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/migrating/upgrading_to_godot_4.8.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/migrating/upgrading_to_godot_4.8.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc8ce5ca0e9cba794aee5f7874380ce8779a6ed2df0e70fc7435516ce03f6a33
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Upgrading from Godot 4.7 to Godot 4.8

For most games and apps made with 4.7 it should be relatively safe to migrate to 4.8.
This page intends to cover everything you need to pay attention to when migrating
your project.

## Breaking changes

If you are migrating from 4.7 to 4.8, the breaking changes listed here might
affect you. Changes are grouped by areas/systems.

This article indicates whether each breaking change affects GDScript and whether
the C# breaking change is *binary compatible* or *source compatible*:

- **Binary compatible** - Existing binaries will load and execute successfully without
  recompilation, and the runtime behavior won't change.
- **Source compatible** - Source code will compile successfully without changes when
  upgrading Godot.

### GDScript

========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                    GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
========================================================================================================================  ===================  ====================  ====================  ============
**GDScriptTextDocument**
Method `codeLens` removed                                                                                               |❌|                 |❌|                  |❌|                  GH-114533
Method `colorPresentation` removed                                                                                      |❌|                 |❌|                  |❌|                  GH-114533
Method `foldingRange` removed                                                                                           |❌|                 |❌|                  |❌|                  GH-114533
========================================================================================================================  ===================  ====================  ====================  ============

> **Note**
> The methods were stubs that were never implemented, so they were removed.

### Rendering

=========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                     GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
=========================================================================================================================  ===================  ====================  ====================  ============
**DisplayServer**
Method `get_display_cutouts` adds new `screen` optional parameter                                                      |✔️|                 |✔️ with compat|      |✔️|                  GH-119196
Method `get_display_safe_area` adds new `screen` optional parameter                                                    |✔️|                 |✔️ with compat|      |✔️|                  GH-119196
Signal `orientation_changed` changes `orientation` parameter type from `int` to `DisplayServer.SensorOrientation`  |✔️|                 |❌|                  |❌|                  GH-121895
**Image**
Method `compress` replaces parameter `astc_format` with `profile`                                                    |❌|                 |✔️ with compat|      |✔️ with compat|      GH-115003
Method `compress_from_channels` replaces parameter `astc_format` with `profile`                                      |❌|                 |✔️ with compat|      |✔️ with compat|      GH-115003
Method `generate_mipmaps` adds new `preserve_alpha_test_coverage` optional parameter                                   |✔️|                 |✔️ with compat|      |✔️|                  GH-104289
Method `generate_mipmaps` adds new `alpha_test_threshold` optional parameter                                           |✔️|                 |✔️ with compat|      |✔️|                  GH-104289
**MovieWriter**
Method `_write_frame` changes `audio_frame_block` parameter type from `const void*` to `const int32_t*`            N/A                  N/A                   N/A                   GH-120749
**RenderingDevice**
Method `texture_create_shared_from_slice` adds new `layers` optional parameter                                         |✔️|                 |✔️ with compat|      |✔️|                  GH-121937
=========================================================================================================================  ===================  ====================  ====================  ============

> **Note**
> The method `_write_frame` has pointer parameters so it's not exposed to scripting.

### Animation

========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                    GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
========================================================================================================================  ===================  ====================  ====================  ============
**AnimationNodeBlendSpace2D**
Property `triangles` removed                                                                                            |✔️|                 |❌|                  |❌|                  GH-121318
**Skeleton3D**
Method `reset_bone_pose` adds a new `reset_bone_skin_scale` optional parameter                                        |✔️|                 |✔️ with compat|      |✔️|                  GH-120609
Method `reset_bone_poses` adds a new `reset_bone_skin_scale` optional parameter                                       |✔️|                 |✔️ with compat|      |✔️|                  GH-120609
========================================================================================================================  ===================  ====================  ====================  ============

### Audio

========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                    GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
========================================================================================================================  ===================  ====================  ====================  ============
**AudioEffectInstance**
Method `_process` changes `src_buffer` parameter type from `const void*` to `const AudioFrame*`                   N/A                  N/A                   N/A                   GH-120749
========================================================================================================================  ===================  ====================  ====================  ============

> **Note**
> The method `_process` has pointer parameters so it's not exposed to scripting.

XR
~~

========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                    GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
========================================================================================================================  ===================  ====================  ====================  ============
**OpenXRSpatialEntityExtension**
Method `create_spatial_context` adds a new `failed_callback` optional parameter                                       |✔️|                 |✔️ with compat|      |✔️|                  GH-121123
========================================================================================================================  ===================  ====================  ====================  ============

### Editor

========================================================================================================================  ===================  ====================  ====================  ============
Change                                                                                                                    GDScript Compatible  C# Binary Compatible  C# Source Compatible  Introduced
========================================================================================================================  ===================  ====================  ====================  ============
**ScriptEditor**
Type `ScriptEditor` changes inheritance from `PanelContainer` to `EditorDock`                                       |❌|                 |❌|                  |❌|                  GH-113051
========================================================================================================================  ===================  ====================  ====================  ============

## Behavior changes

### Core

> **Note**
> The method `ClassDB.can_instantiate` no longer considers names of global class scripts (GH-123379).
> Users that need to check for global class scripts can use `ProjectSettings.get_global_class_list`.

### GDExtension

> **Note**
> GDExtension classes are no longer allowed to shadow superclasses' members (i.e. register one of the same name
> without using `GDVIRTUAL`) (GH-122751). This was never fully supported. Shadowing in 4.7 and earlier worked
> in some cases by accident, but not in other cases. Affected cases will result in an error like "Object 'X' already
> has member 'Y'". GDExtension authors are advised to use `GDVIRTUAL` when supported, or choose another member name
> if not.

3D
~~

> **Note**
> The undocumented `Node3D._enter_world` and `Node3D._exit_world` callbacks have been removed (GH-111504).
> Users should use `NOTIFICATION_ENTER_WORLD` and `NOTIFICATION_EXIT_WORLD` instead.

### Rendering

> **Note**
> The depth buffer is now only resolved after the transparent pass when `access_resolved_depth` is true
> (GH-124378).

### Input

> **Note**
> There is now a built-in keyboard shortcut to toggle fullscreen in a project, set to
> `Alt + Enter` by default (as well as `Ctrl + Cmd + F` on macOS) (GH-39708).
> This shortcut can be modified or removed in the Project Settings' `Input Map` tab
> by enabling the `Show Built-in Actions`: toggle in the top-right corner and editing
> the `ui_toggle_fullscreen` action.
>
> When upgrading, remove custom fullscreen toggle implementations and change the binding
> of the `ui_toggle_fullscreen` action in the Input Map instead if other shortcuts such
> as `F11` are desired. Alternatively, disable
> `display/window/size/enable_toggle_fullscreen_shortcut` in the Project Settings to
> disable the built-in fullscreen toggle.

> **Note**
> calibration, which is enabled by default (GH-121487). If your project has manual
> calibration implemented, it will still function, but automatic calibration
> will resume once the manual calibration process is completed. This can affect
> how gyro inputs are interpreted by your project.
>
> To disable automatic gyro calibration, call
> [Input.set_joy_motion_sensors_auto_calibration_enabled()](../../classes/class_input.md)
> with the gamepad ID and `false` as parameters.

### GDScript

> **Note**
> GDScripts now explicitly disallow inheriting from their own inner classes (GH-121171).
> The previous behavior added complexity and resulted in confusing bugs, so now users
> get a clear error message instead. Users with a valid use case may use inheritance
> by path (`extends "res://some_other_script"`).

### .NET/C#

> **Note**
> The new minimum required .NET version is 10.0. This change will also require upgrading from Visual Studio 2022
> to Visual Studio 2026 (GH-123738).

### Editor

> **Note**
> Main screens are now docks (GH-113051). While compatibility code exists to ensure that old main screen plugins
> still work, they will only work if the plugin implements main screen in the most standard way. There are some edge
> cases that aren't supported, e.g. when a control isn't added to the main screen in the same frame as the plugin
> enters the tree.
>
> The method `EditorInterface.get_editor_main_screen` is now deprecated and doesn't function the same way as
> before. Now, it no longer returns a real main screen.
>
> As a result of this change, the `Make Floating` functionality of the script editor now uses the dock system,
> accessible through a right mouse button click on the `Script tab`.

### Android

> **Note**
> The directory structure of `res://android/build` has changed (GH-123574).
> `GodotApp.java` has been moved to `res://android/build/dataLib/src/main/java/com/godot/game/GodotApp.java`
> and `res://android/build/res` has been moved to `res://android/build/dataLib/src/main/res`.

## Changed defaults

The following default values have been changed. If your project uses any of these properties
with their default value, you can achieve a similar behavior to the previous version by manually
setting the values to match the old defaults.

> **Note**
> The default GUI focus strategy in **newly created** projects is set to a new option
> called **Balloon** (GH-120631). This aims to improve the consistency of keyboard/controller
> navigation depending on neighboring controls' position. This can lead to different focus behavior
> in some cases. This can be changed in the Project Settings under `gui/common/auto_focus_strategy`.

> **Note**
> Gamepad input is now ignored on unfocused windows by default for **newly created** projects (GH-120399).
> This aims to avoid accidental inputs that are performed when the project is unfocused, as controller input is
> normally sent to all windows by the operating system (unlike keyboard/mouse input). This can be changed in
> the Project Settings under `input_devices/joypads/ignore_joypad_on_unfocused_application`.

> **Note**
> Multi-bounce ambient occlusion is enabled by default for **newly created** projects (GH-115426).
> This affects the appearance of 3D projects in Forward+ with SSAO enabled or when ambient occlusion maps are used.
> This can be changed in the Project Settings under `rendering/lights_and_shadows/multi_bounce_occlusion/enabled`.
