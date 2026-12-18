---
title: "XMLParser"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xmlparser.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xmlparser.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xmlparser.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7faec228d7158b6965b31c74bc79b46e80a98836ba1882283d2d37d2a9b67978
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XMLParser

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides a low-level interface for creating parsers for XML files.

## Description

Provides a low-level interface for creating parsers for [XML](https://en.wikipedia.org/wiki/XML) files. This class can serve as base to make custom XML parsers.

To parse XML, you must open a file with the [open()](class_xmlparser.md) method or a buffer with the [open_buffer()](class_xmlparser.md) method. Then, the [read()](class_xmlparser.md) method must be called to parse the next nodes. Most of the methods take into consideration the currently parsed node.

Here is an example of using **XMLParser** to parse an SVG file (which is based on XML), printing each element and its attributes as a dictionary:

```gdscript
var parser = XMLParser.new()
parser.open("path/to/file.svg")
while parser.read() != ERR_FILE_EOF:
    if parser.get_node_type() == XMLParser.NODE_ELEMENT:
        var node_name = parser.get_node_name()
        var attributes_dict = {}
        for idx in range(parser.get_attribute_count()):
            attributes_dict[parser.get_attribute_name(idx)] = parser.get_attribute_value(idx)
        print("The ", node_name, " element has the following attributes: ", attributes_dict)
```

```csharp
var parser = new XmlParser();
parser.Open("path/to/file.svg");
while (parser.Read() != Error.FileEof)
{
    if (parser.GetNodeType() == XmlParser.NodeType.Element)
    {
        var nodeName = parser.GetNodeName();
        var attributesDict = new Godot.Collections.Dictionary();
        for (int idx = 0; idx < parser.GetAttributeCount(); idx++)
        {
            attributesDict[parser.GetAttributeName(idx)] = parser.GetAttributeValue(idx);
        }
        GD.Print($"The {nodeName} element has the following attributes: {attributesDict}");
    }
}
```

## Methods

| [int](class_int.md) | [get_attribute_count](class_xmlparser.md)() \|const\| |
| --- | --- |
| [String](class_string.md) | [get_attribute_name](class_xmlparser.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_attribute_value](class_xmlparser.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_current_line](class_xmlparser.md)() \|const\| |
| [String](class_string.md) | [get_named_attribute_value](class_xmlparser.md)(name\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_named_attribute_value_safe](class_xmlparser.md)(name\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_node_data](class_xmlparser.md)() \|const\| |
| [String](class_string.md) | [get_node_name](class_xmlparser.md)() \|const\| |
| [int](class_int.md) | [get_node_offset](class_xmlparser.md)() \|const\| |
| [NodeType](class_xmlparser.md) | [get_node_type](class_xmlparser.md)() |
| [bool](class_bool.md) | [has_attribute](class_xmlparser.md)(name\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_empty](class_xmlparser.md)() \|const\| |
| [Error](class_@globalscope.md) | [open](class_xmlparser.md)(file\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [open_buffer](class_xmlparser.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [read](class_xmlparser.md)() |
| [Error](class_@globalscope.md) | [seek](class_xmlparser.md)(position\: [int](class_int.md)) |
| \|void\| | [skip_section](class_xmlparser.md)() |

----

## Enumerations

enum **NodeType**: [🔗](class_xmlparser.md)

[NodeType](class_xmlparser.md) **NODE_NONE** = `0`

There's no node (no file or buffer opened).

[NodeType](class_xmlparser.md) **NODE_ELEMENT** = `1`

An element node type, also known as a tag, e.g. `<title>`.

[NodeType](class_xmlparser.md) **NODE_ELEMENT_END** = `2`

An end of element node type, e.g. `</title>`.

[NodeType](class_xmlparser.md) **NODE_TEXT** = `3`

A text node type, i.e. text that is not inside an element. This includes whitespace.

[NodeType](class_xmlparser.md) **NODE_COMMENT** = `4`

A comment node type, e.g. `<!--A comment-->`.

[NodeType](class_xmlparser.md) **NODE_CDATA** = `5`

A node type for CDATA (Character Data) sections, e.g. `<![CDATA[CDATA section]]>`.

[NodeType](class_xmlparser.md) **NODE_UNKNOWN** = `6`

An unknown node type.

----

## Method Descriptions

[int](class_int.md) **get_attribute_count**() |const| [🔗](class_xmlparser.md)

Returns the number of attributes in the currently parsed element.

**Note:** If this method is used while the currently parsed node is not [NODE_ELEMENT](class_xmlparser.md) or [NODE_ELEMENT_END](class_xmlparser.md), this count will not be updated and will still reflect the last element.

----

[String](class_string.md) **get_attribute_name**(idx\: [int](class_int.md)) |const| [🔗](class_xmlparser.md)

Returns the name of an attribute of the currently parsed element, specified by the `idx` index.

----

[String](class_string.md) **get_attribute_value**(idx\: [int](class_int.md)) |const| [🔗](class_xmlparser.md)

Returns the value of an attribute of the currently parsed element, specified by the `idx` index.

----

[int](class_int.md) **get_current_line**() |const| [🔗](class_xmlparser.md)

Returns the current line in the parsed file, counting from 0.

----

[String](class_string.md) **get_named_attribute_value**(name\: [String](class_string.md)) |const| [🔗](class_xmlparser.md)

Returns the value of an attribute of the currently parsed element, specified by its `name`. This method will raise an error if the element has no such attribute.

----

[String](class_string.md) **get_named_attribute_value_safe**(name\: [String](class_string.md)) |const| [🔗](class_xmlparser.md)

Returns the value of an attribute of the currently parsed element, specified by its `name`. This method will return an empty string if the element has no such attribute.

----

[String](class_string.md) **get_node_data**() |const| [🔗](class_xmlparser.md)

Returns the contents of a text node. This method will raise an error if the current parsed node is of any other type.

----

[String](class_string.md) **get_node_name**() |const| [🔗](class_xmlparser.md)

Returns the name of a node. This method will raise an error if the currently parsed node is a text node.

**Note:** The content of a [NODE_CDATA](class_xmlparser.md) node and the comment string of a [NODE_COMMENT](class_xmlparser.md) node are also considered names.

----

[int](class_int.md) **get_node_offset**() |const| [🔗](class_xmlparser.md)

Returns the byte offset of the currently parsed node since the beginning of the file or buffer. This is usually equivalent to the number of characters before the read position.

----

[NodeType](class_xmlparser.md) **get_node_type**() [🔗](class_xmlparser.md)

Returns the type of the current node. Compare with [NodeType](class_xmlparser.md) constants.

----

[bool](class_bool.md) **has_attribute**(name\: [String](class_string.md)) |const| [🔗](class_xmlparser.md)

Returns `true` if the currently parsed element has an attribute with the `name`.

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_xmlparser.md)

Returns `true` if the currently parsed element is empty, e.g. `<element />`.

----

[Error](class_@globalscope.md) **open**(file\: [String](class_string.md)) [🔗](class_xmlparser.md)

Opens an XML `file` for parsing. This method returns an error code.

----

[Error](class_@globalscope.md) **open_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_xmlparser.md)

Opens an XML raw `buffer` for parsing. This method returns an error code.

----

[Error](class_@globalscope.md) **read**() [🔗](class_xmlparser.md)

Parses the next node in the file. This method returns an error code.

----

[Error](class_@globalscope.md) **seek**(position\: [int](class_int.md)) [🔗](class_xmlparser.md)

Moves the buffer cursor to a certain offset (since the beginning) and reads the next node there. This method returns an error code.

----

|void| **skip_section**() [🔗](class_xmlparser.md)

Skips the current section. If the currently parsed node contains more inner nodes, they will be ignored and the cursor will go to the closing of the current element.
