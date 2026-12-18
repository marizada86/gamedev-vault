---
title: "Dictionary"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_dictionary.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_dictionary.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_dictionary.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7250d53925f0d0a60dddd0b8bb05c0dd71d7ee78c103632e31198b66235d25c6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Dictionary

A built-in data structure that holds key-value pairs.

## Description

Dictionaries are associative containers that contain values referenced by unique keys. Dictionaries will preserve the insertion order when adding new entries. In other programming languages, this data structure is often referred to as a hash map or an associative array.

You can define a dictionary by placing a comma-separated list of `key: value` pairs inside curly braces `{}`.

Creating a dictionary:

```gdscript
var my_dict = {} # Creates an empty dictionary.

var dict_variable_key = "Another key name"
var dict_variable_value = "value2"
var another_dict = {
    "Some key name": "value1",
    dict_variable_key: dict_variable_value,
}

var points_dict = { "White": 50, "Yellow": 75, "Orange": 100 }

# Alternative Lua-style syntax.
# Doesn't require quotes around keys, but only string constants can be used as key names.
# Additionally, key names must start with a letter or an underscore.
# Here, `some_key` is a string literal, not a variable!
another_dict = {
    some_key = 42,
}
```

```csharp
var myDict = new Godot.Collections.Dictionary(); // Creates an empty dictionary.
var pointsDict = new Godot.Collections.Dictionary
{
    { "White", 50 },
    { "Yellow", 75 },
    { "Orange", 100 },
};
```

You can access a dictionary's value by referencing its corresponding key. In the above example, `points_dict["White"]` will return `50`. You can also write `points_dict.White`, which is equivalent. However, you'll have to use the bracket syntax if the key you're accessing the dictionary with isn't a fixed string (such as a number or variable).

```gdscript
@export_enum("White", "Yellow", "Orange") var my_color: String
var points_dict = { "White": 50, "Yellow": 75, "Orange": 100 }
func _ready():
    # We can't use dot syntax here as `my_color` is a variable.
    var points = points_dict[my_color]
```

```csharp
[Export(PropertyHint.Enum, "White,Yellow,Orange")]
public string MyColor { get; set; }
private Godot.Collections.Dictionary _pointsDict = new Godot.Collections.Dictionary
{
    { "White", 50 },
    { "Yellow", 75 },
    { "Orange", 100 },
};

public override void _Ready()
{
    int points = (int)_pointsDict[MyColor];
}
```

In the above code, `points` will be assigned the value that is paired with the appropriate color selected in `my_color`.

Dictionaries can contain more complex data:

```gdscript
var my_dict = {
    "First Array": [1, 2, 3, 4] # Assigns an Array to a String key.
}
```

```csharp
var myDict = new Godot.Collections.Dictionary
{
    { "First Array", new Godot.Collections.Array { 1, 2, 3, 4 } }
};
```

To add a key to an existing dictionary, access it like an existing key and assign to it:

```gdscript
var points_dict = { "White": 50, "Yellow": 75, "Orange": 100 }
points_dict["Blue"] = 150 # Add "Blue" as a key and assign 150 as its value.
```

```csharp
var pointsDict = new Godot.Collections.Dictionary
{
    { "White", 50 },
    { "Yellow", 75 },
    { "Orange", 100 },
};
pointsDict["Blue"] = 150; // Add "Blue" as a key and assign 150 as its value.
```

Finally, untyped dictionaries can contain different types of keys and values in the same dictionary:

```gdscript
# This is a valid dictionary.
# To access the string "Nested value" below, use `my_dict.sub_dict.sub_key` or `my_dict["sub_dict"]["sub_key"]`.
# Indexing styles can be mixed and matched depending on your needs.
var my_dict = {
    "String Key": 5,
    4: [1, 2, 3],
    7: "Hello",
    "sub_dict": { "sub_key": "Nested value" },
}
```

```csharp
// This is a valid dictionary.
// To access the string "Nested value" below, use `((Godot.Collections.Dictionary)myDict["sub_dict"])["sub_key"]`.
var myDict = new Godot.Collections.Dictionary {
    { "String Key", 5 },
    { 4, new Godot.Collections.Array { 1, 2, 3 } },
    { 7, "Hello" },
    { "sub_dict", new Godot.Collections.Dictionary { { "sub_key", "Nested value" } } },
};
```

