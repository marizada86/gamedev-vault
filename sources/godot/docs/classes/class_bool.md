---
title: "bool"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bool.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bool.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bool.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09388df0ee93e4ac9929708fe39f37b93ad83fe643a16785d054424e1ba4c6c1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# bool

A built-in boolean type.

## Description

The **bool** is a built-in [Variant](class_variant.md) type that may only store one of two values: `true` or `false`. You can imagine it as a switch that can be either turned on or off, or as a binary digit that can either be 1 or 0.

Booleans can be directly used in `if`, and other conditional statements:

```gdscript
var can_shoot = true
if can_shoot:
    launch_bullet()
```

```csharp
bool canShoot = true;
if (canShoot)
{
    LaunchBullet();
}
```

All comparison operators return booleans (`==`, `>`, `<=`, etc.). As such, it is not necessary to compare booleans themselves. You do not need to add `== true` or `== false`.

Booleans can be combined with the logical operators `and`, `or`, `not` to create complex conditions:

```gdscript
if bullets > 0 and not is_reloading():
    launch_bullet()

if bullets == 0 or is_reloading():
    play_clack_sound()
```

```csharp
if (bullets > 0 && !IsReloading())
{
    LaunchBullet();
}

if (bullets == 0 || IsReloading())
{
    PlayClackSound();
}
```

**Note:** In modern programming languages, logical operators are evaluated in order. All remaining conditions are skipped if their result would have no effect on the final value. This concept is known as [short-circuit evaluation](https://en.wikipedia.org/wiki/Short-circuit_evaluation) and can be useful to avoid evaluating expensive conditions in some performance-critical cases.

**Note:** By convention, built-in methods and properties that return booleans are usually defined as yes-no questions, single adjectives, or similar ([String.is_empty()](class_string.md), [Node.can_process()](class_node.md), [Camera2D.enabled](class_camera2d.md), etc.).

## Constructors

| [bool](class_bool.md) | [bool](class_bool.md)() |
| --- | --- |
| [bool](class_bool.md) | [bool](class_bool.md)(from\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [bool](class_bool.md)(from\: [float](class_float.md)) |
| [bool](class_bool.md) | [bool](class_bool.md)(from\: [int](class_int.md)) |

## Operators

| [bool](class_bool.md) | [operator !=](class_bool.md)(right\: [bool](class_bool.md)) |
| --- | --- |
| [bool](class_bool.md) | `operator \`(right\: [bool](class_bool.md)) |
| [bool](class_bool.md) | `operator \`(right\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [operator ==](class_bool.md)(right\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [operator >](class_bool.md)(right\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [operator >=](class_bool.md)(right\: [bool](class_bool.md)) |

----

## Constructor Descriptions

[bool](class_bool.md) **bool**() [🔗](class_bool.md)

Constructs a **bool** set to `false`.

----

[bool](class_bool.md) **bool**(from\: [bool](class_bool.md))

Constructs a **bool** as a copy of the given **bool**.

----

[bool](class_bool.md) **bool**(from\: [float](class_float.md))

Casts a [float](class_float.md) value to a **bool**. Returns `false` if `from` is equal to `0.0` (including `-0.0`), and `true` for all other values (including [@GDScript.INF](class_@gdscript.md) and [@GDScript.NAN](class_@gdscript.md)).

----

[bool](class_bool.md) **bool**(from\: [int](class_int.md))

Casts an [int](class_int.md) value to a **bool**. Returns `false` if `from` is equal to `0`, and `true` for all other values.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if one **bool** is `true` and the other **bool** is `false`. Equivalent to logical XOR (NEQ).

----

[bool](class_bool.md) **operator <**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if the left **bool** is `false` and `right` is `true`.

----

[bool](class_bool.md) **operator <=**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if the left **bool** is `false`, or if both **bool**s are `true`.

----

[bool](class_bool.md) **operator ==**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if both **bool**s are `true`, or if both **bool**s are `false`. Equivalent to logical XNOR (EQ).

----

[bool](class_bool.md) **operator >**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if the left **bool** is `true` and `right` is `false`.

----

[bool](class_bool.md) **operator >=**(right\: [bool](class_bool.md)) [🔗](class_bool.md)

Returns `true` if the left **bool** is `true`, or if both **bool**s are `false`.
