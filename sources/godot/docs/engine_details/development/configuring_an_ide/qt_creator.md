---
title: "Qt Creator"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/qt_creator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/qt_creator.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/qt_creator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e614c7a8cd4c84b10802504c1959811c3422bc92794f6747878ba8230fa7b138
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Qt Creator

[Qt Creator](https://doc.qt.io/qtcreator/index.html) is a free, open source IDE for all desktop platforms.

## Importing the project

- From the Qt Creator's main screen select **New Project > Import Project > Import Existing Project**.

*[image not included]*

- Under **Location** select the Godot root folder.

*[image not included]*

- Next, you can choose which folders and files will be visible to the project.
  While C/C++ files are added automatically, other extensions can be potentially useful:
  `*.glsl` for shader files, `*.py` for buildsystem files,
  `*.java` for Android platform development, `*.mm` for macOS platform development.

*[image not included]*

> **Note**
> You can change this configuration later by right-clicking on your project
>
> and selecting the **Edit Files...** option.
>
>
> *[image not included]*
>

- Finish the import.
- Open the `project_name.includes` file and add a line containing `.` to it
  to correctly enable the code completion.

*[image not included]*

- From the left-side menu select **Projects** and open the **Build** tab.
- Delete the predefined `make` build step.

*[image not included]*

- Click **Add Build Step > Custom Process Step** to add a new build step
  with the following settings:

| Command | **scons** |
| --- | --- |
| Arguments | See [Introduction to the buildsystem](../compiling/introduction_to_the_buildsystem.md) for a full list of arguments. |

*[image not included]*

> **Note**
> If the build fails with `Could not start process "scons"`, it can mean that `scons`
>
> is not in your `PATH` environment variable. In this case, you'll have to specify the
> full path to the SCons binary.

## Debugging the project

- From the left-side menu select **Projects** and open the **Run** tab.
- Under **Executable** specify the path to your executable located in
  the `<Godot root directory>/bin` folder. The name depends on your build configuration,
  e.g. `godot.linuxbsd.editor.dev.x86_64` for 64-bit LinuxBSD platform with
  `platform=editor` and `dev_build=yes`.
  You can use `%{buildDir}` to reference the project root, e.g., `%{buildDir}/bin/godot.linuxbsd.editor.dev.x86_64`.
- If you want to run a specific project, specify its root folder under **Working directory**.
- If you want to run the editor, add `-e` to the **Command line arguments** field.

*[image not included]*

To learn more about command line arguments, refer to the
[command line tutorial](../../../tutorials/editor/command_line_tutorial.md).

## Code style configuration

Developers must follow the project's [code style](https://contributing.godotengine.org/en/latest/development/engine/cpp_usage_guidelines.html)
and the IDE should help them follow it.

- Open **Preferences > C++ > Code Style**.
- Set the **Formatting mode** to **Full formatting** to instruct Qt Creator to use the `.clang-format` file supplied in Godot's root folder:

*[image not included]*

- Specify when you want `clang-format` to run (either while typing or when you saving the file). It is recommended to enable formatting on save at least.

If you run into any issues, ask for help in one of
[Godot's community channels](https://godotengine.org/community).
