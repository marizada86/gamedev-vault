---
title: "Visual Studio"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/visual_studio.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/visual_studio.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/visual_studio.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e7fbb195cc52ba7d02b7a40c74c3226376331af3e6df0e666203b3fa783d33fa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Visual Studio

[Visual Studio Community](https://visualstudio.microsoft.com) is a Windows-only IDE
by [Microsoft](https://microsoft.com) that's free for individual use or non-commercial use within organizations.
It has many useful features, such as memory view, performance view, source
control and more.

> **Note**
> This documentation is for contributions to the game engine, and not using
> Visual Studio as a C# editor. To code C# in an external editor, see
> [the C# guide to configure an external editor](../../../tutorials/scripting/c_sharp/c_sharp_basics.md).

## Importing the project

Visual Studio requires a solution file to work on a project. While Godot does not come
with the solution file, it can be generated using SCons.

- Navigate to the Godot root folder and open a Command Prompt or PowerShell window.
- | Run `scons platform=windows vsproj=yes dev_build=yes` to generate the solution with debug symbols.
  | The `vsproj` parameter signals that you want Visual Studio solution generated.
  | The `dev_build` parameter makes sure the debug symbols are included, allowing to e.g. step through code using breakpoints.
- You can now open the project by double-clicking on the `godot.sln` in the project root
  or by using the **Open a project or solution** option inside of the Visual Studio.
- Use the **Build** top menu to build the project.

> **Warning**
> Visual Studio must be configured with the C++ package. It can be selected
>
> in the installer:
>
>
> *[image not included]*
>

## Debugging the project

Visual Studio features a powerful debugger. This allows the user to examine Godot's
source code, stop at specific points in the code, inspect the current execution context,
and make live changes to the codebase.

You can launch the project with the debugger attached using the **Debug > Start Debugging**
option from the top menu. However, unless you want to debug the Project Manager specifically,
you'd need to configure debugging options first. This is due to the fact that when the Godot
Project Manager opens a project, the initial process is terminated and the debugger gets detached.

- To configure the launch options to use with the debugger use **Project > Properties**
  from the top menu:

*[image not included]*

- Open the **Debugging** section and under **Command Arguments** add two new arguments:
  the `-e` flag opens the editor instead of the Project Manager, and the `--path` argument
  tells the executable to open the specified project (must be provided as an *absolute* path
  to the project root, not the `project.godot` file; if the path contains spaces be sure to pass it inside double quotation marks).

*[image not included]*

To learn more about command line arguments, refer to the
[command line tutorial](../../../tutorials/editor/command_line_tutorial.md).

Even if you start the project without a debugger attached it can still be connected to the running
process using **Debug > Attach to Process...** menu.

To check that everything is working, put a breakpoint in `main.cpp` and press `F5` to
start debugging.

*[image not included]*

If you run into any issues, ask for help in one of
[Godot's community channels](https://godotengine.org/community).