The keys of a dictionary can be iterated with the `for` keyword:

```gdscript
var groceries = { "Orange": 20, "Apple": 2, "Banana": 4 }
for fruit in groceries:
    var amount = groceries[fruit]
```

```csharp
var groceries = new Godot.Collections.Dictionary { { "Orange", 20 }, { "Apple", 2 }, { "Banana", 4 } };
foreach (var (fruit, amount) in groceries)
{
    // `fruit` is the key, `amount` is the value.
}
```

To enforce a certain type for keys and values, you can create a *typed dictionary*. Typed dictionaries can only contain keys and values of the given types, or that inherit from the given classes:

```gdscript
# Creates a typed dictionary with String keys and int values.
# Attempting to use any other type for keys or values will result in an error.
var typed_dict: Dictionary[String, int] = {
    "some_key": 1,
    "some_other_key": 2,
}

# Creates a typed dictionary with String keys and values of any type.
# Attempting to use any other type for keys will result in an error.
var typed_dict_key_only: Dictionary[String, Variant] = {
    "some_key": 12.34,
    "some_other_key": "string",
}
```

```csharp
// Creates a typed dictionary with String keys and int values.
// Attempting to use any other type for keys or values will result in an error.
var typedDict = new Godot.Collections.Dictionary<String, int> {
    {"some_key", 1},
    {"some_other_key", 2},
};

// Creates a typed dictionary with String keys and values of any type.
// Attempting to use any other type for keys will result in an error.
var typedDictKeyOnly = new Godot.Collections.Dictionary<String, Variant> {
    {"some_key", 12.34},
    {"some_other_key", "string"},
};
```

**Note:** Dictionaries are always passed by reference. To get a copy of a dictionary which can be modified independently of the original dictionary, use [duplicate()](class_dictionary.md).

**Note:** Erasing elements while iterating over dictionaries is **not** supported and will result in unpredictable behavior.

**Note:** In a boolean context, a dictionary will evaluate to `false` if it's empty (`{}`). Otherwise, a dictionary will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [GDScript basics: Dictionary](../tutorials/scripting/gdscript/gdscript_basics.html#dictionary)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

