---
title: "C# global classes"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/c_sharp/c_sharp_global_classes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/c_sharp/c_sharp_global_classes.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/c_sharp/c_sharp_global_classes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d2928ddfc020e1ef33797521bb42de36a6a23b2aeb1478352e1f0bf178040d7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# C# global classes

Global classes (also known as named scripts) are types registered in Godot's
editor so they can be used more conveniently.
[In GDScript](../gdscript/gdscript_basics.md), this is achieved
using the `class_name` keyword at the top of a script. This page describes how
to achieve the same effect in C#.

- Global classes show up in the *Add Node* and *Create Resource* dialogs.
- If an [exported property](c_sharp_exports.md) is a global class, the
  inspector restricts assignment, allowing only instances of that global class
  or any derived classes.

Global classes are registered with the `[GlobalClass]` attribute.

```csharp
using Godot;

[GlobalClass]
public partial class MyNode : Node
{
}
```

> **Warning**
> The file name must match the class name in **case-sensitive** fashion.
> For example, a global class named "MyNode" must have a file name of
> `MyNode.cs`, not `myNode.cs`.

The `MyNode` type will be registered as a global class with the same name as the type's name.

*[image not included]*

The *Select a Node* window for the `MyNode` exported property filters the list
of nodes in the scene to match the assignment restriction.

```csharp
public partial class Main : Node
{
    [Export]
    public MyNode MyNode { get; set; }
}
```

*[image not included]*

If a custom type isn't registered as a global class, the assignment is
restricted to the Godot type the custom type is based on. For example, inspector
assignments to an export of the type `MySimpleSprite2D` are restricted to
`Sprite2D` and derived types.

```csharp
public partial class MySimpleSprite2D : Sprite2D
{
}
```

When combined with the `[GlobalClass]` attribute, the `[Icon]` attribute
allows providing a path to an icon to show when the class is displayed in the
editor.

```csharp
using Godot;

[GlobalClass, Icon("res://Stats/StatsIcon.svg")]
public partial class Stats : Resource
{
    [Export]
    public int Strength { get; set; }

    [Export]
    public int Defense { get; set; }

    [Export]
    public int Speed { get; set; }
}
```

*[image not included]*

The `Stats` class is a custom resource registered as a global class. [Exporting properties](c_sharp_exports.md) of the
type `Stats` will only allow instances of this resource type to be assigned, and the inspector
will let you create and load instances of this type easily.

*[image not included]*

*[image not included]*

> **Warning**
> The Godot editor will hide these custom classes with names that begin with the prefix
> "Editor" in the "Create New Node" or "Create New Scene" dialog windows. The classes
> are available for instantiation at runtime via their class names, but are
> automatically hidden by the editor windows along with the built-in editor nodes used
> by the Godot editor.
