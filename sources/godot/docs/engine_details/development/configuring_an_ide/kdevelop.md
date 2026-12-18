---
title: "KDevelop"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/kdevelop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/kdevelop.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/kdevelop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6965baf0084d73a528480da994cd09820e38ec325b569fe1d332b3f6347c0364
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# KDevelop

[KDevelop](https://www.kdevelop.org) is a free, open source IDE for all desktop platforms.

## Importing the project

- From the KDevelop's main screen select **Open Project**.

*[image not included]*

- Navigate to the Godot root folder and select it.
- On the next screen, choose **Custom Build System** for the **Project Manager**.

*[image not included]*

- After the project has been imported, open the project configuration by right-clicking
  on it in the **Projects** panel and selecting **Open Configuration..** option.

*[image not included]*

- Under **Language Support** open the **Includes/Imports** tab and add the following paths:

  .. code-block:: none

     .  // A dot, to indicate the root of the Godot project
     core/
     core/os/
     core/math/
     drivers/
     platform/<your_platform>/  // Replace <your_platform> with a folder
                                   corresponding to your current platform

*[image not included]*

- Apply the changes.
- Under **Custom Build System** add a new build configuration with the following settings:

| Build Directory | *blank* |
| --- | --- |
| Enable | **True** |
| Executable | **scons** |
| Arguments | See [Introduction to the buildsystem](../compiling/introduction_to_the_buildsystem.md) for a full list of arguments. |

*[image not included]*

- Apply the changes and close the configuration window.

## Debugging the project

- Select **Run > Configure Launches...** from the top menu.

*[image not included]*

- Click **Add** to create a new launch configuration.
- Select **Executable** option and specify the path to your executable located in
  the `<Godot root directory>/bin` folder. The name depends on your build configuration,
  e.g. `godot.linuxbsd.editor.dev.x86_64` for 64-bit LinuxBSD platform with
  `platform=linuxbsd`, `target=editor`, and `dev_build=yes`.

*[image not included]*

If you run into any issues, ask for help in one of
[Godot's community channels](https://godotengine.org/community).
