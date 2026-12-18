---
title: "JetBrains Rider"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/rider.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/rider.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/rider.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c3c38bccd7f720af12a28a09099d725fc8d5d7bf8dcfc0699362b32167570b96
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JetBrains Rider

[JetBrains Rider](https://www.jetbrains.com/rider/) is a commercial
[JetBrains](https://www.jetbrains.com/) IDE for C++, C# and GDScript that uses the same solution system as Visual Studio.

> **Note**
> This documentation is for contributing to the game engine, not for using
> JetBrains Rider as a C# or GDScript editor. To code C# or GDScript in an external editor, see
> [the C# guide to configure an external editor](../../../tutorials/scripting/c_sharp/c_sharp_basics.md).

## Importing the project

> **Tip**
> If you already use Visual Studio as your main IDE, you can use the same solution file in Rider.
>
> Rider and Visual Studio use the same solution format, so you can switch between the two IDEs without rebuilding the solution file.
> Debug configurations need to be changed when going from one IDE to another.

If you are starting from the scratch, please follow [instructions](../compiling/index.md), specifically:

- Install all the dependencies.
- Figure out the scons command for compiling to target a specific platform.

Provide scons with additional arguments to request a solution file generation:

- Add `vsproj=yes dev_build=yes` to the scons command

The `vsproj` parameter signals that you want Visual Studio solution generated.
The `dev_build` parameter ensures the debug symbols are included, allowing to e.g. step through code using breakpoints.

> **Note**
> Each SCons run only generates the `.generated.props` file for a single
>
> Solution Configuration. Please run SCons once per target you plan to use:
>
>
> ```shell
> scons vsproj=yes dev_build=yes target=editor
> scons vsproj=yes dev_build=yes target=template_debug
> scons vsproj=yes dev_build=yes target=template_release
> ```
>

- Open the generated `godot.sln` in Rider.

> **Note**
> Ensure that the appropriate Solution configuration is selected on the
>
> Rider toolbar. It affects resolve of the SDKs, code analysis, build, run,
> etc.

## Compiling and debugging the project

Rider comes with a built-in debugger that can be used to debug the Godot project. You can launch the debugger
by pressing the **Debug** icon at the top of the screen, this only works for the Project Manager,
if you want to debug the editor, you need to configure the debugger first.

*[image not included]*

- Click on the **Godot > Edit Configurations** option at the top of the screen.

*[image not included]*

- Ensure the following values for the C++ Project Run Configuration:

    - Exe Path : `$(LocalDebuggerCommand)`
    - Program Arguments: `-e --path <path to the Godot project>`
    - Working Directory: `$(LocalDebuggerWorkingDirectory)`
    - Before Launch has a value of "Build Project"

This will tell the executable to debug the specified project without opening the Project Manager.
Use the root path to the project folder, not `project.godot` file path.

*[image not included]*

- Finally click on "Apply" and "OK" to save the changes.

- When you press the **Debug** icon at the top of the screen, JetBrains Rider will launch the Godot editor with the debugger attached.

Alternatively you can use **Run > Attach to Process** to attach the debugger to a running Godot instance.

*[image not included]*

- You can find the Godot instance by searching for `godot.editor` and then clicking `Attach with LLDB`

*[image not included]*

|

## Debug visualizers

Debug visualizers customize how complex data structures are displayed during debugging.
The "natvis" (short for "Native Visualization") files built-in with Godot are automatically used.

> **Note**
> On macOS and Linux, natvis support requires Rider 2026.2 or later.
>

## Unit testing

Leverage Rider [doctest](../../architecture/unit_testing.md) support.
Please refer to [the instructions](https://github.com/JetBrains/godot-support/wiki/Godot-doctest-Unit-Tests).

## Profiling

Please refer to [the profiling instructions](https://github.com/JetBrains/godot-support/wiki/Profiling-Godot-engine-(native-code)-with-dotTrace-or-JetBrains-Rider).

Please consult the [JetBrains Rider documentation](https://www.jetbrains.com/rider/documentation/) for any specific information about the JetBrains IDE.

## Known issues

Debugging Windows MinGV build - symbols are not loaded. Reported [RIDER-106816](https://youtrack.jetbrains.com/issue/RIDER-106816/Upgrade-LLDB-to-actual-version).
