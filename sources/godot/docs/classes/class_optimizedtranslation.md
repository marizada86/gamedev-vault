---
title: "OptimizedTranslation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_optimizedtranslation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_optimizedtranslation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_optimizedtranslation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e22da825ac5c1981c187f81032f8d7590bda2dda6df6ad69f92e10f3549f8631
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OptimizedTranslation

**Inherits:** [Translation](class_translation.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An optimized translation.

## Description

An optimized translation. Uses real-time compressed translations, which results in very small dictionaries.

This class does not store the untranslated strings for optimization purposes. Therefore, [Translation.get_message_list()](class_translation.md) always returns an empty array, and [Translation.get_message_count()](class_translation.md) always returns `0`.

## Methods

| [bool](class_bool.md) | [generate](class_optimizedtranslation.md)(from\: [Translation](class_translation.md)) |
| --- | --- |

----

## Method Descriptions

[bool](class_bool.md) **generate**(from\: [Translation](class_translation.md)) [🔗](class_optimizedtranslation.md)

Generates and sets an optimized translation from the given [Translation](class_translation.md) resource. Returns `true` if successful.

**Note:** Messages in `from` should not use context or plural forms.

**Note:** This method is intended to be used in the editor. It does nothing when called from an exported project.
