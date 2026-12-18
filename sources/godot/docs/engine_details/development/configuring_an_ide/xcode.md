---
title: "Xcode"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/xcode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/xcode.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/xcode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 120bb38357f5d7d7552a675d2af8790375f594b062daa3811a3719ff88d53c79
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Xcode

[Xcode](https://developer.apple.com/xcode) is a free macOS-only IDE. You can
download it from the Mac App Store.

## Importing the project

- From Xcode's main screen create a new project using the **Other > External Build System** template.

*[image not included]*

- Now choose a name for your project and set the path to scons executable in build tool (to find the path you can type `where scons` in a terminal).

*[image not included]*

- Open the main target from the **Targets** section and select the **Info** tab.

*[image not included]*

- Fill out the form with the following settings:

| Arguments | See [Introduction to the buildsystem](../compiling/introduction_to_the_buildsystem.md) for a full list of arguments. |
| --- | --- |
| Directory | A full path to the Godot root folder |

- Add a Command Line Tool target which will be used for indexing the project by
  choosing **File > New > Target...**.

*[image not included]*

- Select **macOS > Application > Command Line Tool**.

*[image not included]*

> **Note**
> Name it something so you know not to compile with this target (e.g. `GodotXcodeIndex`).
>

- For this target open the **Build Settings** tab and look for **Header Search Paths**.
- Set **Header Search Paths** to the absolute path to the Godot root folder. You need to
  include subdirectories as well. To achieve that, add two asterisks (`**`) to the
  end of the path, e.g. `/Users/me/repos/godot-source/**`.

- Add the Godot source to the project by dragging and dropping it into the project file browser.
- Select **Create groups** for the **Added folders** option and check *only*
  your command line indexing target in the **Add to targets** section.

*[image not included]*

- Xcode will now index the files. This may take a few minutes.
- Once Xcode is done indexing, you should have jump-to-definition,
  autocompletion, and full syntax highlighting.

## Debugging the project

To enable debugging support you need to edit the external build target's build and run schemes.

- Open the scheme editor of the external build target.
- Locate the **Build > Post Actions** section.
- Add a new script run action
- Under **Provide build settings from** select your project. This allows to reference
  the project directory within the script.
- Create a script that will give the binary a name that Xcode can recognize, e.g.:

```shell
ln -f ${PROJECT_DIR}/godot/bin/godot.macos.tools.64 ${PROJECT_DIR}/godot/bin/godot
```

*[image not included]*

- Build the external build target.

- Open the scheme editor again and select **Run**.

*[image not included]*

- Set the **Executable** to the file you linked in your post-build action script.
- Check **Debug executable**.
- You can add two arguments on the **Arguments** tab:
  the `-e` flag opens the editor instead of the Project Manager, and the `--path` argument
  tells the executable to open the specified project (must be provided as an *absolute* path
  to the project root, not the `project.godot` file).

To check that everything is working, put a breakpoint in `platform/macos/godot_main_macos.mm` and
run the project.

If you run into any issues, ask for help in one of
[Godot's community channels](https://godotengine.org/community).
