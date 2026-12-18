---
title: "Groups"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/groups.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/groups.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/groups.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7546507a9a4c955f775b64f732875116524b287616f4d08bd630c7ebdf500285
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Groups

Groups in Godot work like tags in other software. You can add a node to as many
groups as you want. Then, in code, you can use the SceneTree to:

- Get a list of nodes in a group.
- Call a method on all nodes in a group.
- Send a notification to all nodes in a group.

This is a useful feature to organize large scenes and decouple code.

## Managing groups

Groups are created by adding a node to a new group name, and likewise they are
removed by removing all nodes from a given group.

There are two ways to add/remove nodes to groups:

- During design, by using the Groups dock in the editor, or the Groups tab in the Globals dock in project settings.
- During execution, by calling [Node.add_to_group()](../../classes/class_node.md)
  or [Node.remove_from_group()](../../classes/class_node.md).

> **Tip**
> While not strictly required, it's recommended to use the `snake_case` naming
> convention for group names.

### Using the Groups dock

You can create new groups using the Groups dock.

*[image not included]*

Select a node in the Scene dock then click the add button with the + symbol.

*[image not included]*

You should now see the Create New Group modal appear. Write the group name in the field.

You can optionally mark the option "Global", which will make the group visible project-wide,
and able to be reused in any project scene. This will also allow you to give it a description.

When done, press Ok to create it.

*[image not included]*

You should see the new groups appear in the Groups dock under Scene Groups if the Global option was
unmarked, or under Global Groups if that option was marked.

A selected Node from the Scene dock can be added into groups by marking the checkbox on the left side
of the groups in the Groups dock. The node you had selected when creating a new group will be automatically checked.

*[image not included]*

All groups present in the project that were marked as Global, created from any scene, will be visible under Global Groups.

Any other group derived from nodes in the current scene will appear under Scene Groups.

> **Warning**
> The same underlying logic is used for both Global and Scene groups.
>
> Groups with the same name are considered one and the same. This feature is purely organizational.

*[image not included]*

You can manage Global Groups in the Groups tab of the Globals dock, inside Project Settings. There, you will be able to add new
global groups, or change existing groups' names and descriptions.

*[image not included]*

### Using code

You can also manage groups from scripts. The following code adds the node to
which you attach the script to the `guards` group as soon as it enters the
scene tree.

```gdscript
func _ready():
    add_to_group("guards")
```

```csharp
public override void _Ready()
{
    base._Ready();

    AddToGroup("guards");
}
```

Imagine you're creating an infiltration game. When an
enemy spots the player, you want all guards and robots to be on alert.

In the fictional example below, we use `SceneTree.call_group()` to alert all
enemies that the player was spotted.

```gdscript
func _on_player_spotted():
    get_tree().call_group("guards", "enter_alert_mode")
```

```csharp
public void _OnPlayerDiscovered()
{
    GetTree().CallGroup("guards", "enter_alert_mode");
}
```

The above code calls the function `enter_alert_mode` on every member of the
group `guards`.

To get the full list of nodes in the `guards` group as an array, you can call
[SceneTree.get_nodes_in_group()](../../classes/class_scenetree.md):

```gdscript
var guards = get_tree().get_nodes_in_group("guards")
```

```csharp
var guards = GetTree().GetNodesInGroup("guards");
```

The [SceneTree](../../classes/class_scenetree.md) class provides many more useful methods
to interact with scenes, their node hierarchy, and groups. It allows you to
switch scenes easily or reload them, quit the game or pause and unpause it. It
also provides useful signals.
