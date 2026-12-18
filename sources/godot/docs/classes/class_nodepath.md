---
title: "NodePath"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_nodepath.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_nodepath.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_nodepath.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5d3c0f78992832ccf5aa13f74cf243587f21febd26874b65a39d51ff16ac6e9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NodePath

A pre-parsed scene tree path.

## Description

The **NodePath** built-in [Variant](class_variant.md) type represents a path to a node or property in a hierarchy of nodes. It is designed to be efficiently passed into many built-in methods (such as [Node.get_node()](class_node.md), [Object.set_indexed()](class_object.md), [Tween.tween_property()](class_tween.md), etc.) without a hard dependence on the node or property they point to.

A node path is represented as a [String](class_string.md) composed of slash-separated (`/`) node names and colon-separated (`:`) property names (also called "subnames"). Similar to a filesystem path, `".."` and `"."` are special node names. They refer to the parent node and the current node, respectively.

The following examples are paths relative to the current node:

```
^"A"     # Points to the direct child A.
^"A/B"   # Points to A's child B.
^"."     # Points to the current node.
^".."    # Points to the parent node.
^"../C"  # Points to the sibling node C.
^"../.." # Points to the grandparent node.
```

A leading slash means the path is absolute, and begins from the [SceneTree](class_scenetree.md):

```
^"/root"            # Points to the SceneTree's root Window.
^"/root/Title"      # May point to the main scene's root node named "Title".
^"/root/Global"     # May point to an autoloaded node or scene named "Global".
```

Despite their name, node paths may also point to a property:

```
^":position"           # Points to this object's position.
^":position:x"         # Points to this object's position in the x axis.
^"Camera3D:rotation:y" # Points to the child Camera3D and its y rotation.
^"/root:size:x"        # Points to the root Window and its width.
```

In some situations, it's possible to omit the leading `:` when pointing to an object's property. As an example, this is the case with [Object.set_indexed()](class_object.md) and [Tween.tween_property()](class_tween.md), as those methods call [get_as_property_path()](class_nodepath.md) under the hood. However, it's generally recommended to keep the `:` prefix.

Node paths cannot check whether they are valid and may point to nodes or properties that do not exist. Their meaning depends entirely on the context in which they're used.

You usually do not have to worry about the **NodePath** type, as strings are automatically converted to the type when necessary. There are still times when defining node paths is useful. For example, exported **NodePath** properties allow you to easily select any node within the currently edited scene. They are also automatically updated when moving, renaming or deleting nodes in the scene tree editor. See also [@GDScript.@export_node_path](class_@gdscript.md).

See also [StringName](class_stringname.md), which is a similar type designed for optimized strings.

