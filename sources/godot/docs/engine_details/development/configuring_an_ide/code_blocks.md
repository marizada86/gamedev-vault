---
title: "Code::Blocks"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/code_blocks.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/code_blocks.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/code_blocks.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c4e525c2168f4686b988d5d147cdf0ef70c8eccf3cee190e00075eb7c2941801
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Code::Blocks

[Code::Blocks](https://codeblocks.org/) is a free, open-source, cross-platform IDE.

## Creating a new project

From Code::Blocks' main screen, click **Create a new project** or select **File > New > Project...**.

*[image not included]*

In the **New from template** window, from **Projects**, select **Empty project**, and click **Go**.

*[image not included]*

Click Next, to pass the welcome to the new empty project wizard.

*[image not included]*

The project file should be created in the root of the cloned project folder. To achieve this, first, ensure that the **Project title** is the same as the folder name that Godot was cloned into. Unless you cloned the project into a folder with a different name, this will be `godot`.

Second, ensure that the **Folder to create project in** is the folder you ran the Git clone command from, not the `godot` project folder. Confirm that the **Resulting filename** field will create the project file in the root of the cloned project folder.

*[image not included]*

The compiler and configuration settings are managed through **SCons** and will be configured later. However, it's worth deselecting the **Create "Release" configuration** option; so only a single build target is created before clicking **Finish**.

*[image not included]*

## Configuring the build

The first step is to change the project properties. Right-click on the new project and select **Properties...**.

*[image not included]*

Check the **This is a custom Makefile** property. Click OK to save the changes.

*[image not included]*

The next step is to change the build options. Right-click on the new project and select **Build Options...**.

*[image not included]*

Select the **"Make" commands** tab and remove all the existing commands for all the build targets. For each build target enter the **SCons** command for creating the desired build in the **Build project/target** field. The minimum is `scons`. For details on the **SCons** build options, see [Introduction to the buildsystem](../compiling/introduction_to_the_buildsystem.md). It's also useful to add the `scons --clean` command in the **Clean project/target** field to the project's default commands.

If you're using Windows, all the commands need to be preceded with `cmd /c` to initialize the command interpreter.

*[image not included]*

*[image not included]*

Windows example:

*[image not included]*

Code::Blocks should now be configured to build Godot; so either select **Build > Build**, click the gear button, or press `Ctrl + F9`.

## Configuring the run

Once **SCons** has successfully built the desired target, reopen the project **Properties...** and select the **Build targets** tab. In the **Output filename** field, browse to the `bin` folder and select the compiled file.

Deselect the **Auto-generate filename prefix** and **Auto-generate filename extension** options.

*[image not included]*

Code::Blocks should now be configured to run your compiled Godot executable; so either select **Build > Run**, click the green arrow button, or press `Ctrl + F10`.

There are two additional points worth noting. First, if required, the **Execution working dir** field can be used to test specific projects, by setting it to the folder containing the `project.godot` file. Second, the **Build targets** tab can be used to add and remove build targets for working with and creating different builds.

## Adding files to the project

To add all the Godot code files to the project, right-click on the new project and select **Add files recursively...**.

*[image not included]*

It should automatically select the project folder; so simply click **Open**. By default, all code files are included, so simply click **OK**.

*[image not included]*

## Code style configuration

Before editing any files, remember that all code needs to comply with the [code style guidelines](https://contributing.godotengine.org/en/latest/development/engine/cpp_usage_guidelines.html). One important difference with Godot is the use of tabs for indents. Therefore, the key default editor setting that needs to be changed in Code::Blocks is to enable tabs for indents. This setting can be found by selecting **Settings > Editor**.

*[image not included]*

Under **General Settings**, on the **Editor Settings** tab, under **Tab Options** check **Use TAB character**.

*[image not included]*

That's it. You're ready to start contributing to Godot using the Code::Blocks IDE. Remember to save the project file and the **Workspace**. If you run into any issues, ask for help in one of [Godot's community channels](https://godotengine.org/community).
