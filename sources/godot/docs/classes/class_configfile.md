---
title: "ConfigFile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_configfile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_configfile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_configfile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55737235410937bcba2ce3f74ab69bdeee3d51e0cc5e7621ab9a13c8ba6cf9b7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConfigFile

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Helper class to handle INI-style files.

## Description

This helper class can be used to store [Variant](class_variant.md) values on the filesystem using INI-style formatting. The stored values are identified by a section and a key:

```text
[section]
some_key=42
string_example="Hello World3D!"
a_vector=Vector3(1, 0, 2)
```

The stored data can be saved to or parsed from a file, though ConfigFile objects can also be used directly without accessing the filesystem.

The following example shows how to create a simple **ConfigFile** and save it on disc:

```gdscript
# Create new ConfigFile object.
var config = ConfigFile.new()

# Store some values.
config.set_value("Player1", "player_name", "Steve")
config.set_value("Player1", "best_score", 10)
config.set_value("Player2", "player_name", "V3geta")
config.set_value("Player2", "best_score", 9001)

# Save it to a file (overwrite if already exists).
config.save("user://scores.cfg")
```

```csharp
// Create new ConfigFile object.
var config = new ConfigFile();

// Store some values.
config.SetValue("Player1", "player_name", "Steve");
config.SetValue("Player1", "best_score", 10);
config.SetValue("Player2", "player_name", "V3geta");
config.SetValue("Player2", "best_score", 9001);

// Save it to a file (overwrite if already exists).
config.Save("user://scores.cfg");
```

This example shows how the above file could be loaded:

```gdscript
var score_data = {}
var config = ConfigFile.new()

# Load data from a file.
var err = config.load("user://scores.cfg")

# If the file didn't load, ignore it.
if err != OK:
    return

# Iterate over all sections.
for player in config.get_sections():
    # Fetch the data for each section.
    var player_name = config.get_value(player, "player_name")
    var player_score = config.get_value(player, "best_score")
    score_data[player_name] = player_score
```

```csharp
var score_data = new Godot.Collections.Dictionary();
var config = new ConfigFile();

// Load data from a file.
Error err = config.Load("user://scores.cfg");

// If the file didn't load, ignore it.
if (err != Error.Ok)
{
    return;
}

// Iterate over all sections.
foreach (String player in config.GetSections())
{
    // Fetch the data for each section.
    var player_name = (String)config.GetValue(player, "player_name");
    var player_score = (int)config.GetValue(player, "best_score");
    score_data[player_name] = player_score;
}
```

Any operation that mutates the ConfigFile such as [set_value()](class_configfile.md), [clear()](class_configfile.md), or [erase_section()](class_configfile.md), only changes what is loaded in memory. If you want to write the change to a file, you have to save the changes with [save()](class_configfile.md), [save_encrypted()](class_configfile.md), or [save_encrypted_pass()](class_configfile.md).

Keep in mind that section and property names can't contain spaces. Anything after a space will be ignored on save and on load.

ConfigFiles can also contain manually written comment lines starting with a semicolon (`;`). Those lines will be ignored when parsing the file. Note that comments will be lost when saving the ConfigFile. This can still be useful for dedicated server configuration files, which are typically never overwritten without explicit user action.

**Note:** The file extension given to a ConfigFile does not have any impact on its formatting or behavior. By convention, the `.cfg` extension is used here, but any other extension such as `.ini` is also valid. Since neither `.cfg` nor `.ini` are standardized, Godot's ConfigFile formatting may differ from files written by other programs.

## Methods