- [Operating System Testing Demo](https://store.godotengine.org/asset/godot-foundation/operating-system-testing-demo/)

## Constructors

| [Dictionary](class_dictionary.md) | [Dictionary](class_dictionary.md)() |
| --- | --- |
| [Dictionary](class_dictionary.md) | [Dictionary](class_dictionary.md)(base\: [Dictionary](class_dictionary.md), key_type\: [int](class_int.md), key_class_name\: [StringName](class_stringname.md), key_script\: [Variant](class_variant.md), value_type\: [int](class_int.md), value_class_name\: [StringName](class_stringname.md), value_script\: [Variant](class_variant.md)) |
| [Dictionary](class_dictionary.md) | [Dictionary](class_dictionary.md)(from\: [Dictionary](class_dictionary.md)) |

## Methods

| \|void\| | [assign](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md)) |
| --- | --- |
| \|void\| | [clear](class_dictionary.md)() |
| [Dictionary](class_dictionary.md) | [duplicate](class_dictionary.md)(deep\: [bool](class_bool.md) = false) \|const\| |
| [Dictionary](class_dictionary.md) | [duplicate_deep](class_dictionary.md)(deep_subresources_mode\: [int](class_int.md) = 1) \|const\| |
| [bool](class_bool.md) | [erase](class_dictionary.md)(key\: [Variant](class_variant.md)) |
| [Variant](class_variant.md) | [find_key](class_dictionary.md)(value\: [Variant](class_variant.md)) \|const\| |
| [Variant](class_variant.md) | [get](class_dictionary.md)(key\: [Variant](class_variant.md), default\: [Variant](class_variant.md) = null) \|const\| |
| [Variant](class_variant.md) | [get_or_add](class_dictionary.md)(key\: [Variant](class_variant.md), default\: [Variant](class_variant.md) = null) |
| [int](class_int.md) | [get_typed_key_builtin](class_dictionary.md)() \|const\| |
| [StringName](class_stringname.md) | [get_typed_key_class_name](class_dictionary.md)() \|const\| |
| [Variant](class_variant.md) | [get_typed_key_script](class_dictionary.md)() \|const\| |
| [int](class_int.md) | [get_typed_value_builtin](class_dictionary.md)() \|const\| |
| [StringName](class_stringname.md) | [get_typed_value_class_name](class_dictionary.md)() \|const\| |
| [Variant](class_variant.md) | [get_typed_value_script](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [has](class_dictionary.md)(key\: [Variant](class_variant.md)) \|const\| |
| [bool](class_bool.md) | [has_all](class_dictionary.md)(keys\: [Array](class_array.md)) \|const\| |
| [int](class_int.md) | [hash](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [is_empty](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [is_read_only](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [is_same_typed](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md)) \|const\| |
| [bool](class_bool.md) | [is_same_typed_key](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md)) \|const\| |
| [bool](class_bool.md) | [is_same_typed_value](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md)) \|const\| |
| [bool](class_bool.md) | [is_typed](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [is_typed_key](class_dictionary.md)() \|const\| |
| [bool](class_bool.md) | [is_typed_value](class_dictionary.md)() \|const\| |
| [Array](class_array.md) | [keys](class_dictionary.md)() \|const\| |
| \|void\| | [make_read_only](class_dictionary.md)() |
| \|void\| | [merge](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md), overwrite\: [bool](class_bool.md) = false) |
| [Dictionary](class_dictionary.md) | [merged](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md), overwrite\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [recursive_equal](class_dictionary.md)(dictionary\: [Dictionary](class_dictionary.md), recursion_count\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [set](class_dictionary.md)(key\: [Variant](class_variant.md), value\: [Variant](class_variant.md)) |
| [int](class_int.md) | [size](class_dictionary.md)() \|const\| |
| \|void\| | [sort](class_dictionary.md)() |
| [Array](class_array.md) | [values](class_dictionary.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_dictionary.md)(right\: [Dictionary](class_dictionary.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator ==](class_dictionary.md)(right\: [Dictionary](class_dictionary.md)) |
| [Variant](class_variant.md) | [operator []](class_dictionary.md)(key\: [Variant](class_variant.md)) |

----

## Constructor Descriptions

[Dictionary](class_dictionary.md) **Dictionary**() [🔗](class_dictionary.md)

Constructs an empty **Dictionary**.

----

[Dictionary](class_dictionary.md) **Dictionary**(base\: [Dictionary](class_dictionary.md), key_type\: [int](class_int.md), key_class_name\: [StringName](class_stringname.md), key_script\: [Variant](class_variant.md), value_type\: [int](class_int.md), value_class_name\: [StringName](class_stringname.md), value_script\: [Variant](class_variant.md))

Creates a typed dictionary from the `base` dictionary. A typed dictionary can only contain keys and values of the given types, or that inherit from the given classes, as described by this constructor's parameters.

----

[Dictionary](class_dictionary.md) **Dictionary**(from\: [Dictionary](class_dictionary.md))

Returns the same dictionary as `from`. If you need a copy of the dictionary, use [duplicate()](class_dictionary.md).

----

## Method Descriptions

|void| **assign**(dictionary\: [Dictionary](class_dictionary.md)) [🔗](class_dictionary.md)

Assigns elements of another `dictionary` into the dictionary. Resizes the dictionary to match `dictionary`. Performs type conversions if the dictionary is typed.

----

|void| **clear**() [🔗](class_dictionary.md)

Clears the dictionary, removing all entries from it.

----

[Dictionary](class_dictionary.md) **duplicate**(deep\: [bool](class_bool.md) = false) |const| [🔗](class_dictionary.md)

Returns a new copy of the dictionary.

By default, a **shallow** copy is returned: all nested [Array](class_array.md), **Dictionary**, and [Resource](class_resource.md) keys and values are shared with the original dictionary. Modifying any of those in one dictionary will also affect them in the other.

If `deep` is `true`, a **deep** copy is returned: all nested arrays and dictionaries are also duplicated (recursively). Any [Resource](class_resource.md) is still shared with the original dictionary, though.

----

[Dictionary](class_dictionary.md) **duplicate_deep**(deep_subresources_mode\: [int](class_int.md) = 1) |const| [🔗](class_dictionary.md)

Duplicates this dictionary, deeply, like [duplicate()](class_dictionary.md) when passing `true`, with extra control over how subresources are handled.

`deep_subresources_mode` must be one of the values from [DeepDuplicateMode](class_resource.md). By default, only internal resources will be duplicated (recursively).

----

[bool](class_bool.md) **erase**(key\: [Variant](class_variant.md)) [🔗](class_dictionary.md)

Removes the dictionary entry by key, if it exists. Returns `true` if the given `key` existed in the dictionary, otherwise `false`.

**Note:** Do not erase entries while iterating over the dictionary. You can iterate over the [keys()](class_dictionary.md) array instead.

----

[Variant](class_variant.md) **find_key**(value\: [Variant](class_variant.md)) |const| [🔗](class_dictionary.md)

Finds and returns the first key whose associated value is equal to `value`, or `null` if it is not found.

**Note:** `null` is also a valid key. If inside the dictionary, [find_key()](class_dictionary.md) may give misleading results.

----

[Variant](class_variant.md) **get**(key\: [Variant](class_variant.md), default\: [Variant](class_variant.md) = null) |const| [🔗](class_dictionary.md)

Returns the corresponding value for the given `key` in the dictionary. If the `key` does not exist, returns `default`, or `null` if the parameter is omitted.

**Note:** If the `default` argument is computationally expensive or has unwanted side effects, consider using the [has()](class_dictionary.md) method instead:

```
# Always calls `expensive_function()`.
dict.get("key", expensive_function())
# Calls `expensive_function()` only if the key does not exist.
dict.get("key") if dict.has("key") else expensive_function()
```

----

[Variant](class_variant.md) **get_or_add**(key\: [Variant](class_variant.md), default\: [Variant](class_variant.md) = null) [🔗](class_dictionary.md)

Gets a value and ensures the key is set. If the `key` exists in the dictionary, this behaves like [get()](class_dictionary.md). Otherwise, the `default` value is inserted into the dictionary and returned.

----

[int](class_int.md) **get_typed_key_builtin**() |const| [🔗](class_dictionary.md)

Returns the built-in [Variant](class_variant.md) type of the typed dictionary's keys as a [Variant.Type](class_@globalscope.md) constant. If the keys are not typed, returns [@GlobalScope.TYPE_NIL](class_@globalscope.md). See also [is_typed_key()](class_dictionary.md).

----

[StringName](class_stringname.md) **get_typed_key_class_name**() |const| [🔗](class_dictionary.md)

Returns the **built-in** class name of the typed dictionary's keys, if the built-in [Variant](class_variant.md) type is [@GlobalScope.TYPE_OBJECT](class_@globalscope.md). Otherwise, returns an empty [StringName](class_stringname.md). See also [is_typed_key()](class_dictionary.md) and [Object.get_class()](class_object.md).

----

[Variant](class_variant.md) **get_typed_key_script**() |const| [🔗](class_dictionary.md)

Returns the [Script](class_script.md) instance associated with this typed dictionary's keys, or `null` if it does not exist. See also [is_typed_key()](class_dictionary.md).

----

[int](class_int.md) **get_typed_value_builtin**() |const| [🔗](class_dictionary.md)

Returns the built-in [Variant](class_variant.md) type of the typed dictionary's values as a [Variant.Type](class_@globalscope.md) constant. If the values are not typed, returns [@GlobalScope.TYPE_NIL](class_@globalscope.md). See also [is_typed_value()](class_dictionary.md).

----

[StringName](class_stringname.md) **get_typed_value_class_name**() |const| [🔗](class_dictionary.md)

Returns the **built-in** class name of the typed dictionary's values, if the built-in [Variant](class_variant.md) type is [@GlobalScope.TYPE_OBJECT](class_@globalscope.md). Otherwise, returns an empty [StringName](class_stringname.md). See also [is_typed_value()](class_dictionary.md) and [Object.get_class()](class_object.md).

----

[Variant](class_variant.md) **get_typed_value_script**() |const| [🔗](class_dictionary.md)

Returns the [Script](class_script.md) instance associated with this typed dictionary's values, or `null` if it does not exist. See also [is_typed_value()](class_dictionary.md).

----

[bool](class_bool.md) **has**(key\: [Variant](class_variant.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary contains an entry with the given `key`.

```gdscript
var my_dict = {
    "Godot" : 4,
    210 : null,
}

print(my_dict.has("Godot")) # Prints true
print(my_dict.has(210))     # Prints true
print(my_dict.has(4))       # Prints false
```

```csharp
var myDict = new Godot.Collections.Dictionary
{
    { "Godot", 4 },
    { 210, default },
};

GD.Print(myDict.ContainsKey("Godot")); // Prints True
GD.Print(myDict.ContainsKey(210));     // Prints True
GD.Print(myDict.ContainsKey(4));       // Prints False
```

In GDScript, this is equivalent to the `in` operator:

```
if "Godot" in { "Godot": 4 }:
    print("The key is here!") # Will be printed.
```

**Note:** This method returns `true` as long as the `key` exists, even if its corresponding value is `null`.

----

[bool](class_bool.md) **has_all**(keys\: [Array](class_array.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary contains all keys in the given `keys` array.

```
var data = { "width": 10, "height": 20 }
data.has_all(["height", "width"]) # Returns true
```

----

[int](class_int.md) **hash**() |const| [🔗](class_dictionary.md)

Returns a hashed 32-bit integer value representing the dictionary contents.

```gdscript
var dict1 = { "A": 10, "B": 2 }
var dict2 = { "A": 10, "B": 2 }

print(dict1.hash() == dict2.hash()) # Prints true
```

```csharp
var dict1 = new Godot.Collections.Dictionary { { "A", 10 }, { "B", 2 } };
var dict2 = new Godot.Collections.Dictionary { { "A", 10 }, { "B", 2 } };

// Godot.Collections.Dictionary has no Hash() method. Use GD.Hash() instead.
GD.Print(GD.Hash(dict1) == GD.Hash(dict2)); // Prints True
```

**Note:** Dictionaries with the same entries but in a different order will not have the same hash.

**Note:** Dictionaries with equal hash values are *not* guaranteed to be the same, because of hash collisions. On the contrary, dictionaries with different hash values are guaranteed to be different.

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary is empty (its size is `0`). See also [size()](class_dictionary.md).

----

[bool](class_bool.md) **is_read_only**() |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary is read-only. See [make_read_only()](class_dictionary.md). Dictionaries are automatically read-only if declared with `const` keyword.

----

[bool](class_bool.md) **is_same_typed**(dictionary\: [Dictionary](class_dictionary.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary is typed the same as `dictionary`.

----

[bool](class_bool.md) **is_same_typed_key**(dictionary\: [Dictionary](class_dictionary.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary's keys are typed the same as `dictionary`'s keys.

----

[bool](class_bool.md) **is_same_typed_value**(dictionary\: [Dictionary](class_dictionary.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary's values are typed the same as `dictionary`'s values.

----

[bool](class_bool.md) **is_typed**() |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary is typed. Typed dictionaries can only store keys/values of their associated type and provide type safety for the `[]` operator. Methods of typed dictionary still return [Variant](class_variant.md).

----

[bool](class_bool.md) **is_typed_key**() |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary's keys are typed.

----

[bool](class_bool.md) **is_typed_value**() |const| [🔗](class_dictionary.md)

Returns `true` if the dictionary's values are typed.

----

[Array](class_array.md) **keys**() |const| [🔗](class_dictionary.md)

Returns the list of keys in the dictionary.

----

|void| **make_read_only**() [🔗](class_dictionary.md)

Makes the dictionary read-only, i.e. disables modification of the dictionary's contents. Does not apply to nested content, e.g. content of nested dictionaries.

----

|void| **merge**(dictionary\: [Dictionary](class_dictionary.md), overwrite\: [bool](class_bool.md) = false) [🔗](class_dictionary.md)

Adds entries from `dictionary` to this dictionary. By default, duplicate keys are not copied over, unless `overwrite` is `true`.

```gdscript
var dict = { "item": "sword", "quantity": 2 }
var other_dict = { "quantity": 15, "color": "silver" }

# Overwriting of existing keys is disabled by default.
dict.merge(other_dict)
print(dict)  # { "item": "sword", "quantity": 2, "color": "silver" }

# With overwriting of existing keys enabled.
dict.merge(other_dict, true)
print(dict)  # { "item": "sword", "quantity": 15, "color": "silver" }
```

```csharp
var dict = new Godot.Collections.Dictionary
{
    ["item"] = "sword",
    ["quantity"] = 2,
};

var otherDict = new Godot.Collections.Dictionary
{
    ["quantity"] = 15,
    ["color"] = "silver",
};

// Overwriting of existing keys is disabled by default.
dict.Merge(otherDict);
GD.Print(dict); // { "item": "sword", "quantity": 2, "color": "silver" }

// With overwriting of existing keys enabled.
dict.Merge(otherDict, true);
GD.Print(dict); // { "item": "sword", "quantity": 15, "color": "silver" }
```

**Note:** [merge()](class_dictionary.md) is *not* recursive. Nested dictionaries are considered as keys that can be overwritten or not depending on the value of `overwrite`, but they will never be merged together.

----

[Dictionary](class_dictionary.md) **merged**(dictionary\: [Dictionary](class_dictionary.md), overwrite\: [bool](class_bool.md) = false) |const| [🔗](class_dictionary.md)

Returns a copy of this dictionary merged with the other `dictionary`. By default, duplicate keys are not copied over, unless `overwrite` is `true`. See also [merge()](class_dictionary.md).

This method is useful for quickly making dictionaries with default values:

```
var base = { "fruit": "apple", "vegetable": "potato" }
var extra = { "fruit": "orange", "dressing": "vinegar" }
# Prints { "fruit": "orange", "vegetable": "potato", "dressing": "vinegar" }
print(extra.merged(base))
# Prints { "fruit": "apple", "vegetable": "potato", "dressing": "vinegar" }
print(extra.merged(base, true))
```

----

[bool](class_bool.md) **recursive_equal**(dictionary\: [Dictionary](class_dictionary.md), recursion_count\: [int](class_int.md)) |const| [🔗](class_dictionary.md)

Returns `true` if the two dictionaries contain the same keys and values, inner **Dictionary** and [Array](class_array.md) keys and values are compared recursively.

----

[bool](class_bool.md) **set**(key\: [Variant](class_variant.md), value\: [Variant](class_variant.md)) [🔗](class_dictionary.md)

Sets the value of the element at the given `key` to the given `value`. Returns `true` if the value is set successfully. Fails and returns `false` if the dictionary is read-only, or if `key` and `value` don't match the dictionary's types. This is the same as using the `[]` operator (`dict[key] = value`).

----

[int](class_int.md) **size**() |const| [🔗](class_dictionary.md)

Returns the number of entries in the dictionary. Empty dictionaries (`{ }`) always return `0`. See also [is_empty()](class_dictionary.md).

----

|void| **sort**() [🔗](class_dictionary.md)

Sorts the dictionary in ascending order, by key. The final order is dependent on the "less than" (`<`) comparison between keys.

```gdscript
var numbers = { "c": 2, "a": 0, "b": 1 }
numbers.sort()
print(numbers) # Prints { "a": 0, "b": 1, "c": 2 }
```

This method ensures that the dictionary's entries are ordered consistently when [keys()](class_dictionary.md) or [values()](class_dictionary.md) are called, or when the dictionary needs to be converted to a string through [@GlobalScope.str()](class_@globalscope.md) or [JSON.stringify()](class_json.md).

----

[Array](class_array.md) **values**() |const| [🔗](class_dictionary.md)

Returns the list of values in this dictionary.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Dictionary](class_dictionary.md)) [🔗](class_dictionary.md)

Returns `true` if the two dictionaries do not contain the same keys and values.

----

[bool](class_bool.md) **operator ==**(right\: [Dictionary](class_dictionary.md)) [🔗](class_dictionary.md)

Returns `true` if the two dictionaries contain the same keys and values. The order of the entries does not matter.

**Note:** In C#, by convention, this operator compares by **reference**. If you need to compare by value, iterate over both dictionaries.

----

[Variant](class_variant.md) **operator []**(key\: [Variant](class_variant.md)) [🔗](class_dictionary.md)

Returns the corresponding value for the given `key` in the dictionary. If the entry does not exist, fails and returns `null`. For safe access, use [get()](class_dictionary.md) or [has()](class_dictionary.md).
