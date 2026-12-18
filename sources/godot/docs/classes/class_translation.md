---
title: "Translation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_translation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_translation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_translation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6780500c7b603bd187ce9b138b61c5f841ebd55780ca0ed4a2e76ac6dd384b3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Translation

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OptimizedTranslation](class_optimizedtranslation.md)

A language translation that maps a collection of strings to their individual translations.

## Description

**Translation** maps a collection of strings to their individual translations, and also provides convenience methods for pluralization.

A **Translation** consists of messages. A message is identified by its context and untranslated string. Unlike [gettext](https://www.gnu.org/software/gettext/), using an empty context string in Godot means not using any context.

## Tutorials

- [Internationalizing games](../tutorials/i18n/internationalizing_games.md)

- [Localization using gettext](../tutorials/i18n/localization_using_gettext.md)

- [Locales](../tutorials/i18n/locales.md)

## Properties

| [String](class_string.md) | [locale](class_translation.md) | `"en"` |
| --- | --- | --- |
| [String](class_string.md) | [plural_rules_override](class_translation.md) | `""` |

## Methods

| [StringName](class_stringname.md) | [_get_message](class_translation.md)(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| --- | --- |
| [StringName](class_stringname.md) | [_get_plural_message](class_translation.md)(src_message\: [StringName](class_stringname.md), src_plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| \|void\| | [add_message](class_translation.md)(src_message\: [StringName](class_stringname.md), xlated_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |
| \|void\| | [add_plural_message](class_translation.md)(src_message\: [StringName](class_stringname.md), xlated_messages\: [PackedStringArray](class_packedstringarray.md), context\: [StringName](class_stringname.md) = &"") |
| \|void\| | [erase_message](class_translation.md)(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |
| [StringName](class_stringname.md) | [get_message](class_translation.md)(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_message_count](class_translation.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_message_list](class_translation.md)() \|const\| |
| [StringName](class_stringname.md) | [get_plural_message](class_translation.md)(src_message\: [StringName](class_stringname.md), src_plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_translated_message_list](class_translation.md)() \|const\| |

----

## Property Descriptions

[String](class_string.md) **locale** = `"en"` [🔗](class_translation.md)

- |void| **set_locale**(value\: [String](class_string.md))
- [String](class_string.md) **get_locale**()

The locale of the translation.

----

[String](class_string.md) **plural_rules_override** = `""` [🔗](class_translation.md)

- |void| **set_plural_rules_override**(value\: [String](class_string.md))
- [String](class_string.md) **get_plural_rules_override**()

The plural rules string to enforce. See [GNU gettext](https://www.gnu.org/software/gettext/manual/html_node/Plural-forms.html) for examples and more info.

If empty or invalid, default plural rules from [TranslationServer.get_plural_rules()](class_translationserver.md) are used. The English plural rules are used as a fallback.

----

## Method Descriptions

[StringName](class_stringname.md) **_get_message**(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_translation.md)

Virtual method to override [get_message()](class_translation.md).

----

[StringName](class_stringname.md) **_get_plural_message**(src_message\: [StringName](class_stringname.md), src_plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_translation.md)

Virtual method to override [get_plural_message()](class_translation.md).

----

|void| **add_message**(src_message\: [StringName](class_stringname.md), xlated_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") [🔗](class_translation.md)

Adds a message if nonexistent, followed by its translation.

An additional context could be used to specify the translation context or differentiate polysemic words.

----

|void| **add_plural_message**(src_message\: [StringName](class_stringname.md), xlated_messages\: [PackedStringArray](class_packedstringarray.md), context\: [StringName](class_stringname.md) = &"") [🔗](class_translation.md)

Adds a message involving plural translation if nonexistent, followed by its translation.

An additional context could be used to specify the translation context or differentiate polysemic words.

----

|void| **erase_message**(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") [🔗](class_translation.md)

Erases a message.

----

[StringName](class_stringname.md) **get_message**(src_message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translation.md)

Returns a message's translation.

----

[int](class_int.md) **get_message_count**() |const| [🔗](class_translation.md)

Returns the number of existing messages.

----

[PackedStringArray](class_packedstringarray.md) **get_message_list**() |const| [🔗](class_translation.md)

Returns the keys of all messages, that is, the context and untranslated strings of each message.

**Note:** If a message does not use a context, the corresponding element is the untranslated string. Otherwise, the corresponding element is the context and untranslated string separated by the EOT character (`U+0004`). This is done for compatibility purposes.

```
for key in translation.get_message_list():
    var p = key.find("\u0004")
    if p == -1:
        var untranslated = key
        print("Message %s" % untranslated)
    else:
        var context = key.substr(0, p)
        var untranslated = key.substr(p + 1)
        print("Message %s with context %s" % [untranslated, context])
```

----

[StringName](class_stringname.md) **get_plural_message**(src_message\: [StringName](class_stringname.md), src_plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translation.md)

Returns a message's translation involving plurals.

The number `n` is the number or quantity of the plural object. It will be used to guide the translation system to fetch the correct plural form for the selected language.

**Note:** Plurals are only supported in [gettext-based translations (PO)](../tutorials/i18n/localization_using_gettext.md), not CSV.

----

[PackedStringArray](class_packedstringarray.md) **get_translated_message_list**() |const| [🔗](class_translation.md)

Returns all the translated strings.
