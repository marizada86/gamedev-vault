---
title: "ClassDB"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_classdb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_classdb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_classdb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f63d91343fcf8024cf67317f226b3872a83c5008d7036f7f071a20eac160aa6b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ClassDB

**Inherits:** [Object](class_object.md)

A class information repository.

## Description

Provides access to metadata stored for every available engine class.

**Note:** Script-defined classes with `class_name` are not part of **ClassDB**, so they will not return reflection data such as a method or property list. However, [GDExtension](class_gdextension.md)-defined classes *are* part of **ClassDB**, so they will return reflection data.

## Methods

| [bool](class_bool.md) | [can_instantiate](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| [Variant](class_variant.md) | [class_call_static](class_classdb.md)(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [bool](class_bool.md) | [class_exists](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [APIType](class_classdb.md) | [class_get_api_type](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [class_get_enum_constants](class_classdb.md)(class\: [StringName](class_stringname.md), enum\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [class_get_enum_list](class_classdb.md)(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [class_get_integer_constant](class_classdb.md)(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) \|const\| |
| [StringName](class_stringname.md) | [class_get_integer_constant_enum](class_classdb.md)(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [class_get_integer_constant_list](class_classdb.md)(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [class_get_method_argument_count](class_classdb.md)(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [class_get_method_list](class_classdb.md)(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [Variant](class_variant.md) | [class_get_property](class_classdb.md)(object\: [Object](class_object.md), property\: [StringName](class_stringname.md)) \|const\| |
| [Variant](class_variant.md) | [class_get_property_default_value](class_classdb.md)(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) \|const\| |
| [StringName](class_stringname.md) | [class_get_property_getter](class_classdb.md)(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [class_get_property_list](class_classdb.md)(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [StringName](class_stringname.md) | [class_get_property_setter](class_classdb.md)(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) |
| [Dictionary](class_dictionary.md) | [class_get_signal](class_classdb.md)(class\: [StringName](class_stringname.md), signal\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [class_get_signal_list](class_classdb.md)(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [class_has_enum](class_classdb.md)(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [class_has_integer_constant](class_classdb.md)(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [class_has_method](class_classdb.md)(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [class_has_signal](class_classdb.md)(class\: [StringName](class_stringname.md), signal\: [StringName](class_stringname.md)) \|const\| |
| [Error](class_@globalscope.md) | [class_set_property](class_classdb.md)(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_class_list](class_classdb.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_inheriters_from_class](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [StringName](class_stringname.md) | [get_parent_class](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [Variant](class_variant.md) | [instantiate](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_class_enabled](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_class_enum_bitfield](class_classdb.md)(class\: [StringName](class_stringname.md), enum\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_class_exposed](class_classdb.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_parent_class](class_classdb.md)(class\: [StringName](class_stringname.md), inherits\: [StringName](class_stringname.md)) \|const\| |

----

## Enumerations

enum **APIType**: [🔗](class_classdb.md)

[APIType](class_classdb.md) **API_CORE** = `0`

Native Core class type.

[APIType](class_classdb.md) **API_EDITOR** = `1`

Native Editor class type.

[APIType](class_classdb.md) **API_EXTENSION** = `2`

GDExtension class type.

[APIType](class_classdb.md) **API_EDITOR_EXTENSION** = `3`

GDExtension Editor class type.

[APIType](class_classdb.md) **API_NONE** = `4`

Unknown class type.

----

## Method Descriptions

[bool](class_bool.md) **can_instantiate**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns `true` if objects can be instantiated from the specified `class`, otherwise returns `false`.

----

[Variant](class_variant.md) **class_call_static**(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_classdb.md)

Calls a static method on a class.

----

[bool](class_bool.md) **class_exists**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether the specified `class` is available or not.

----

[APIType](class_classdb.md) **class_get_api_type**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the API type of the specified `class`.

----

[PackedStringArray](class_packedstringarray.md) **class_get_enum_constants**(class\: [StringName](class_stringname.md), enum\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with all the keys in `enum` of `class` or its ancestry.

----

[PackedStringArray](class_packedstringarray.md) **class_get_enum_list**(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with all the enums of `class` or its ancestry.

----

[int](class_int.md) **class_get_integer_constant**(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the value of the integer constant `name` of `class` or its ancestry. Always returns 0 when the constant could not be found.

----

[StringName](class_stringname.md) **class_get_integer_constant_enum**(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns which enum the integer constant `name` of `class` or its ancestry belongs to.

----

[PackedStringArray](class_packedstringarray.md) **class_get_integer_constant_list**(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with the names all the integer constants of `class` or its ancestry.

----

[int](class_int.md) **class_get_method_argument_count**(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns the number of arguments of the method `method` of `class` or its ancestry if `no_inheritance` is `false`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **class_get_method_list**(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with all the methods of `class` or its ancestry if `no_inheritance` is `false`. Every element of the array is a [Dictionary](class_dictionary.md) with the following keys: `args`, `default_args`, `flags`, `id`, `name`, `return: (class_name, hint, hint_string, name, type, usage)`.

**Note:** In exported release builds the debug info is not available, so the returned dictionaries will contain only method names.

----

[Variant](class_variant.md) **class_get_property**(object\: [Object](class_object.md), property\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the value of `property` of `object` or its ancestry.

----

[Variant](class_variant.md) **class_get_property_default_value**(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the default value of `property` of `class` or its ancestor classes.

----

[StringName](class_stringname.md) **class_get_property_getter**(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) [🔗](class_classdb.md)

Returns the getter method name of `property` of `class`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **class_get_property_list**(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with all the properties of `class` or its ancestry if `no_inheritance` is `false`.

----

[StringName](class_stringname.md) **class_get_property_setter**(class\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) [🔗](class_classdb.md)

Returns the setter method name of `property` of `class`.

----

[Dictionary](class_dictionary.md) **class_get_signal**(class\: [StringName](class_stringname.md), signal\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the `signal` data of `class` or its ancestry. The returned value is a [Dictionary](class_dictionary.md) with the following keys: `args`, `default_args`, `flags`, `id`, `name`, `return: (class_name, hint, hint_string, name, type, usage)`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **class_get_signal_list**(class\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns an array with all the signals of `class` or its ancestry if `no_inheritance` is `false`. Every element of the array is a [Dictionary](class_dictionary.md) as described in [class_get_signal()](class_classdb.md).

----

[bool](class_bool.md) **class_has_enum**(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns whether `class` or its ancestry has an enum called `name` or not.

----

[bool](class_bool.md) **class_has_integer_constant**(class\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether `class` or its ancestry has an integer constant called `name` or not.

----

[bool](class_bool.md) **class_has_method**(class\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns whether `class` (or its ancestry if `no_inheritance` is `false`) has a method called `method` or not.

----

[bool](class_bool.md) **class_has_signal**(class\: [StringName](class_stringname.md), signal\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether `class` or its ancestry has a signal called `signal` or not.

----

[Error](class_@globalscope.md) **class_set_property**(object\: [Object](class_object.md), property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |const| [🔗](class_classdb.md)

Sets `property` value of `object` to `value`.

----

[PackedStringArray](class_packedstringarray.md) **get_class_list**() |const| [🔗](class_classdb.md)

Returns the names of all engine classes available.

**Note:** Script-defined classes with `class_name` are not included in this list. Use [ProjectSettings.get_global_class_list()](class_projectsettings.md) to get a list of script-defined classes instead.

----

[PackedStringArray](class_packedstringarray.md) **get_inheriters_from_class**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the names of all engine classes that directly or indirectly inherit from `class`.

----

[StringName](class_stringname.md) **get_parent_class**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns the parent class of `class`.

----

[Variant](class_variant.md) **instantiate**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Creates an instance of `class`.

----

[bool](class_bool.md) **is_class_enabled**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether this `class` is enabled or not.

----

[bool](class_bool.md) **is_class_enum_bitfield**(class\: [StringName](class_stringname.md), enum\: [StringName](class_stringname.md), no_inheritance\: [bool](class_bool.md) = false) |const| [🔗](class_classdb.md)

Returns whether `class` (or its ancestor classes if `no_inheritance` is `false`) has an enum called `enum` that is a bitfield.

----

[bool](class_bool.md) **is_class_exposed**(class\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether this `class` is exposed or not.

Godot uses internal and platform specific classes at run time. **ClassDB** is able to work with those and lists them like any other class. This method can be used to filter them out if your use-case requires it.

----

[bool](class_bool.md) **is_parent_class**(class\: [StringName](class_stringname.md), inherits\: [StringName](class_stringname.md)) |const| [🔗](class_classdb.md)

Returns whether `inherits` is an ancestor of `class` or not.
