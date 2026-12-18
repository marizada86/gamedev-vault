---
title: "Nodes and Scenes"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: getting_started/step_by_step/nodes_and_scenes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/step_by_step/nodes_and_scenes.rst
vault_page_url: https://docs.godotengine.org/en/latest/getting_started/step_by_step/nodes_and_scenes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7abbba65e5af814730b699c832326758faefb1db9e450c46a7b77b0f2981d1e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Nodes and Scenes

In [Overview of Godot's key concepts](../introduction/key_concepts_overview.md), we saw that a Godot game is a tree of
scenes and that each scene is a tree of nodes. In this lesson, we explain a bit
more about them. You will also create your first scene.

## Nodes

**Nodes are the fundamental building blocks of your game**. They are like the
ingredients in a recipe. There are dozens of kinds that can display an image,
play a sound, represent a camera, and much more.

*[image not included]*

All nodes have the following characteristics:

- A name.
- Editable properties.
- They receive callbacks to update every frame.
- You can extend them with new properties and functions.
- You can add them to another node as a child.

The last characteristic is important. **Together, nodes form a tree**, which is a powerful
feature to organize projects. Since different nodes have different functions,
combining them produces more complex behavior. As we saw before, you can build a
playable character that the camera follows using a [CharacterBody2D](../../classes/class_characterbody2d.md)
node, a [Sprite2D](../../classes/class_sprite2d.md) node,
a [Camera2D](../../classes/class_camera2d.md) node, and a [CollisionShape2D](../../classes/class_collisionshape2d.md) node.

*[image not included]*

## Scenes

When you organize nodes in a tree, like our character, we call this construct a
scene. Once saved, scenes work like new node types in the editor, where you can
add them as a child of an existing node. In that case, the instance of the scene
appears as a single node with its internals hidden.

Scenes allow you to structure your game's code however you want. You can
**compose nodes** to create custom and complex node types, like a game character
that runs and jumps, a life bar, a chest with which you can interact, and more.

*[image not included]*

The Godot editor essentially is a **scene editor**. It has plenty of tools for
editing 2D and 3D scenes, as well as user interfaces. A Godot project can
contain as many of these scenes as you need. The engine only requires one as
your application's **main scene**. This is the scene Godot will first load when
you or a player runs the game.

On top of acting like nodes, scenes have the following characteristics:

1. They always have one root node, like the "Player" in our example.
2. You can save them to your local drive and load them later.
3. You can create as many instances of a scene as you'd like. You could have
   five or ten characters in your game, created from your Character scene.

## Creating your first scene

Let's create our first scene with a single node. To do so, you will need to
[create a new project](../../tutorials/editor/project_manager.md) first. After
opening the project, you should see an empty editor.

*[image not included]*

In an empty scene, the `Scene` dock on the left shows several options to add a
root node quickly. `2D Scene` adds a [Node2D](../../classes/class_node2d.md) node,
`3D Scene` adds a [Node3D](../../classes/class_node3d.md) node,
and `User Interface` adds a [Control](../../classes/class_control.md) node.
These presets are here for convenience; they are not mandatory.
`Other Node` lets you select any node to be the root node.
In an empty scene, `Other Node` is equivalent to pressing the `Add Child Node`
button at the top-left of the Scene dock, which usually adds
a new node as a child of the currently selected node.

We're going to add a single [Label](../../classes/class_label.md) node to our scene. Its function is to draw
text on the screen.

Press the `Add Child Node` button or `Other Node` to create a
root node.

*[image not included]*

The `Create New Node` dialog opens, showing the long list of available nodes.

*[image not included]*

Select the Label node. You can type its name to filter down the list.

*[image not included]*

Click on the Label node to select it and click the `Create` button at
the bottom of the window.

*[image not included]*

A lot happens when you add a scene's first node. The scene changes to the 2D
workspace because Label is a 2D node type. The Label appears, selected, in the
top-left corner of the viewport. The node appears in the Scene dock on the left,
and the node's properties appear in the Inspector dock on the right.

## Changing a node's properties

The next step is to change the Label's `Text` property. Let's change
it to "Hello World".

Head to the Inspector dock on the right of the viewport. Click inside the field
below the `Text` property and type "Hello World".

*[image not included]*

You will see the text draw in the viewport as you type.

> **See also**
> You can edit any property listed in the Inspector as we did with
>
> the Text. For a complete reference of the Inspector dock, see
> [Inspector Dock](../../tutorials/editor/inspector_dock.md).

You can move your Label node in the viewport by selecting the move tool in the
toolbar.

*[image not included]*

With the Label selected, click and drag anywhere in the viewport to
move it to the center of the view delimited by the rectangle.

*[image not included]*

## Running the scene

Everything's ready to run the scene! Press the `Run Current Scene`
button in the top-right of the screen or press `F6` (`Cmd + R` on
macOS).

*[image not included]*

A popup invites you to save the scene, which is required to run it. Click the
`Save` button in the file browser to save it as `label.tscn`.

*[image not included]*

> **Note**
> The `Save Scene As` dialog, like other file dialogs in the editor, only
>
> allows you to save files inside the project. The `res://` path at
> the top of the window represents the project's root directory and
> stands for "resource path". For more information about file paths in
> Godot, see [File system](../../tutorials/scripting/filesystem.md).

The application should open in a new window and display the text "Hello World".

*[image not included]*

Close the window or press `F8` (`Cmd + .` on macOS) to quit the running scene.

> **See also**
> See [Game embedding](../../tutorials/editor/game_embedding.md) for more information about the Game window that appears
> when running the project.

## Setting the main scene

To run our test scene, we used the `Run Current Scene` button. Another button
next to it, `Run Project`, allows you to set and run the project's
**main scene**. You can also press `F5` (`Cmd + B` on macOS) to do so.

*[image not included]*

> **Note**
> Running the project's *main scene* is distinct from running the
>
> *current scene*. If you encounter unexpected behavior, check
> to ensure you are running the correct scene.

A popup window appears and invites you to select the main scene.

*[image not included]*

Click the `Select` button, and in the file dialog that appears, double
click on `label.tscn`.

*[image not included]*

The demo should run again. Moving forward, every time you run the project, Godot
will use this scene as a starting point.

> **Note**
> The editor saves the main scene's path in a project.godot file in your
>
> project's directory. While you can edit this text file directly to
> change project settings, you can also use the `Project > Project Settings`
> window to do so. For more information, see [Project Settings](../../tutorials/editor/project_settings.md).

In the next part, we will discuss another key concept in games and in Godot:
creating instances of a scene.
