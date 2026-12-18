---
title: "JSON"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_json.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_json.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_json.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0bb6c70a2663fc8d885445f0cc1de4dc651c87a903b6d395387518809b813aa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JSON

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Helper class for creating and parsing JSON data.

## Description

The **JSON** class enables all data types to be converted to and from a JSON string. This is useful for serializing data, e.g. to save to a file or send over the network.

[stringify()](class_json.md) is used to convert any data type into a JSON string.

[parse()](class_json.md) is used to convert any existing JSON data into a [Variant](class_variant.md) that can be used within Godot. If successfully parsed, use [data](class_json.md) to retrieve the [Variant](class_variant.md), and use [@GlobalScope.typeof()](class_@globalscope.md) to check if the Variant's type is what you expect. JSON Objects are converted into a [Dictionary](class_dictionary.md), but JSON data can be used to store [Array](class_array.md)s, numbers, [String](class_string.md)s and even just a boolean.

```
var data_to_send = ["a", "b", "c"]
var json_string = JSON.stringify(data_to_send)
# Save data
# ...
# Retrieve data
var json = JSON.new()
var error = json.parse(json_string)
if error == OK:
    var data_received = json.data
    if typeof(data_received) == TYPE_ARRAY:
        print(data_received) # Prints the array.
    else:
        print("Unexpected data")
else:
    print("JSON Parse Error: ", json.get_error_message(), " in ", json_string, " at line ", json.get_error_line())
```

Alternatively, you can parse strings using the static [parse_string()](class_json.md) method, but it doesn't handle errors.

```
var data = JSON.parse_string(json_string) # Returns null if parsing failed.
```

**Note:** Both parse methods do not fully comply with the JSON specification:

- Trailing commas in arrays or objects are ignored, instead of causing a parser error.

- New line and tab characters are accepted in string literals, and are treated like their corresponding escape sequences `\n` and `\t`.

- Numbers are parsed using [String.to_float()](class_string.md) which is generally more lax than the JSON specification.

- Certain errors, such as invalid Unicode sequences, do not cause a parser error. Instead, the string is cleaned up and an error is logged to the console.

## Properties

| [Variant](class_variant.md) | [data](class_json.md) | `null` |
| --- | --- | --- |

## Methods

