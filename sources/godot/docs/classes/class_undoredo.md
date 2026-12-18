---
title: "UndoRedo"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_undoredo.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_undoredo.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_undoredo.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d354b6fe52b8fefa9b139e427b8260e9f6fe087e72ba2229f315909a03fa1f49
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UndoRedo

**Inherits:** [Object](class_object.md)

Provides a high-level interface for implementing undo and redo operations.

## Description

UndoRedo works by registering methods and property changes inside "actions". You can create an action, then provide ways to do and undo this action using function calls and property changes, then commit the action.

When an action is committed, all of the `do_*` methods will run. If the [undo()](class_undoredo.md) method is used, the `undo_*` methods will run. If the [redo()](class_undoredo.md) method is used, once again, all of the `do_*` methods will run.

Here's an example on how to add an action:

```gdscript
var undo_redo = UndoRedo.new()

func do_something():
    pass # Put your code here.

func undo_something():
    pass # Put here the code that reverts what's done by "do_something()".

func _on_my_button_pressed():
    var node = get_node("MyNode2D")
    undo_redo.create_action("Move the node")
    undo_redo.add_do_method(do_something)
    undo_redo.add_undo_method(undo_something)
    undo_redo.add_do_property(node, "position", Vector2(100, 100))
    undo_redo.add_undo_property(node, "position", node.position)
    undo_redo.commit_action()
```

```csharp
private UndoRedo _undoRedo;

public override void _Ready()
{
    _undoRedo = new UndoRedo();
}

public void DoSomething()
{
    // Put your code here.
}

public void UndoSomething()
{
    // Put here the code that reverts what's done by "DoSomething()".
}

private void OnMyButtonPressed()
{
    var node = GetNode<Node2D>("MyNode2D");
    _undoRedo.CreateAction("Move the node");
    _undoRedo.AddDoMethod(new Callable(this, MethodName.DoSomething));
    _undoRedo.AddUndoMethod(new Callable(this, MethodName.UndoSomething));
    _undoRedo.AddDoProperty(node, "position", new Vector2(100, 100));
    _undoRedo.AddUndoProperty(node, "position", node.Position);
    _undoRedo.CommitAction();
}
```

Before calling any of the `add_(un)do_*` methods, you need to first call [create_action()](class_undoredo.md). Afterwards you need to call [commit_action()](class_undoredo.md).

If you don't need to register a method, you can leave [add_do_method()](class_undoredo.md) and [add_undo_method()](class_undoredo.md) out; the same goes for properties. You can also register more than one method/property.

If you are making an [EditorPlugin](class_editorplugin.md) and want to integrate into the editor's undo history, use [EditorUndoRedoManager](class_editorundoredomanager.md) instead.

If you are registering multiple properties/method which depend on one another, be aware that by default undo operation are called in the same order they have been added. Therefore instead of grouping do operation with their undo operations it is better to group do on one side and undo on the other as shown below.

```gdscript
undo_redo.create_action("Add object")

# DO
undo_redo.add_do_method(_create_object)
undo_redo.add_do_method(_add_object_to_singleton)

# UNDO
undo_redo.add_undo_method(_remove_object_from_singleton)
undo_redo.add_undo_method(_destroy_that_object)

undo_redo.commit_action()
```

```csharp
_undo_redo.CreateAction("Add object");

// DO
_undo_redo.AddDoMethod(new Callable(this, MethodName.CreateObject));
_undo_redo.AddDoMethod(new Callable(this, MethodName.AddObjectToSingleton));

// UNDO
_undo_redo.AddUndoMethod(new Callable(this, MethodName.RemoveObjectFromSingleton));
_undo_redo.AddUndoMethod(new Callable(this, MethodName.DestroyThatObject));

_undo_redo.CommitAction();
```

## Properties

| [int](class_int.md) | [max_steps](class_undoredo.md) | `0` |
| --- | --- | --- |

## Methods

