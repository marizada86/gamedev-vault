---
title: "SyntaxHighlighter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_syntaxhighlighter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_syntaxhighlighter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_syntaxhighlighter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 434dbd6f92fab81ecb1a025fe88b9e457fb93fc01460f39030b29da17c0769bb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SyntaxHighlighter

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CodeHighlighter](class_codehighlighter.md), [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)

Base class for syntax highlighters. Provides syntax highlighting data to a [TextEdit](class_textedit.md).

## Description

Base class for syntax highlighters. Provides syntax highlighting data to a [TextEdit](class_textedit.md). The associated [TextEdit](class_textedit.md) will call into the **SyntaxHighlighter** on an as-needed basis.

**Note:** A **SyntaxHighlighter** instance should not be used across multiple [TextEdit](class_textedit.md) nodes.

## Methods

| \|void\| | [_clear_highlighting_cache](class_syntaxhighlighter.md)() \|virtual\| |
| --- | --- |
| [Dictionary](class_dictionary.md) | [_get_line_syntax_highlighting](class_syntaxhighlighter.md)(line\: [int](class_int.md)) \|virtual\| \|const\| |
| \|void\| | [_update_cache](class_syntaxhighlighter.md)() \|virtual\| |
| \|void\| | [clear_highlighting_cache](class_syntaxhighlighter.md)() |
| [Dictionary](class_dictionary.md) | [get_line_syntax_highlighting](class_syntaxhighlighter.md)(line\: [int](class_int.md)) |
| [TextEdit](class_textedit.md) | [get_text_edit](class_syntaxhighlighter.md)() \|const\| |
| \|void\| | [update_cache](class_syntaxhighlighter.md)() |

----

## Method Descriptions

|void| **_clear_highlighting_cache**() |virtual| [🔗](class_syntaxhighlighter.md)

Virtual method which can be overridden to clear any local caches.

----

[Dictionary](class_dictionary.md) **_get_line_syntax_highlighting**(line\: [int](class_int.md)) |virtual| |const| [🔗](class_syntaxhighlighter.md)

Virtual method which can be overridden to return syntax highlighting data.

See [get_line_syntax_highlighting()](class_syntaxhighlighter.md) for more details.

----

|void| **_update_cache**() |virtual| [🔗](class_syntaxhighlighter.md)

Virtual method which can be overridden to update any local caches.

----

|void| **clear_highlighting_cache**() [🔗](class_syntaxhighlighter.md)

Clears all cached syntax highlighting data.

Then calls overridable method [_clear_highlighting_cache()](class_syntaxhighlighter.md).

----

[Dictionary](class_dictionary.md) **get_line_syntax_highlighting**(line\: [int](class_int.md)) [🔗](class_syntaxhighlighter.md)

Returns the syntax highlighting data for the line at index `line`. If the line is not cached, calls [_get_line_syntax_highlighting()](class_syntaxhighlighter.md) first to calculate the data.

Each entry is a column number containing a nested [Dictionary](class_dictionary.md). The column number denotes the start of a region, the region will end if another region is found, or at the end of the line. The nested [Dictionary](class_dictionary.md) contains the data for that region. Currently only the key `"color"` is supported.

**Example:** Possible return value. This means columns `0` to `4` should be red, and columns `5` to the end of the line should be green:

```
{
    0: {
        "color": Color(1, 0, 0)
    },
    5: {
        "color": Color(0, 1, 0)
    }
}
```

**Example:** Sample implementation. Colors the word `Godot` blue.

```gdscript
func _get_line_syntax_highlighting(line: int) -> Dictionary:
    var pattern_text = "Godot"
    var result = Dictionary()
    var text_edit = get_text_edit()
    var line_text = text_edit.get_line(line)

    var pos = line_text.find(pattern_text)
    while pos != -1:
        result[pos] = { "color": Color(0.0, 0.0, 1.0) }
        var end_pos = pos + pattern_text.length()
        pos = line_text.find(pattern_text, end_pos)
        if pos != end_pos:
            result[end_pos] = { "color": Color(1.0, 1.0, 1.0) }

    return result
```

```csharp
public override Dictionary _GetLineSyntaxHighlighting(int line)
{
    string patternText = "Godot";
    Dictionary result = new Dictionary();
    TextEdit textEdit = GetTextEdit();
    string lineText = textEdit.GetLine(line);

    var pos = lineText.Find(patternText);
    while (pos != -1)
    {
        result[pos] = new Dictionary()
        {
            { "color", new Color(0.0f, 0.0f, 1.0f) }
        };
        var endPos = pos + patternText.Length;
        pos = lineText.Find(patternText, endPos);
        if (pos != endPos)
        {
            result[endPos] = new Dictionary()
            {
                { "color", new Color(1.0f, 1.0f, 1.0f) }
            };
        }
    }

    return result;
}
```

----

[TextEdit](class_textedit.md) **get_text_edit**() |const| [🔗](class_syntaxhighlighter.md)

Returns the associated [TextEdit](class_textedit.md) node.

----

|void| **update_cache**() [🔗](class_syntaxhighlighter.md)

Clears then updates the **SyntaxHighlighter** caches. Override [_update_cache()](class_syntaxhighlighter.md) for a callback.

**Note:** This is called automatically when the associated [TextEdit](class_textedit.md) node, updates its own cache.
