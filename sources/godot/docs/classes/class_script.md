---
title: "Script"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_script.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_script.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_script.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a466fbc92b5b2c2c178ab03543a40384be49a6e7b506abb3ad255b73bf51b5e9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Script

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CSharpScript](class_csharpscript.md), [GDScript](class_gdscript.md), [ScriptExtension](class_scriptextension.md)

A class stored as a resource.

## Description

A class stored as a resource. A script extends the functionality of all objects that instantiate it.

This is the base class for all scripts and should not be used directly. Trying to create a new script with this class will result in an error.

The `new` method of a script subclass creates a new instance. [Object.set_script()](class_object.md) extends an existing object, if that object's class matches one of the script's base classes.

## Tutorials

- [Scripting documentation index](../tutorials/scripting/index.md)

## Properties

| [String](class_string.md) | [source_code](class_script.md) |
| --- | --- |

## Methods

| [bool](class_bool.md) | [can_instantiate](class_script.md)() \|const\| |
| --- | --- |
| [Script](class_script.md) | [get_base_script](class_script.md)() \|const\| |
| [StringName](class_stringname.md) | [get_global_name](class_script.md)() \|const\| |
| [StringName](class_stringname.md) | [get_instance_base_type](class_script.md)() \|const\| |
| [Variant](class_variant.md) | [get_property_default_value](class_script.md)(property\: [StringName](class_stringname.md)) |
| [Variant](class_variant.md) | [get_rpc_config](class_script.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_script_constant_map](class_script.md)() |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_script_method_list](class_script.md)() |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_script_property_list](class_script.md)() |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_script_signal_list](class_script.md)() |
| [bool](class_bool.md) | [has_script_method](class_script.md)(method_name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_script_signal](class_script.md)(signal_name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_source_code](class_script.md)() \|const\| |
| [bool](class_bool.md) | [instance_has](class_script.md)(base_object\: [Object](class_object.md)) \|const\| |
| [bool](class_bool.md) | [is_abstract](class_script.md)() \|const\| |
| [bool](class_bool.md) | [is_tool](class_script.md)() \|const\| |
| [Error](class_@globalscope.md) | [reload](class_script.md)(keep_state\: [bool](class_bool.md) = false) |

----

## Property Descriptions

[String](class_string.md) **source_code** [🔗](class_script.md)

- |void| **set_source_code**(value\: [String](class_string.md))
- [String](class_string.md) **get_source_code**()

The script source code or an empty string if source code is not available. When set, does not reload the class implementation automatically.

----

## Method Descriptions

[bool](class_bool.md) **can_instantiate**() |const| [🔗](class_script.md)

Returns `true` if the script can be instantiated.

----

[Script](class_script.md) **get_base_script**() |const| [🔗](class_script.md)

Returns the script directly inherited by this script.

----

[StringName](class_stringname.md) **get_global_name**() |const| [🔗](class_script.md)

Returns the class name associated with the script, if there is one. Returns an empty string otherwise.

To give the script a global name, you can use the `class_name` keyword in GDScript and the `[GlobalClass]` attribute in C#.

```gdscript
class_name MyNode
extends Node
```

```csharp
using Godot;

[GlobalClass]
public partial class MyNode : Node
{
}
```

----

[StringName](class_stringname.md) **get_instance_base_type**() |const| [🔗](class_script.md)

Returns the script's base type.

----

[Variant](class_variant.md) **get_property_default_value**(property\: [StringName](class_stringname.md)) [🔗](class_script.md)

Returns the default value of the specified property.

**Note:** In GDScript and C#, this method returns `null` outside of editor builds.

----

[Variant](class_variant.md) **get_rpc_config**() |const| [🔗](class_script.md)

Returns a [Dictionary](class_dictionary.md) mapping method names to their RPC configuration defined by this script.

----

[Dictionary](class_dictionary.md) **get_script_constant_map**() [🔗](class_script.md)

Returns a dictionary containing constant names and their values.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_script_method_list**() [🔗](class_script.md)

Returns the list of methods in this **Script**.

**Note:** The dictionaries returned by this method are formatted identically to those returned by [Object.get_method_list()](class_object.md).

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_script_property_list**() [🔗](class_script.md)

Returns the list of properties in this **Script**.

**Note:** The dictionaries returned by this method are formatted identically to those returned by [Object.get_property_list()](class_object.md).

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_script_signal_list**() [🔗](class_script.md)

Returns the list of signals defined in this **Script**.

**Note:** The dictionaries returned by this method are formatted identically to those returned by [Object.get_signal_list()](class_object.md).

----

[bool](class_bool.md) **has_script_method**(method_name\: [StringName](class_stringname.md)) |const| [🔗](class_script.md)

Returns `true` if the script, or a base class, defines a method with the given name.

----

[bool](class_bool.md) **has_script_signal**(signal_name\: [StringName](class_stringname.md)) |const| [🔗](class_script.md)

Returns `true` if the script, or a base class, defines a signal with the given name.

----

[bool](class_bool.md) **has_source_code**() |const| [🔗](class_script.md)

Returns `true` if the script contains non-empty source code.

**Note:** If a script does not have source code, this does not mean that it is invalid or unusable. For example, a [GDScript](class_gdscript.md) that was exported with binary tokenization has no source code, but still behaves as expected and could be instantiated. This can be checked with [can_instantiate()](class_script.md).

----

[bool](class_bool.md) **instance_has**(base_object\: [Object](class_object.md)) |const| [🔗](class_script.md)

**Deprecated:** Compare this script with [Object.get_script()](class_object.md) instead.

Returns `true` if `base_object` is an instance of this script.

----

[bool](class_bool.md) **is_abstract**() |const| [🔗](class_script.md)

Returns `true` if the script is an abstract script. An abstract script does not have a constructor and cannot be instantiated.

----

[bool](class_bool.md) **is_tool**() |const| [🔗](class_script.md)

Returns `true` if the script is a tool script. A tool script can run in the editor.

----

[Error](class_@globalscope.md) **reload**(keep_state\: [bool](class_bool.md) = false) [🔗](class_script.md)

Reloads the script's class implementation. Returns an error code.
