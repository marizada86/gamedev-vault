---
title: "Project Settings"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/editor/project_settings.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/editor/project_settings.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/editor/project_settings.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04c86950bcbe0a63ef0e14daa0baf06fe8c1f594ec5dfdac0a69028c5aedd7cd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Project Settings

There are dozens of settings you can change to control a project's execution,
including physics, rendering, and windowing settings. These settings can be
changed from the **Project Settings** window, from code, or by manually editing
the `project.godot` file. You can see a full list of settings in the
[ProjectSettings](../../classes/class_projectsettings.md) class.

Internally, Godot stores the settings for a project in a `project.godot` file,
a plain text file in INI format. While this is human-readable and version control
friendly, it's not the most convenient to edit. For that reason, the
**Project Settings** window is available to edit these settings. To open the
Project Settings, select **Project > Project Settings** from the main menu.

*[image not included]*

The **Project Settings** window is mainly used to change settings in the
**General** tab. Additionally, there are tabs for the
[Input Map](../inputs/input_examples.md),
[Localization](../i18n/internationalizing_games.md),
[Globals](../scripting/singletons_autoload.md),
[Plugins](../plugins/editor/installing_plugins.md), and
**Import Defaults**. Usage of these other tabs is documented elsewhere.

## Changing project settings

The **General** tab of the project settings window works much like the inspector.
It displays a list of project settings which you can change, just like inspector
properties. There is a list of categories on the left, which you can use to select
related groups of settings. You can also search for a specific setting with the
**Filter Settings** field.

Each setting has a default value. Settings can be reset to their default values
by clicking the circular arrow **Reset** button next to each property.

### Changing project settings from code

You can use [set_setting()](../../classes/class_projectsettings.md) to
change a setting's value from code:

```gdscript
ProjectSettings.set_setting("application/run/max_fps", 60)
ProjectSettings.set_setting("display/window/size/mode", DisplayServer.WINDOW_MODE_WINDOWED)
```

```csharp
ProjectSettings.SetSetting("application/run/max_fps", 60);
ProjectSettings.SetSetting("display/window/size/mode", (int)DisplayServer.WindowMode.Windowed);
```

However, many project settings are only read once when the game starts. After
that, changing the setting with `set_setting()` will have no effect. Instead,
most settings have a corresponding property or method on a runtime class like
[Engine](../../classes/class_engine.md) or [DisplayServer](../../classes/class_displayserver.md):

```gdscript
Engine.max_fps = 60
DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
```

```csharp
Engine.MaxFps = 60;
DisplayServer.WindowSetMode(DisplayServer.WindowMode.Windowed);
```

In general, project settings are duplicated at runtime in the
[Engine](../../classes/class_engine.md), [PhysicsServer2D](../../classes/class_physicsserver2d.md),
[PhysicsServer3D](../../classes/class_physicsserver3d.md),
[RenderingServer](../../classes/class_renderingserver.md),
[Viewport](../../classes/class_viewport.md), or [Window](../../classes/class_window.md) classes. In the
[ProjectSettings](../../classes/class_projectsettings.md) class reference, settings
links to their equivalent runtime property or method.

## Reading project settings

You can read project settings with
[get_setting()](../../classes/class_projectsettings.md) or
[get_setting_with_override()](../../classes/class_projectsettings.md):

```gdscript
var max_fps = ProjectSettings.get_setting("application/run/max_fps")
var window_mode = ProjectSettings.get_setting("display/window/size/mode")
```

```csharp
int maxFps = (int)ProjectSettings.GetSetting("application/run/max_fps");
var windowMode = (DisplayServer.WindowMode)(int)ProjectSettings.GetSetting("display/window/size/mode");
```

Since many project settings are only read once at startup, the value in the
project settings may no longer be accurate. In these cases, it's better to read
the value from the runtime equivalent property or method:

```gdscript
var max_fps = Engine.max_fps
var window_mode = DisplayServer.window_get_mode()
```

```csharp
int maxFps = Engine.MaxFps;
DisplayServer.WindowMode windowMode = DisplayServer.WindowGetMode();
```

## Manually editing project.godot

You can open the `project.godot` file using a text editor and manually
change project settings. Note that if the `project.godot` file does not have a
stored value for a particular setting, it is implicitly the default value of
that setting. This means that if you are manually editing the file, you may
have to write in both the setting name *and* the value.

In general, it is recommended to use the Project Settings window rather than
manually edit `project.godot`.

## Advanced project settings

*[image not included]*

By default, only some project settings are shown. To see all the project
settings, enable the **Advanced Settings** toggle.
