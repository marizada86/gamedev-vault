---
title: "TranslationDomain"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_translationdomain.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_translationdomain.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_translationdomain.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb1470904c75538f5bb2c81e538cd21b708bb41501bacbd638ab685e5b11d139
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TranslationDomain

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A self-contained collection of [Translation](class_translation.md) resources.

## Description

**TranslationDomain** is a self-contained collection of [Translation](class_translation.md) resources. Translations can be added to or removed from it.

If you're working with the main translation domain, it is more convenient to use the wrap methods on [TranslationServer](class_translationserver.md).

## Properties

| [bool](class_bool.md) | [enabled](class_translationdomain.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [pseudolocalization_accents_enabled](class_translationdomain.md) | `true` |
| [bool](class_bool.md) | [pseudolocalization_double_vowels_enabled](class_translationdomain.md) | `false` |
| [bool](class_bool.md) | [pseudolocalization_enabled](class_translationdomain.md) | `false` |
| [float](class_float.md) | [pseudolocalization_expansion_ratio](class_translationdomain.md) | `0.0` |
| [bool](class_bool.md) | [pseudolocalization_fake_bidi_enabled](class_translationdomain.md) | `false` |
| [bool](class_bool.md) | [pseudolocalization_override_enabled](class_translationdomain.md) | `false` |
| [String](class_string.md) | [pseudolocalization_prefix](class_translationdomain.md) | `"["` |
| [bool](class_bool.md) | [pseudolocalization_skip_placeholders_enabled](class_translationdomain.md) | `true` |
| [String](class_string.md) | [pseudolocalization_suffix](class_translationdomain.md) | `"]"` |

## Methods

| \|void\| | [add_translation](class_translationdomain.md)(translation\: [Translation](class_translation.md)) |
| --- | --- |
| \|void\| | [clear](class_translationdomain.md)() |
| [Array](class_array.md)\[[Translation](class_translation.md)\] | [find_translations](class_translationdomain.md)(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) \|const\| |
| [String](class_string.md) | [get_locale_override](class_translationdomain.md)() \|const\| |
| [Translation](class_translation.md) | [get_translation_object](class_translationdomain.md)(locale\: [String](class_string.md)) \|const\| |
| [Array](class_array.md)\[[Translation](class_translation.md)\] | [get_translations](class_translationdomain.md)() \|const\| |
| [bool](class_bool.md) | [has_translation](class_translationdomain.md)(translation\: [Translation](class_translation.md)) \|const\| |
| [bool](class_bool.md) | [has_translation_for_locale](class_translationdomain.md)(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) \|const\| |
| [StringName](class_stringname.md) | [pseudolocalize](class_translationdomain.md)(message\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_translation](class_translationdomain.md)(translation\: [Translation](class_translation.md)) |
| \|void\| | [set_locale_override](class_translationdomain.md)(locale\: [String](class_string.md)) |
| [StringName](class_stringname.md) | [translate](class_translationdomain.md)(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") \|const\| |
| [StringName](class_stringname.md) | [translate_plural](class_translationdomain.md)(message\: [StringName](class_stringname.md), message_plural\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **enabled** = `true` [🔗](class_translationdomain.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

If `true`, translation is enabled. Otherwise, [translate()](class_translationdomain.md) and [translate_plural()](class_translationdomain.md) will return the input message unchanged regardless of the current locale.

----

[bool](class_bool.md) **pseudolocalization_accents_enabled** = `true` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_accents_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_accents_enabled**()

Replace all characters with their accented variants during pseudolocalization.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[bool](class_bool.md) **pseudolocalization_double_vowels_enabled** = `false` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_double_vowels_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_double_vowels_enabled**()

Double vowels in strings during pseudolocalization to simulate the lengthening of text due to localization.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[bool](class_bool.md) **pseudolocalization_enabled** = `false` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_enabled**()

If `true`, enables pseudolocalization for the project. This can be used to spot untranslatable strings or layout issues that may occur once the project is localized to languages that have longer strings than the source language.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[float](class_float.md) **pseudolocalization_expansion_ratio** = `0.0` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_expansion_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_pseudolocalization_expansion_ratio**()

The expansion ratio to use during pseudolocalization. A value of `0.3` is sufficient for most practical purposes, and will increase the length of each string by 30%.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[bool](class_bool.md) **pseudolocalization_fake_bidi_enabled** = `false` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_fake_bidi_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_fake_bidi_enabled**()

If `true`, emulate bidirectional (right-to-left) text when pseudolocalization is enabled. This can be used to spot issues with RTL layout and UI mirroring that will crop up if the project is localized to RTL languages such as Arabic or Hebrew.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[bool](class_bool.md) **pseudolocalization_override_enabled** = `false` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_override_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_override_enabled**()

Replace all characters in the string with `*`. Useful for finding non-localizable strings.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[String](class_string.md) **pseudolocalization_prefix** = `"["` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_prefix**(value\: [String](class_string.md))
- [String](class_string.md) **get_pseudolocalization_prefix**()

Prefix that will be prepended to the pseudolocalized string.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[bool](class_bool.md) **pseudolocalization_skip_placeholders_enabled** = `true` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_skip_placeholders_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_skip_placeholders_enabled**()

Skip placeholders for string formatting like `%s` or `%f` during pseudolocalization. Useful to identify strings which need additional control characters to display correctly.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

[String](class_string.md) **pseudolocalization_suffix** = `"]"` [🔗](class_translationdomain.md)

- |void| **set_pseudolocalization_suffix**(value\: [String](class_string.md))
- [String](class_string.md) **get_pseudolocalization_suffix**()

Suffix that will be appended to the pseudolocalized string.

**Note:** Updating this property does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) notification manually after you have finished modifying pseudolocalization related options.

----

## Method Descriptions

|void| **add_translation**(translation\: [Translation](class_translation.md)) [🔗](class_translationdomain.md)

Adds a translation.

----

|void| **clear**() [🔗](class_translationdomain.md)

Removes all translations.

----

[Array](class_array.md)\[[Translation](class_translation.md)\] **find_translations**(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) |const| [🔗](class_translationdomain.md)

Returns the [Translation](class_translation.md) instances that match `locale` (see [TranslationServer.compare_locales()](class_translationserver.md)). If `exact` is `true`, only instances whose locale exactly equals `locale` will be returned.

----

[String](class_string.md) **get_locale_override**() |const| [🔗](class_translationdomain.md)

Returns the locale override of the domain. Returns an empty string if locale override is disabled.

----

[Translation](class_translation.md) **get_translation_object**(locale\: [String](class_string.md)) |const| [🔗](class_translationdomain.md)

**Deprecated:** Use [find_translations()](class_translationdomain.md) instead.

Returns the [Translation](class_translation.md) instance that best matches `locale`. Returns `null` if there are no matches.

----

[Array](class_array.md)\[[Translation](class_translation.md)\] **get_translations**() |const| [🔗](class_translationdomain.md)

Returns all available [Translation](class_translation.md) instances as added by [add_translation()](class_translationdomain.md).

----

[bool](class_bool.md) **has_translation**(translation\: [Translation](class_translation.md)) |const| [🔗](class_translationdomain.md)

Returns `true` if this translation domain contains the given `translation`.

----

[bool](class_bool.md) **has_translation_for_locale**(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) |const| [🔗](class_translationdomain.md)

Returns `true` if there are any [Translation](class_translation.md) instances that match `locale` (see [TranslationServer.compare_locales()](class_translationserver.md)). If `exact` is `true`, only instances whose locale exactly equals `locale` are considered.

----

[StringName](class_stringname.md) **pseudolocalize**(message\: [StringName](class_stringname.md)) |const| [🔗](class_translationdomain.md)

Returns the pseudolocalized string based on the `message` passed in.

----

|void| **remove_translation**(translation\: [Translation](class_translation.md)) [🔗](class_translationdomain.md)

Removes the given translation.

----

|void| **set_locale_override**(locale\: [String](class_string.md)) [🔗](class_translationdomain.md)

Sets the locale override of the domain.

If `locale` is an empty string, locale override is disabled. Otherwise, `locale` will be standardized to match known locales (e.g. `en-US` would be matched to `en_US`).

**Note:** Calling this method does not automatically update texts in the scene tree. Please propagate the [MainLoop.NOTIFICATION_TRANSLATION_CHANGED](class_mainloop.md) signal manually.

----

[StringName](class_stringname.md) **translate**(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translationdomain.md)

Returns the current locale's translation for the given message and context.

----

[StringName](class_stringname.md) **translate_plural**(message\: [StringName](class_stringname.md), message_plural\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translationdomain.md)

Returns the current locale's translation for the given message, plural message and context.

The number `n` is the number or quantity of the plural object. It will be used to guide the translation system to fetch the correct plural form for the selected language.
