---
title: "First look at Godot's interface"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: getting_started/introduction/first_look_at_the_editor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/introduction/first_look_at_the_editor.rst
vault_page_url: https://docs.godotengine.org/en/latest/getting_started/introduction/first_look_at_the_editor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fc04e902168c3215b453ea3f84a267506a0e47b5926864dc287bb3d4de5af064
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# First look at Godot's interface

This page will give you a brief overview of Godot's interface. We're going to
look at the different main screens and docks to help you situate yourself.

> **See also**
> For a comprehensive breakdown of the editor's interface and how to
>
> use it, see the [Editor manual](../../tutorials/editor/index.md).

## The Project Manager

When you launch Godot, the first window you see is the Project Manager. In the
default tab **Projects**, you can manage existing projects, import or create new
ones, and more.

*[image not included]*

At the top of the window, there is another tab named **Asset Library**. The first
time you go to this tab you'll see a "Go Online" button. For privacy reasons, the Godot
project manager does not access the internet by default. To change this click
the "Go Online" button. You can change this option later in the settings.

Once your network mode is set to "online", you can search for demo projects in the open
source asset library, which includes many projects developed by the community:

*[image not included]*

The Project Manager's settings can be opened using the **Settings** menu:

*[image not included]*

From here, you can change the editor's language (default is the system language), interface theme, display
scale, network mode, and also the directory naming convention.

> **See also**
> To learn the Project Manager's ins and outs, read
>

## First look at Godot's editor

When you open a new or an existing project, the editor's interface appears.
Let's look at its main areas:

*[image not included]*

By default, along the window's top edge, it features **main menu** on the left, **workspace** switching
buttons in the center (active workspace is highlighted), and **playtest** buttons and the
**Movie Maker Mode** toggle on the right:

*[image not included]*

Just below the workspace buttons, the opened [scenes](key_concepts_overview.md)
as tabs are seen. The plus (+) button right next to the tabs will add a new scene to the project.
With the button on the far right, distraction-free mode can be toggled, which maximizes or restores
the **viewport**'s size by hiding **docks** in the interface:

*[image not included]*

In the center, below the scene selector is the **viewport** with its **toolbar** at the top, where you'll
find different tools to move, scale, or lock the scene's nodes (currently the 3D workspace is active):

*[image not included]*

This toolbar changes based on the context and selected node. Here is the 2D toolbar:

*[image not included]*

Below is the 3D one:

*[image not included]*

> **See also**
> To learn more on workspaces, read [First look at Godot's interface](first_look_at_the_editor.md).
>

> **See also**
> To learn more on the 3D viewport and 3D in general, read [Introduction to 3D](../../tutorials/3d/introduction_to_3d.md).
>

On either side of the viewport sit the **docks**. And at the bottom of the
window lies the **bottom panel**.

Let's look at the docks. The **FileSystem** dock lists your project files, including
scripts, images, audio samples, and more:

*[image not included]*

The **Scene** dock lists the active scene's nodes:

*[image not included]*

The **Inspector** allows you to edit the properties of a selected node:

*[image not included]*

> **See also**
> To read more on inspector, see [Inspector Dock](../../tutorials/editor/inspector_dock.md).
>

> **See also**
> Docks can be customized. Read more on [Customizing the interface](../../tutorials/editor/customizing_editor.md).
>

The **bottom panel**, situated below the viewport, is the host for the debug
console, the animation editor, the audio mixer, and more. They can take precious
space, that's why they're folded by default:

*[image not included]*

When you click on one, it expands vertically. Below, you can see the animation editor opened:

*[image not included]*

Bottom panels can also be shown or hidden using the shortcuts defined in
**Editor Settings > Shortcuts**, under the **Bottom Panels** category.

## The five main screens

There are five main screen buttons centered at the top of the editor:
2D, 3D, Script, Game and Asset Library.

You'll use the **2D screen** for all types of games. In addition to 2D games,
the 2D screen is where you'll build your interfaces.

*[image not included]*

In the **3D screen**, you can work with meshes, lights, and design levels for
3D games.

*[image not included]*

> **Note**
> Read [Introduction to 3D](../../tutorials/3d/introduction_to_3d.md) for more detail about the **3D
>
> main screen**.

The **Game screen** is where your project will appear when running it from
the editor. You can go through your project to test it, and pause it and
adjust it in real time. Note that this is for testing how adjustments would
work, any changes made here are not saved when the game stops running.

*[image not included]*

The **Script screen** is a complete code editor with a debugger, rich
auto-completion, and built-in class reference.

*[image not included]*

Finally, the **Asset Store** is a repository of user-submitted addons, scripts,
tools, and other resources to use in your projects.

*[image not included]*

> **See also**
> You can learn more about the Asset Store in [About the Asset Store](../../community/asset_store/what_is_asset_store.md).

## Integrated class reference

Godot comes with a built-in class reference.

You can search for information about a class, method, property, constant, or
signal by any one of the following methods:

* Pressing `F1` (or `Opt + Space` on macOS, or `Fn + F1` for laptops
  with a `Fn` key) anywhere in the editor.
* Clicking the "Search Help" button in the top-right of the Script main screen.
* Clicking on the Help menu and Search Help.
* `Ctrl + Click` (`Cmd + Click` on macOS) on a class name, function name,
  or built-in variable in the script editor.

*[image not included]*

When you do any of these, a window pops up. Type to search for any item. You can
also use it to browse available objects and methods.

*[image not included]*

Double-click on an item to open the corresponding page in the script main screen.

*[image not included]*

Alternatively,

* Clicking while pressing `Ctrl` (`Cmd` on macOS) on a class name, function name,
  or built-in variable in the script editor.
* Right-clicking on nodes and choosing **Open Documentation** or choosing **Lookup Symbol**
  for elements in script editor will directly open their documentation.