**Note:** In a boolean context, a **NodePath** will evaluate to `false` if it is empty (`NodePath("")`). Otherwise, a **NodePath** will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [2D Role Playing Game (RPG) Demo](https://store.godotengine.org/asset/godot-foundation/role-playing-game-demo/)

## Constructors

| [NodePath](class_nodepath.md) | [NodePath](class_nodepath.md)() |
| --- | --- |
| [NodePath](class_nodepath.md) | [NodePath](class_nodepath.md)(from\: [NodePath](class_nodepath.md)) |
| [NodePath](class_nodepath.md) | [NodePath](class_nodepath.md)(from\: [String](class_string.md)) |

## Methods

| [NodePath](class_nodepath.md) | [get_as_property_path](class_nodepath.md)() \|const\| |
| --- | --- |
| [StringName](class_stringname.md) | [get_concatenated_names](class_nodepath.md)() \|const\| |
| [StringName](class_stringname.md) | [get_concatenated_subnames](class_nodepath.md)() \|const\| |
| [StringName](class_stringname.md) | [get_name](class_nodepath.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_name_count](class_nodepath.md)() \|const\| |
| [StringName](class_stringname.md) | [get_subname](class_nodepath.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_subname_count](class_nodepath.md)() \|const\| |
| [int](class_int.md) | [hash](class_nodepath.md)() \|const\| |
| [bool](class_bool.md) | [is_absolute](class_nodepath.md)() \|const\| |
| [bool](class_bool.md) | [is_empty](class_nodepath.md)() \|const\| |
| [NodePath](class_nodepath.md) | [slice](class_nodepath.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_nodepath.md)(right\: [NodePath](class_nodepath.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator ==](class_nodepath.md)(right\: [NodePath](class_nodepath.md)) |

----

## Constructor Descriptions

[NodePath](class_nodepath.md) **NodePath**() [🔗](class_nodepath.md)

Constructs an empty **NodePath**.

----

[NodePath](class_nodepath.md) **NodePath**(from\: [NodePath](class_nodepath.md))

Constructs a **NodePath** as a copy of the given **NodePath**.

----

[NodePath](class_nodepath.md) **NodePath**(from\: [String](class_string.md))

Constructs a **NodePath** from a [String](class_string.md). The created path is absolute if prefixed with a slash (see [is_absolute()](class_nodepath.md)).

The "subnames" optionally included after the path to the target node can point to properties, and can also be nested.

The following strings can be valid node paths:

```
# Points to the Sprite2D node.
"Level/RigidBody2D/Sprite2D"

# Points to the Sprite2D node and its "texture" resource.
# get_node() would retrieve the Sprite2D, while get_node_and_resource()
# would retrieve both the Sprite2D node and the "texture" resource.
"Level/RigidBody2D/Sprite2D:texture"

# Points to the Sprite2D node and its "position" property.
"Level/RigidBody2D/Sprite2D:position"

# Points to the Sprite2D node and the "x" component of its "position" property.
"Level/RigidBody2D/Sprite2D:position:x"

# Points to the RigidBody2D node as an absolute path beginning from the SceneTree.
"/root/Level/RigidBody2D"
```

**Note:** In GDScript, it's also possible to convert a constant string into a node path by prefixing it with `^`. `^"path/to/node"` is equivalent to `NodePath("path/to/node")`.

----

## Method Descriptions

[NodePath](class_nodepath.md) **get_as_property_path**() |const| [🔗](class_nodepath.md)

Returns a copy of this node path with a colon character (`:`) prefixed, transforming it to a pure property path with no node names (relative to the current node).

```gdscript
# node_path points to the "x" property of the child node named "position".
var node_path = ^"position:x"

# property_path points to the "position" in the "x" axis of this node.
var property_path = node_path.get_as_property_path()
print(property_path) # Prints ":position:x"
```

```csharp
// nodePath points to the "x" property of the child node named "position".
var nodePath = new NodePath("position:x");

// propertyPath points to the "position" in the "x" axis of this node.
NodePath propertyPath = nodePath.GetAsPropertyPath();
GD.Print(propertyPath); // Prints ":position:x"
```

----

[StringName](class_stringname.md) **get_concatenated_names**() |const| [🔗](class_nodepath.md)

Returns all node names concatenated with a slash character (`/`) as a single [StringName](class_stringname.md).

----

[StringName](class_stringname.md) **get_concatenated_subnames**() |const| [🔗](class_nodepath.md)

Returns all property subnames concatenated with a colon character (`:`) as a single [StringName](class_stringname.md).

```gdscript
var node_path = ^"Sprite2D:texture:resource_name"
print(node_path.get_concatenated_subnames()) # Prints "texture:resource_name"
```

```csharp
var nodePath = new NodePath("Sprite2D:texture:resource_name");
GD.Print(nodePath.GetConcatenatedSubnames()); // Prints "texture:resource_name"
```

----

[StringName](class_stringname.md) **get_name**(idx\: [int](class_int.md)) |const| [🔗](class_nodepath.md)

Returns the node name indicated by `idx`, starting from 0. If `idx` is out of bounds, an error is generated. See also [get_subname_count()](class_nodepath.md) and [get_name_count()](class_nodepath.md).

```gdscript
var sprite_path = NodePath("../RigidBody2D/Sprite2D")
print(sprite_path.get_name(0)) # Prints ".."
print(sprite_path.get_name(1)) # Prints "RigidBody2D"
print(sprite_path.get_name(2)) # Prints "Sprite"
```

```csharp
var spritePath = new NodePath("../RigidBody2D/Sprite2D");
GD.Print(spritePath.GetName(0)); // Prints ".."
GD.Print(spritePath.GetName(1)); // Prints "PathFollow2D"
GD.Print(spritePath.GetName(2)); // Prints "Sprite"
```

----

[int](class_int.md) **get_name_count**() |const| [🔗](class_nodepath.md)

Returns the number of node names in the path. Property subnames are not included.

For example, `"../RigidBody2D/Sprite2D:texture"` contains 3 node names.

----

[StringName](class_stringname.md) **get_subname**(idx\: [int](class_int.md)) |const| [🔗](class_nodepath.md)

Returns the property name indicated by `idx`, starting from 0. If `idx` is out of bounds, an error is generated. See also [get_subname_count()](class_nodepath.md).

```gdscript
var path_to_name = NodePath("Sprite2D:texture:resource_name")
print(path_to_name.get_subname(0)) # Prints "texture"
print(path_to_name.get_subname(1)) # Prints "resource_name"
```

```csharp
var pathToName = new NodePath("Sprite2D:texture:resource_name");
GD.Print(pathToName.GetSubname(0)); // Prints "texture"
GD.Print(pathToName.GetSubname(1)); // Prints "resource_name"
```

----

[int](class_int.md) **get_subname_count**() |const| [🔗](class_nodepath.md)

Returns the number of property names ("subnames") in the path. Each subname in the node path is listed after a colon character (`:`).

For example, `"Level/RigidBody2D/Sprite2D:texture:resource_name"` contains 2 subnames.

----

[int](class_int.md) **hash**() |const| [🔗](class_nodepath.md)

Returns the 32-bit hash value representing the node path's contents.

**Note:** Node paths with equal hash values are *not* guaranteed to be the same, as a result of hash collisions. Node paths with different hash values are guaranteed to be different.

----

[bool](class_bool.md) **is_absolute**() |const| [🔗](class_nodepath.md)

Returns `true` if the node path is absolute. Unlike a relative path, an absolute path is represented by a leading slash character (`/`) and always begins from the [SceneTree](class_scenetree.md). It can be used to reliably access nodes from the root node (e.g. `"/root/Global"` if an autoload named "Global" exists).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_nodepath.md)

Returns `true` if the node path has been constructed from an empty [String](class_string.md) (`""`).

----

[NodePath](class_nodepath.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_nodepath.md)

Returns the slice of the **NodePath**, from `begin` (inclusive) to `end` (exclusive), as a new **NodePath**.

The absolute value of `begin` and `end` will be clamped to the sum of [get_name_count()](class_nodepath.md) and [get_subname_count()](class_nodepath.md), so the default value for `end` makes it slice to the end of the **NodePath** by default (i.e. `path.slice(1)` is a shorthand for `path.slice(1, path.get_name_count() + path.get_subname_count())`).

If either `begin` or `end` are negative, they will be relative to the end of the **NodePath** (i.e. `path.slice(0, -2)` is a shorthand for `path.slice(0, path.get_name_count() + path.get_subname_count() - 2)`).

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [NodePath](class_nodepath.md)) [🔗](class_nodepath.md)

Returns `true` if two node paths are not equal.

----

[bool](class_bool.md) **operator ==**(right\: [NodePath](class_nodepath.md)) [🔗](class_nodepath.md)

Returns `true` if two node paths are equal, that is, they are composed of the same node names and subnames in the same order.
