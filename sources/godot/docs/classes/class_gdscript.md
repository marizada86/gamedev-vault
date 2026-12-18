---
title: "GDScript"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdscript.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdscript.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdscript.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c001754a902195831821d38d84ed2b2e4d940803b6427838ba65c486289d4f49
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScript

**Inherits:** [Script](class_script.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A script implemented in the GDScript programming language.

## Description

A script implemented in the GDScript programming language, saved with the `.gd` extension. The script extends the functionality of all objects that instantiate it.

Calling [new()](class_gdscript.md) creates a new instance of the script. [Object.set_script()](class_object.md) extends an existing object, if that object's class matches one of the script's base classes.

If you are looking for GDScript's built-in functions, see [@GDScript](class_@gdscript.md) instead.

## Tutorials

- [GDScript documentation index](../tutorials/scripting/gdscript/index.md)

## Methods

| [Variant](class_variant.md) | [new](class_gdscript.md)(...) \|vararg\| |
| --- | --- |

----

## Method Descriptions

[Variant](class_variant.md) **new**(...) |vararg| [🔗](class_gdscript.md)

Returns a new instance of the script.

```
var MyClass = load("myclass.gd")
var instance = MyClass.new()
print(instance.get_script() == MyClass) # Prints true
```