| \|void\| | [clear](class_configfile.md)() |
| --- | --- |
| [String](class_string.md) | [encode_to_text](class_configfile.md)() \|const\| |
| \|void\| | [erase_section](class_configfile.md)(section\: [String](class_string.md)) |
| \|void\| | [erase_section_key](class_configfile.md)(section\: [String](class_string.md), key\: [String](class_string.md)) |
| [PackedStringArray](class_packedstringarray.md) | [get_section_keys](class_configfile.md)(section\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_sections](class_configfile.md)() \|const\| |
| [Variant](class_variant.md) | [get_value](class_configfile.md)(section\: [String](class_string.md), key\: [String](class_string.md), default\: [Variant](class_variant.md) = null) \|const\| |
| [bool](class_bool.md) | [has_section](class_configfile.md)(section\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_section_key](class_configfile.md)(section\: [String](class_string.md), key\: [String](class_string.md)) \|const\| |
| [Error](class_@globalscope.md) | [load](class_configfile.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [load_encrypted](class_configfile.md)(path\: [String](class_string.md), key\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_encrypted_pass](class_configfile.md)(path\: [String](class_string.md), password\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [parse](class_configfile.md)(data\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [save](class_configfile.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [save_encrypted](class_configfile.md)(path\: [String](class_string.md), key\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [save_encrypted_pass](class_configfile.md)(path\: [String](class_string.md), password\: [String](class_string.md)) |
| \|void\| | [set_value](class_configfile.md)(section\: [String](class_string.md), key\: [String](class_string.md), value\: [Variant](class_variant.md)) |

----

## Method Descriptions

|void| **clear**() [🔗](class_configfile.md)

Removes the entire contents of the config.

----

[String](class_string.md) **encode_to_text**() |const| [🔗](class_configfile.md)

Obtain the text version of this config file (the same text that would be written to a file).

----

|void| **erase_section**(section\: [String](class_string.md)) [🔗](class_configfile.md)

Deletes the specified section along with all the key-value pairs inside. Raises an error if the section does not exist.

----

|void| **erase_section_key**(section\: [String](class_string.md), key\: [String](class_string.md)) [🔗](class_configfile.md)

Deletes the specified key in a section. Raises an error if either the section or the key do not exist.

----

[PackedStringArray](class_packedstringarray.md) **get_section_keys**(section\: [String](class_string.md)) |const| [🔗](class_configfile.md)

Returns an array of all defined key identifiers in the specified section. Raises an error and returns an empty array if the section does not exist.

----

[PackedStringArray](class_packedstringarray.md) **get_sections**() |const| [🔗](class_configfile.md)

Returns an array of all defined section identifiers.

----

[Variant](class_variant.md) **get_value**(section\: [String](class_string.md), key\: [String](class_string.md), default\: [Variant](class_variant.md) = null) |const| [🔗](class_configfile.md)

Returns the current value for the specified section and key. If either the section or the key do not exist, the method returns the fallback `default` value. If `default` is not specified or set to `null`, an error is also raised.

----

[bool](class_bool.md) **has_section**(section\: [String](class_string.md)) |const| [🔗](class_configfile.md)

Returns `true` if the specified section exists.

----

[bool](class_bool.md) **has_section_key**(section\: [String](class_string.md), key\: [String](class_string.md)) |const| [🔗](class_configfile.md)

Returns `true` if the specified section-key pair exists.

----

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_configfile.md)

Loads the config file specified as a parameter. The file's contents are parsed and loaded in the **ConfigFile** object which the method was called on.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **load_encrypted**(path\: [String](class_string.md), key\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_configfile.md)

Loads the encrypted config file specified as a parameter, using the provided `key` to decrypt it. The file's contents are parsed and loaded in the **ConfigFile** object which the method was called on.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **load_encrypted_pass**(path\: [String](class_string.md), password\: [String](class_string.md)) [🔗](class_configfile.md)

Loads the encrypted config file specified as a parameter, using the provided `password` to decrypt it. The file's contents are parsed and loaded in the **ConfigFile** object which the method was called on.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **parse**(data\: [String](class_string.md)) [🔗](class_configfile.md)

Parses the passed string as the contents of a config file. The string is parsed and loaded in the ConfigFile object which the method was called on.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **save**(path\: [String](class_string.md)) [🔗](class_configfile.md)

Saves the contents of the **ConfigFile** object to the file specified as a parameter. The output file uses an INI-style structure.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **save_encrypted**(path\: [String](class_string.md), key\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_configfile.md)

Saves the contents of the **ConfigFile** object to the AES-256 encrypted file specified as a parameter, using the provided `key` to encrypt it. The output file uses an INI-style structure.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

[Error](class_@globalscope.md) **save_encrypted_pass**(path\: [String](class_string.md), password\: [String](class_string.md)) [🔗](class_configfile.md)

Saves the contents of the **ConfigFile** object to the AES-256 encrypted file specified as a parameter, using the provided `password` to encrypt it. The output file uses an INI-style structure.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the other [Error](class_@globalscope.md) values if the operation failed.

----

|void| **set_value**(section\: [String](class_string.md), key\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_configfile.md)

Assigns a value to the specified key of the specified section. If either the section or the key do not exist, they are created. Passing a `null` value deletes the specified key if it exists, and deletes the section if it ends up empty once the key has been removed.