| [Variant](class_variant.md) | [from_native](class_json.md)(variant\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) \|static\| |
| --- | --- |
| [int](class_int.md) | [get_error_line](class_json.md)() \|const\| |
| [String](class_string.md) | [get_error_message](class_json.md)() \|const\| |
| [String](class_string.md) | [get_parsed_text](class_json.md)() \|const\| |
| [Error](class_@globalscope.md) | [parse](class_json.md)(json_text\: [String](class_string.md), keep_text\: [bool](class_bool.md) = false) |
| [Variant](class_variant.md) | [parse_string](class_json.md)(json_string\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [stringify](class_json.md)(data\: [Variant](class_variant.md), indent\: [String](class_string.md) = "", sort_keys\: [bool](class_bool.md) = true, full_precision\: [bool](class_bool.md) = false) \|static\| |
| [Variant](class_variant.md) | [to_native](class_json.md)(json\: [Variant](class_variant.md), allow_objects\: [bool](class_bool.md) = false) \|static\| |

----

## Property Descriptions

[Variant](class_variant.md) **data** = `null` [🔗](class_json.md)

- |void| **set_data**(value\: [Variant](class_variant.md))
- [Variant](class_variant.md) **get_data**()

Contains the parsed JSON data in [Variant](class_variant.md) form.

----

## Method Descriptions

[Variant](class_variant.md) **from_native**(variant\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) |static| [🔗](class_json.md)

Converts a native engine type to a JSON-compliant value.

By default, objects are ignored for security reasons, unless `full_objects` is `true`.

You can convert a native value to a JSON string like this:

```
func encode_data(value, full_objects = false):
    return JSON.stringify(JSON.from_native(value, full_objects))
```

----

[int](class_int.md) **get_error_line**() |const| [🔗](class_json.md)

Returns `0` if the last call to [parse()](class_json.md) was successful, or the line number where the parse failed.

----

[String](class_string.md) **get_error_message**() |const| [🔗](class_json.md)

Returns an empty string if the last call to [parse()](class_json.md) was successful, or the error message if it failed.

----

[String](class_string.md) **get_parsed_text**() |const| [🔗](class_json.md)

Return the text parsed by [parse()](class_json.md) (requires passing `keep_text` to [parse()](class_json.md)).

----

[Error](class_@globalscope.md) **parse**(json_text\: [String](class_string.md), keep_text\: [bool](class_bool.md) = false) [🔗](class_json.md)

Attempts to parse the `json_text` provided.

Returns an [Error](class_@globalscope.md). If the parse was successful, it returns [@GlobalScope.OK](class_@globalscope.md) and the result can be retrieved using [data](class_json.md). If unsuccessful, use [get_error_line()](class_json.md) and [get_error_message()](class_json.md) to identify the source of the failure.

Non-static variant of [parse_string()](class_json.md), if you want custom error handling.

The optional `keep_text` argument instructs the parser to keep a copy of the original text. This text can be obtained later by using the [get_parsed_text()](class_json.md) function and is used when saving the resource (instead of generating new text from [data](class_json.md)).

----

[Variant](class_variant.md) **parse_string**(json_string\: [String](class_string.md)) |static| [🔗](class_json.md)

Attempts to parse the `json_string` provided and returns the parsed data. Returns `null` if parse failed.

----

[String](class_string.md) **stringify**(data\: [Variant](class_variant.md), indent\: [String](class_string.md) = "", sort_keys\: [bool](class_bool.md) = true, full_precision\: [bool](class_bool.md) = false) |static| [🔗](class_json.md)

Converts a [Variant](class_variant.md) var to JSON text and returns the result. Useful for serializing data to store or send over the network.

If `sort_keys` is `true`, the keys of any [Dictionary](class_dictionary.md)s are sorted alphabetically when converting to JSON. If `full_precision` is `true`, when stringifying floats, the unreliable digits are stringified in addition to the reliable digits to guarantee exact decoding.

**Note:** The JSON specification does not define integer or float types, but only a *number* type. Therefore, converting a Variant to JSON text will convert all numerical values to [float](class_float.md) types.

The `indent` parameter controls if and how something is indented; its contents will be used where there should be an indent in the output. Even spaces like `"   "` will work. `\t` and `\n` can also be used for a tab indent, or to make a newline for each indent respectively. If set to an empty string, the JSON will be on a single line with no spacing, which allows for smaller file sizes.

**Warning:** Non-finite numbers are not supported in JSON. Any occurrences of [@GDScript.INF](class_@gdscript.md) will be replaced with `1e99999`, and negative [@GDScript.INF](class_@gdscript.md) will be replaced with `-1e99999`, but they will be interpreted correctly as infinity by most JSON parsers. [@GDScript.NAN](class_@gdscript.md) will be replaced with `null`, and it will not be interpreted as NaN in JSON parsers. If you expect non-finite numbers, consider passing your data through [from_native()](class_json.md) first.

**Example output:**

```
## JSON.stringify(my_dictionary, "", false)
{"name":"my_dictionary","version":"1.0.0","entities":[{"name":"entity_0","value":"value_0"},{"name":"entity_1","value":"value_1"}]}

## JSON.stringify(my_dictionary, "\t", false)
{
    "name": "my_dictionary",
    "version": "1.0.0",
    "entities": [
        {
            "name": "entity_0",
            "value": "value_0"
        },
        {
            "name": "entity_1",
            "value": "value_1"
        }
    ]
}

## JSON.stringify(my_dictionary, "...", false)
{
..."name": "my_dictionary",
..."version": "1.0.0",
..."entities": [
......{
........."name": "entity_0",
........."value": "value_0"
......},
......{
........."name": "entity_1",
........."value": "value_1"
......}
...]
}
```

----

[Variant](class_variant.md) **to_native**(json\: [Variant](class_variant.md), allow_objects\: [bool](class_bool.md) = false) |static| [🔗](class_json.md)

Converts a JSON-compliant value that was created with [from_native()](class_json.md) back to native engine types.

By default, objects are ignored for security reasons, unless `allow_objects` is `true`.

You can convert a JSON string back to a native value like this:

```
func decode_data(string, allow_objects = false):
    return JSON.to_native(JSON.parse_string(string), allow_objects)
```
