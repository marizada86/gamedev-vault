---
title: "PackedScene"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedscene.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedscene.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedscene.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b450d887af0b85a4632ca8c4ec7ee31ba5f05414dffed663f19ae67767dff8d7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedScene

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An abstraction of a serialized scene.

## Description

A simplified interface to a scene file. Provides access to operations and checks that can be performed on the scene resource itself.

Can be used to save a node to a file. When saving, the node as well as all the nodes it owns get saved (see [Node.owner](class_node.md) property).

**Note:** The node doesn't need to own itself.

**Example:** Load a saved scene:

```gdscript
# Use load() instead of preload() if the path isn't known at compile-time.
var scene = preload("res://scene.tscn").instantiate()
# Add the node as a child of the node the script is attached to.
add_child(scene)
```

```csharp
// C# has no preload, so you have to always use ResourceLoader.Load<PackedScene>().
var scene = ResourceLoader.Load<PackedScene>("res://scene.tscn").Instantiate();
// Add the node as a child of the node the script is attached to.
AddChild(scene);
```

**Example:** Save a node with different owners. The following example creates 3 objects: [Node2D](class_node2d.md) (`node`), [RigidBody2D](class_rigidbody2d.md) (`body`) and [CollisionObject2D](class_collisionobject2d.md) (`collision`). `collision` is a child of `body` which is a child of `node`. Only `body` is owned by `node` and [pack()](class_packedscene.md) will therefore only save those two nodes, but not `collision`.

```gdscript
# Create the objects.
var node = Node2D.new()
var body = RigidBody2D.new()
var collision = CollisionShape2D.new()

# Create the object hierarchy.
body.add_child(collision)
node.add_child(body)

# Change owner of `body`, but not of `collision`.
body.owner = node
var scene = PackedScene.new()

# Only `node` and `body` are now packed.
var result = scene.pack(node)
if result == OK:
    var error = ResourceSaver.save(scene, "res://path/name.tscn")  # Or "user://..."
    if error != OK:
        push_error("An error occurred while saving the scene to disk.")
```

```csharp
// Create the objects.
var node = new Node2D();
var body = new RigidBody2D();
var collision = new CollisionShape2D();

// Create the object hierarchy.
body.AddChild(collision);
node.AddChild(body);

// Change owner of `body`, but not of `collision`.
body.Owner = node;
var scene = new PackedScene();

// Only `node` and `body` are now packed.
Error result = scene.Pack(node);
if (result == Error.Ok)
{
    Error error = ResourceSaver.Save(scene, "res://path/name.tscn"); // Or "user://..."
    if (error != Error.Ok)
    {
        GD.PushError("An error occurred while saving the scene to disk.");
    }
}
```

## Tutorials

- [2D Role Playing Game (RPG) Demo](https://store.godotengine.org/asset/godot-foundation/role-playing-game-demo/)

## Methods

| [bool](class_bool.md) | [can_instantiate](class_packedscene.md)() \|const\| |
| --- | --- |
| [SceneState](class_scenestate.md) | [get_state](class_packedscene.md)() \|const\| |
| [Node](class_node.md) | [instantiate](class_packedscene.md)(edit_state\: [GenEditState](class_packedscene.md) = 0) \|const\| |
| [Error](class_@globalscope.md) | [pack](class_packedscene.md)(path\: [Node](class_node.md)) |

----

## Enumerations

enum **GenEditState**: [🔗](class_packedscene.md)

[GenEditState](class_packedscene.md) **GEN_EDIT_STATE_DISABLED** = `0`

If passed to [instantiate()](class_packedscene.md), blocks edits to the scene state.

[GenEditState](class_packedscene.md) **GEN_EDIT_STATE_INSTANCE** = `1`

If passed to [instantiate()](class_packedscene.md), provides local scene resources to the local scene.

**Note:** Only available in editor builds.

[GenEditState](class_packedscene.md) **GEN_EDIT_STATE_MAIN** = `2`

If passed to [instantiate()](class_packedscene.md), provides local scene resources to the local scene. Only the main scene should receive the main edit state.

**Note:** Only available in editor builds.

[GenEditState](class_packedscene.md) **GEN_EDIT_STATE_MAIN_INHERITED** = `3`

It's similar to [GEN_EDIT_STATE_MAIN](class_packedscene.md), but for the case where the scene is being instantiated to be the base of another one.

**Note:** Only available in editor builds.

----

## Method Descriptions

[bool](class_bool.md) **can_instantiate**() |const| [🔗](class_packedscene.md)

Returns `true` if the scene file has nodes.

----

[SceneState](class_scenestate.md) **get_state**() |const| [🔗](class_packedscene.md)

Returns the [SceneState](class_scenestate.md) representing the scene file contents.

----

[Node](class_node.md) **instantiate**(edit_state\: [GenEditState](class_packedscene.md) = 0) |const| [🔗](class_packedscene.md)

Instantiates the scene's node hierarchy. Triggers child scene instantiation(s). Triggers a [Node.NOTIFICATION_SCENE_INSTANTIATED](class_node.md) notification on the root node.

----

[Error](class_@globalscope.md) **pack**(path\: [Node](class_node.md)) [🔗](class_packedscene.md)

Packs the `path` node, and all owned sub-nodes, into this **PackedScene**. Any existing data will be cleared. See [Node.owner](class_node.md).
