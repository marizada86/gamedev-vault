---
title: "EditorTranslationParserPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editortranslationparserplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editortranslationparserplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editortranslationparserplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7592e4980d358162502e472ed8e4f709f22a0be9f5a4555220c48dfc90f84e5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorTranslationParserPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plugin for adding custom parsers to extract strings that are to be translated from custom files (.csv, .json etc.).

## Description

**EditorTranslationParserPlugin** is invoked when a file is being parsed to extract strings that require translation. To define the parsing and string extraction logic, override the [_parse_file()](class_editortranslationparserplugin.md) method in script.

The return value should be an [Array](class_array.md) of [PackedStringArray](class_packedstringarray.md)s, one for each extracted translatable string. Each entry should contain `[msgid, msgctxt, msgid_plural, comment, source_line]`, where all except `msgid` are optional. Empty strings will be ignored.

The extracted strings will be written into a translation template file selected by user under "Template Generation" in "Localization" tab in "Project Settings" menu.

Below shows an example of a custom parser that extracts strings from a CSV file to write into a template.

```gdscript
@tool
extends EditorTranslationParserPlugin

func _parse_file(path):
    var ret: Array[PackedStringArray] = []
    var file = FileAccess.open(path, FileAccess.READ)
    var text = file.get_as_text()
    var split_strs = text.split(",", false)
    for s in split_strs:
        ret.append(PackedStringArray([s]))
        #print("Extracted string: " + s)

    return ret

func _get_recognized_extensions():
    return ["csv"]
```

```csharp
using Godot;

[Tool]
public partial class CustomParser : EditorTranslationParserPlugin
{
    public override Godot.Collections.Array<string[]> _ParseFile(string path)
    {
        Godot.Collections.Array<string[]> ret;
        using var file = FileAccess.Open(path, FileAccess.ModeFlags.Read);
        string text = file.GetAsText();
        string[] splitStrs = text.Split(",", allowEmpty: false);
        foreach (string s in splitStrs)
        {
            ret.Add([s]);
            //GD.Print($"Extracted string: {s}");
        }
        return ret;
    }

    public override string[] _GetRecognizedExtensions()
    {
        return ["csv"];
    }
}
```

To add a translatable string associated with a context, plural, comment, or source line:

```gdscript
# This will add a message with msgid "Test 1", msgctxt "context", msgid_plural "test 1 plurals", comment "test 1 comment", and source line "7".
ret.append(PackedStringArray(["Test 1", "context", "test 1 plurals", "test 1 comment", "7"]))
# This will add a message with msgid "A test without context" and msgid_plural "plurals".
ret.append(PackedStringArray(["A test without context", "", "plurals"]))
# This will add a message with msgid "Only with context" and msgctxt "a friendly context".
ret.append(PackedStringArray(["Only with context", "a friendly context"]))
```

```csharp
// This will add a message with msgid "Test 1", msgctxt "context", msgid_plural "test 1 plurals", comment "test 1 comment", and source line "7".
ret.Add(["Test 1", "context", "test 1 plurals", "test 1 comment", "7"]);
// This will add a message with msgid "A test without context" and msgid_plural "plurals".
ret.Add(["A test without context", "", "plurals"]);
// This will add a message with msgid "Only with context" and msgctxt "a friendly context".
ret.Add(["Only with context", "a friendly context"]);
```

**Note:** If you override parsing logic for standard script types (GDScript, C#, etc.), it would be better to load the `path` argument using [ResourceLoader.load()](class_resourceloader.md). This is because built-in scripts are loaded as [Resource](class_resource.md) type, not [FileAccess](class_fileaccess.md) type. For example:

```gdscript
func _parse_file(path):
    var res = ResourceLoader.load(path, "Script")
    var text = res.source_code
    # Parsing logic.

func _get_recognized_extensions():
    return ["gd"]
```

```csharp
public override Godot.Collections.Array<string[]> _ParseFile(string path)
{
    var res = ResourceLoader.Load<Script>(path, "Script");
    string text = res.SourceCode;
    // Parsing logic.
}

public override string[] _GetRecognizedExtensions()
{
    return ["gd"];
}
```

Alternatively, the plugin can directly modify the final list of strings, by implementing [_customize_strings()](class_editortranslationparserplugin.md).

To use **EditorTranslationParserPlugin**, register it using the [EditorPlugin.add_translation_parser_plugin()](class_editorplugin.md) method first.

## Methods

| [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] | [_customize_strings](class_editortranslationparserplugin.md)(strings\: [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\]) \|virtual\| \|const\| |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [_get_recognized_extensions](class_editortranslationparserplugin.md)() \|virtual\| \|const\| |
| [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] | [_parse_file](class_editortranslationparserplugin.md)(path\: [String](class_string.md)) \|virtual\| |

----

## Method Descriptions

[Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] **_customize_strings**(strings\: [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\]) |virtual| |const| [🔗](class_editortranslationparserplugin.md)

Called after parsing all files. You can modify the `strings` array to add or remove entries from the final list of strings, then return it after modifications. Each entry is a [PackedStringArray](class_packedstringarray.md) like explained in the **EditorTranslationParserPlugin**'s description.

```
@tool
extends EditorTranslationParserPlugin

func _customize_strings(strings):
    # Add new string.
    strings.append(["Test 1", "context", "test 1 plurals", "test 1 comment"])

    # Remove all strings that begin with $.
    strings = strings.filter(func(s): return not s[0].begins_with("$"))

    return strings
```

----

[PackedStringArray](class_packedstringarray.md) **_get_recognized_extensions**() |virtual| |const| [🔗](class_editortranslationparserplugin.md)

Gets the list of file extensions to associate with this parser, e.g. `["csv"]`.

----

[Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] **_parse_file**(path\: [String](class_string.md)) |virtual| [🔗](class_editortranslationparserplugin.md)

Override this method to define a custom parsing logic to extract the translatable strings.
