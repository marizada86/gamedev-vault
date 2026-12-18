---
title: "TranslationServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_translationserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_translationserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_translationserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c417d9114c3d59f8ac958c4ad59806a4d4efc67dc3634e7f5001c59b9018f9bf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TranslationServer

**Inherits:** [Object](class_object.md)

The server responsible for language translations.

## Description

The translation server is the API backend that manages all language translations.

Translations are stored in [TranslationDomain](class_translationdomain.md)s, which can be accessed by name. The most commonly used translation domain is the main translation domain. It always exists and can be accessed using an empty [StringName](class_stringname.md). The translation server provides wrapper methods for accessing the main translation domain directly, without having to fetch the translation domain first. Custom translation domains are mainly for advanced usages like editor plugins. Names starting with `godot.` are reserved for engine internals.

## Tutorials

- [Internationalizing games](../tutorials/i18n/internationalizing_games.md)

- [Locales](../tutorials/i18n/locales.md)

## Properties

| [bool](class_bool.md) | [pseudolocalization_enabled](class_translationserver.md) | `false` |
| --- | --- | --- |

## Methods

| \|void\| | [add_translation](class_translationserver.md)(translation\: [Translation](class_translation.md)) |
| --- | --- |
| \|void\| | [clear](class_translationserver.md)() |
| [int](class_int.md) | [compare_locales](class_translationserver.md)(locale_a\: [String](class_string.md), locale_b\: [String](class_string.md)) \|const\| |
| [Array](class_array.md)\[[Translation](class_translation.md)\] | [find_translations](class_translationserver.md)(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) \|const\| |
| [String](class_string.md) | [format_number](class_translationserver.md)(number\: [String](class_string.md), locale\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_all_countries](class_translationserver.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_all_languages](class_translationserver.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_all_scripts](class_translationserver.md)() \|const\| |
| [String](class_string.md) | [get_country_name](class_translationserver.md)(country\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_language_name](class_translationserver.md)(language\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_loaded_locales](class_translationserver.md)() \|const\| |
| [String](class_string.md) | [get_locale](class_translationserver.md)() \|const\| |
| [String](class_string.md) | [get_locale_name](class_translationserver.md)(locale\: [String](class_string.md)) \|const\| |
| [TranslationDomain](class_translationdomain.md) | [get_or_add_domain](class_translationserver.md)(domain\: [StringName](class_stringname.md)) |
| [String](class_string.md) | [get_percent_sign](class_translationserver.md)(locale\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_plural_rules](class_translationserver.md)(locale\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_script_name](class_translationserver.md)(script\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_tool_locale](class_translationserver.md)() |
| [Translation](class_translation.md) | [get_translation_object](class_translationserver.md)(locale\: [String](class_string.md)) |
| [Array](class_array.md)\[[Translation](class_translation.md)\] | [get_translations](class_translationserver.md)() \|const\| |
| [bool](class_bool.md) | [has_domain](class_translationserver.md)(domain\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_translation](class_translationserver.md)(translation\: [Translation](class_translation.md)) \|const\| |
| [bool](class_bool.md) | [has_translation_for_locale](class_translationserver.md)(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) \|const\| |
| [String](class_string.md) | [parse_number](class_translationserver.md)(number\: [String](class_string.md), locale\: [String](class_string.md)) \|const\| |
| [StringName](class_stringname.md) | [pseudolocalize](class_translationserver.md)(message\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [reload_pseudolocalization](class_translationserver.md)() |
| \|void\| | [remove_domain](class_translationserver.md)(domain\: [StringName](class_stringname.md)) |
| \|void\| | [remove_translation](class_translationserver.md)(translation\: [Translation](class_translation.md)) |
| \|void\| | [set_locale](class_translationserver.md)(locale\: [String](class_string.md)) |
| [String](class_string.md) | [standardize_locale](class_translationserver.md)(locale\: [String](class_string.md), add_defaults\: [bool](class_bool.md) = false) \|const\| |
| [StringName](class_stringname.md) | [translate](class_translationserver.md)(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") \|const\| |
| [StringName](class_stringname.md) | [translate_plural](class_translationserver.md)(message\: [StringName](class_stringname.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **pseudolocalization_enabled** = `false` [🔗](class_translationserver.md)

- |void| **set_pseudolocalization_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pseudolocalization_enabled**()

If `true`, enables the use of pseudolocalization on the main translation domain. See [ProjectSettings.internationalization/pseudolocalization/use_pseudolocalization](class_projectsettings.md) for details.

----

## Method Descriptions

|void| **add_translation**(translation\: [Translation](class_translation.md)) [🔗](class_translationserver.md)

Adds a translation to the main translation domain.

----

|void| **clear**() [🔗](class_translationserver.md)

Removes all translations from the main translation domain.

----

[int](class_int.md) **compare_locales**(locale_a\: [String](class_string.md), locale_b\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Compares two locales and returns a similarity score between `0` (no match) and `10` (full match).

----

[Array](class_array.md)\[[Translation](class_translation.md)\] **find_translations**(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) |const| [🔗](class_translationserver.md)

Returns the [Translation](class_translation.md) instances in the main translation domain that match `locale` (see [compare_locales()](class_translationserver.md)). If `exact` is `true`, only instances whose locale exactly equals `locale` will be returned.

----

[String](class_string.md) **format_number**(number\: [String](class_string.md), locale\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Converts a number from Western Arabic (0..9) to the numeral system used in the given `locale`.

----

[PackedStringArray](class_packedstringarray.md) **get_all_countries**() |const| [🔗](class_translationserver.md)

Returns an array of known country codes.

----

[PackedStringArray](class_packedstringarray.md) **get_all_languages**() |const| [🔗](class_translationserver.md)

Returns array of known language codes.

----

[PackedStringArray](class_packedstringarray.md) **get_all_scripts**() |const| [🔗](class_translationserver.md)

Returns an array of known script codes.

----

[String](class_string.md) **get_country_name**(country\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns a readable country name for the `country` code.

----

[String](class_string.md) **get_language_name**(language\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns a readable language name for the `language` code.

----

[PackedStringArray](class_packedstringarray.md) **get_loaded_locales**() |const| [🔗](class_translationserver.md)

Returns an array of all loaded locales of the project.

----

[String](class_string.md) **get_locale**() |const| [🔗](class_translationserver.md)

Returns the current locale of the project.

See also [OS.get_locale()](class_os.md) and [OS.get_locale_language()](class_os.md) to query the locale of the user system.

----

[String](class_string.md) **get_locale_name**(locale\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns a locale's language and its variant (e.g. `"en_US"` would return `"English (United States)"`).

----

[TranslationDomain](class_translationdomain.md) **get_or_add_domain**(domain\: [StringName](class_stringname.md)) [🔗](class_translationserver.md)

Returns the translation domain with the specified name. An empty translation domain will be created and added if it does not exist.

----

[String](class_string.md) **get_percent_sign**(locale\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns the percent sign used in the given `locale`.

----

[String](class_string.md) **get_plural_rules**(locale\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns the default plural rules for the `locale`.

----

[String](class_string.md) **get_script_name**(script\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Returns a readable script name for the `script` code.

----

[String](class_string.md) **get_tool_locale**() [🔗](class_translationserver.md)

Returns the current locale of the editor.

**Note:** When called from an exported project returns the same value as [get_locale()](class_translationserver.md).

----

[Translation](class_translation.md) **get_translation_object**(locale\: [String](class_string.md)) [🔗](class_translationserver.md)

**Deprecated:** Use [find_translations()](class_translationserver.md) instead.

Returns the [Translation](class_translation.md) instance that best matches `locale` in the main translation domain. Returns `null` if there are no matches.

----

[Array](class_array.md)\[[Translation](class_translation.md)\] **get_translations**() |const| [🔗](class_translationserver.md)

Returns all available [Translation](class_translation.md) instances in the main translation domain as added by [add_translation()](class_translationserver.md).

----

[bool](class_bool.md) **has_domain**(domain\: [StringName](class_stringname.md)) |const| [🔗](class_translationserver.md)

Returns `true` if a translation domain with the specified name exists.

----

[bool](class_bool.md) **has_translation**(translation\: [Translation](class_translation.md)) |const| [🔗](class_translationserver.md)

Returns `true` if the main translation domain contains the given `translation`.

----

[bool](class_bool.md) **has_translation_for_locale**(locale\: [String](class_string.md), exact\: [bool](class_bool.md)) |const| [🔗](class_translationserver.md)

Returns `true` if there are any [Translation](class_translation.md) instances in the main translation domain that match `locale` (see [compare_locales()](class_translationserver.md)). If `exact` is `true`, only instances whose locale exactly equals `locale` are considered.

----

[String](class_string.md) **parse_number**(number\: [String](class_string.md), locale\: [String](class_string.md)) |const| [🔗](class_translationserver.md)

Converts `number` from the numeral system used in the given `locale` to Western Arabic (0..9).

----

[StringName](class_stringname.md) **pseudolocalize**(message\: [StringName](class_stringname.md)) |const| [🔗](class_translationserver.md)

Returns the pseudolocalized string based on the `message` passed in.

**Note:** This method always uses the main translation domain.

----

|void| **reload_pseudolocalization**() [🔗](class_translationserver.md)

Reparses the pseudolocalization options and reloads the translation for the main translation domain.

----

|void| **remove_domain**(domain\: [StringName](class_stringname.md)) [🔗](class_translationserver.md)

Removes the translation domain with the specified name.

**Note:** Trying to remove the main translation domain is an error.

----

|void| **remove_translation**(translation\: [Translation](class_translation.md)) [🔗](class_translationserver.md)

Removes the given translation from the main translation domain.

----

|void| **set_locale**(locale\: [String](class_string.md)) [🔗](class_translationserver.md)

Sets the locale of the project. The `locale` string will be standardized to match known locales (e.g. `en-US` would be matched to `en_US`).

If translations have been loaded beforehand for the new locale, they will be applied.

----

[String](class_string.md) **standardize_locale**(locale\: [String](class_string.md), add_defaults\: [bool](class_bool.md) = false) |const| [🔗](class_translationserver.md)

Returns a `locale` string standardized to match known locales (e.g. `en-US` would be matched to `en_US`). If `add_defaults` is `true`, the locale may have a default script or country added.

----

[StringName](class_stringname.md) **translate**(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translationserver.md)

Returns the current locale's translation for the given message and context.

**Note:** This method always uses the main translation domain.

----

[StringName](class_stringname.md) **translate_plural**(message\: [StringName](class_stringname.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_translationserver.md)

Returns the current locale's translation for the given message, plural message and context.

The number `n` is the number or quantity of the plural object. It will be used to guide the translation system to fetch the correct plural form for the selected language.

**Note:** This method always uses the main translation domain.
