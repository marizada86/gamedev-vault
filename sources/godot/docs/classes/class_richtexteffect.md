---
title: "RichTextEffect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_richtexteffect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_richtexteffect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_richtexteffect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd2c56f873d33e1c7b0e8d4acb13e59cab3eeccdaec9f935f495977e9d0069d5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RichTextEffect

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A custom effect for a [RichTextLabel](class_richtextlabel.md).

## Description

A custom effect for a [RichTextLabel](class_richtextlabel.md), which can be loaded in the [RichTextLabel](class_richtextlabel.md) inspector or using [RichTextLabel.install_effect()](class_richtextlabel.md).

**Note:** For a **RichTextEffect** to be usable, a BBCode tag must be defined as a member variable called `bbcode` in the script.

```gdscript
# The RichTextEffect will be usable like this: `[example]Some text[/example]`
var bbcode = "example"
```

```csharp
// The RichTextEffect will be usable like this: `[example]Some text[/example]`
string bbcode = "example";
```

**Note:** As soon as a [RichTextLabel](class_richtextlabel.md) contains at least one **RichTextEffect**, it will continuously process the effect unless the project is paused. This may impact battery life negatively.

## Tutorials

- [BBCode in RichTextLabel](../tutorials/ui/bbcode_in_richtextlabel.md)

## Methods

| [bool](class_bool.md) | [_process_custom_fx](class_richtexteffect.md)(char_fx\: [CharFXTransform](class_charfxtransform.md)) \|virtual\| \|const\| |
| --- | --- |

----

## Method Descriptions

[bool](class_bool.md) **_process_custom_fx**(char_fx\: [CharFXTransform](class_charfxtransform.md)) |virtual| |const| [🔗](class_richtexteffect.md)

Override this method to modify properties in `char_fx`. The method must return `true` if the character could be transformed successfully. If the method returns `false`, it will skip transformation to avoid displaying broken text.