| \|void\| | [add_do_method](class_undoredo.md)(callable\: [Callable](class_callable.md)) |
| --- | --- |
| \|void\| | [add_do_property](class_undoredo.md)(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [add_do_reference](class_undoredo.md)(object\: [Object](class_object.md)) |
| \|void\| | [add_undo_method](class_undoredo.md)(callable\: [Callable](class_callable.md)) |
| \|void\| | [add_undo_property](class_undoredo.md)(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [add_undo_reference](class_undoredo.md)(object\: [Object](class_object.md)) |
| \|void\| | [clear_history](class_undoredo.md)(increase_version\: [bool](class_bool.md) = true) |
| \|void\| | [commit_action](class_undoredo.md)(execute\: [bool](class_bool.md) = true) |
| \|void\| | [create_action](class_undoredo.md)(name\: [String](class_string.md), merge_mode\: [MergeMode](class_undoredo.md) = 0, backward_undo_ops\: [bool](class_bool.md) = false) |
| \|void\| | [end_force_keep_in_merge_ends](class_undoredo.md)() |
| [String](class_string.md) | [get_action_name](class_undoredo.md)(id\: [int](class_int.md)) |
| [int](class_int.md) | [get_current_action](class_undoredo.md)() |
| [String](class_string.md) | [get_current_action_name](class_undoredo.md)() \|const\| |
| [int](class_int.md) | [get_history_count](class_undoredo.md)() |
| [int](class_int.md) | [get_version](class_undoredo.md)() \|const\| |
| [bool](class_bool.md) | [has_redo](class_undoredo.md)() \|const\| |
| [bool](class_bool.md) | [has_undo](class_undoredo.md)() \|const\| |
| [bool](class_bool.md) | [is_committing_action](class_undoredo.md)() \|const\| |
| [bool](class_bool.md) | [redo](class_undoredo.md)() |
| \|void\| | [start_force_keep_in_merge_ends](class_undoredo.md)() |
| [bool](class_bool.md) | [undo](class_undoredo.md)() |

----

## Signals

**version_changed**() [🔗](class_undoredo.md)

Called when [undo()](class_undoredo.md) or [redo()](class_undoredo.md) was called.

----

## Enumerations

enum **MergeMode**: [🔗](class_undoredo.md)

[MergeMode](class_undoredo.md) **MERGE_DISABLE** = `0`

Makes "do"/"undo" operations stay in separate actions.

[MergeMode](class_undoredo.md) **MERGE_ENDS** = `1`

Merges this action with the previous one if they have the same name. Keeps only the first action's "undo" operations and the last action's "do" operations. Useful for sequential changes to a single value.

[MergeMode](class_undoredo.md) **MERGE_ALL** = `2`

Merges this action with the previous one if they have the same name.

----

## Property Descriptions

[int](class_int.md) **max_steps** = `0` [🔗](class_undoredo.md)

- |void| **set_max_steps**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_steps**()

The maximum number of steps that can be stored in the undo/redo history. If the number of stored steps exceeds this limit, older steps are removed from history and can no longer be reached by calling [undo()](class_undoredo.md). A value of `0` or lower means no limit.

----

## Method Descriptions

|void| **add_do_method**(callable\: [Callable](class_callable.md)) [🔗](class_undoredo.md)

Register a [Callable](class_callable.md) that will be called when the action is committed.

----

|void| **add_do_property**(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_undoredo.md)

Register a `property` that would change its value to `value` when the action is committed.

----

|void| **add_do_reference**(object\: [Object](class_object.md)) [🔗](class_undoredo.md)

Register a reference to an object that will be erased if the "do" history is deleted. This is useful for objects added by the "do" action and removed by the "undo" action.

When the "do" history is deleted, if the object is a [RefCounted](class_refcounted.md), it will be unreferenced. Otherwise, it will be freed. Do not use for resources.

```
var node = Node2D.new()
undo_redo.create_action("Add node")
undo_redo.add_do_method(add_child.bind(node))
undo_redo.add_do_reference(node)
undo_redo.add_undo_method(remove_child.bind(node))
undo_redo.commit_action()
```

----

|void| **add_undo_method**(callable\: [Callable](class_callable.md)) [🔗](class_undoredo.md)

Register a [Callable](class_callable.md) that will be called when the action is undone.

----

|void| **add_undo_property**(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_undoredo.md)

Register a `property` that would change its value to `value` when the action is undone.

----

|void| **add_undo_reference**(object\: [Object](class_object.md)) [🔗](class_undoredo.md)

Register a reference to an object that will be erased if the "undo" history is deleted. This is useful for objects added by the "undo" action and removed by the "do" action.

When the "undo" history is deleted, if the object is a [RefCounted](class_refcounted.md), it will be unreferenced. Otherwise, it will be freed. Do not use for resources.

```
var node = $Node2D
undo_redo.create_action("Remove node")
undo_redo.add_do_method(remove_child.bind(node))
undo_redo.add_undo_method(add_child.bind(node))
undo_redo.add_undo_reference(node)
undo_redo.commit_action()
```

----

|void| **clear_history**(increase_version\: [bool](class_bool.md) = true) [🔗](class_undoredo.md)

Clear the undo/redo history and associated references.

Passing `false` to `increase_version` will prevent the version number from increasing when the history is cleared.

----

|void| **commit_action**(execute\: [bool](class_bool.md) = true) [🔗](class_undoredo.md)

Commit the action. If `execute` is `true` (which it is by default), all "do" methods/properties are called/set when this function is called.

----

|void| **create_action**(name\: [String](class_string.md), merge_mode\: [MergeMode](class_undoredo.md) = 0, backward_undo_ops\: [bool](class_bool.md) = false) [🔗](class_undoredo.md)

Create a new action. After this is called, do all your calls to [add_do_method()](class_undoredo.md), [add_undo_method()](class_undoredo.md), [add_do_property()](class_undoredo.md), and [add_undo_property()](class_undoredo.md), then commit the action with [commit_action()](class_undoredo.md).

The way actions are merged is dictated by `merge_mode`.

The way undo operation are ordered in actions is dictated by `backward_undo_ops`. When `backward_undo_ops` is `false` undo option are ordered in the same order they were added. Which means the first operation to be added will be the first to be undone.

----

|void| **end_force_keep_in_merge_ends**() [🔗](class_undoredo.md)

Stops marking operations as to be processed even if the action gets merged with another in the [MERGE_ENDS](class_undoredo.md) mode. See [start_force_keep_in_merge_ends()](class_undoredo.md).

----

[String](class_string.md) **get_action_name**(id\: [int](class_int.md)) [🔗](class_undoredo.md)

Gets the action name from its index.

----

[int](class_int.md) **get_current_action**() [🔗](class_undoredo.md)

Gets the index of the current action.

----

[String](class_string.md) **get_current_action_name**() |const| [🔗](class_undoredo.md)

Gets the name of the current action, equivalent to `get_action_name(get_current_action())`.

----

[int](class_int.md) **get_history_count**() [🔗](class_undoredo.md)

Returns how many elements are in the history.

----

[int](class_int.md) **get_version**() |const| [🔗](class_undoredo.md)

Gets the version. Every time a new action is committed, the **UndoRedo**'s version number is increased automatically.

This is useful mostly to check if something changed from a saved version. The initial version is `1`.

----

[bool](class_bool.md) **has_redo**() |const| [🔗](class_undoredo.md)

Returns `true` if a "redo" action is available.

----

[bool](class_bool.md) **has_undo**() |const| [🔗](class_undoredo.md)

Returns `true` if an "undo" action is available.

----

[bool](class_bool.md) **is_committing_action**() |const| [🔗](class_undoredo.md)

Returns `true` if the **UndoRedo** is currently committing the action, i.e. running its "do" method or property change (see [commit_action()](class_undoredo.md)).

----

[bool](class_bool.md) **redo**() [🔗](class_undoredo.md)

Redo the last action. Returns `false` if there was no action to redo.

----

|void| **start_force_keep_in_merge_ends**() [🔗](class_undoredo.md)

Marks the next "do" and "undo" operations to be processed even if the action gets merged with another in the [MERGE_ENDS](class_undoredo.md) mode. Return to normal operation using [end_force_keep_in_merge_ends()](class_undoredo.md).

----

[bool](class_bool.md) **undo**() [🔗](class_undoredo.md)

Undo the last action. Returns `false` if there was no action to undo.
