---
title: "ResourceImporterCSVTranslation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportercsvtranslation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportercsvtranslation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportercsvtranslation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 21a7db3feb270743cfbd95356b4aec3b9a4f22d4c3f30800c25c2b328b619134
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterCSVTranslation

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports comma-separated values as [Translation](class_translation.md)s.

## Description

Comma-separated values are a plain text table storage format. The format's simplicity makes it easy to edit in any text editor or spreadsheet software. This makes it a common choice for game localization.

In the CSV file used for translation, the first column contains string identifiers, and the first row serves as the header. The first column's header can be any value. The remaining headers indicate the locale for that column. Columns whose headers begin with an underscore (`_`) will be ignored.

**Example CSV file:**

```text
keys,en,es,ja
GREET,"Hello, friend!","Hola, amigo!",こんにちは
ASK,How are you?,Cómo está?,元気ですか
BYE,Goodbye,Adiós,さようなら
QUOTE,"""Hello"" said the man.","""Hola"" dijo el hombre.",「こんにちは」男は言いました
```

Although keys in the first column typically use uppercase string identifiers, it is not uncommon to directly use strings appearing in the game as keys. To avoid string ambiguity, you can use a special `?context` column to specify the context to use with [Object.tr()](class_object.md).

```text
en,?context,fr,ja,zh
Letter,Alphabet,Lettre,字母,字母
Letter,Message,Courrier,手紙,信件
```

To set the plural form of a string to use with [Object.tr_n()](class_object.md), add a special `?plural` column. After setting the plural form of the source string in this column, you can add additional rows to provide translations for more plural forms. The first column and all special columns in these plural form rows must be empty.

Godot includes built-in plural rules for some languages. You can also customize them using a special `?pluralrule` row. See [GNU gettext](https://www.gnu.org/software/gettext/manual/html_node/Plural-forms.html) for examples and more info.

```text
en,?plural,fr,ru,zh,_Comment
?pluralrule,,nplurals=2; plural=(n >= 2);,,,Customize the plural rule for French
There is %d apple,There are %d apples,Il y a %d pomme,Есть %d яблоко,那里有%d个苹果,
,,Il y a %d pommes,Есть %d яблока,,
,,,Есть %d яблок,,
```

## Tutorials

- [Importing translations](../tutorials/assets_pipeline/importing_translations.md)

## Properties

| [int](class_int.md) | [compress](class_resourceimportercsvtranslation.md) | `1` |
| --- | --- | --- |
| [int](class_int.md) | [delimiter](class_resourceimportercsvtranslation.md) | `0` |
| [bool](class_bool.md) | [unescape_keys](class_resourceimportercsvtranslation.md) | `false` |
| [bool](class_bool.md) | [unescape_translations](class_resourceimportercsvtranslation.md) | `true` |

----

## Property Descriptions

[int](class_int.md) **compress** = `1` [🔗](class_resourceimportercsvtranslation.md)

- **Disabled**: Creates a [Translation](class_translation.md).

- **Auto**: Creates an [OptimizedTranslation](class_optimizedtranslation.md) when possible. This makes the resulting file smaller at the cost of a small CPU overhead. Falls back to [Translation](class_translation.md) for translations with context or plural forms.

----

[int](class_int.md) **delimiter** = `0` [🔗](class_resourceimportercsvtranslation.md)

The delimiter to use in the CSV file. The default value matches the common CSV convention. Tab-separated values are sometimes called TSV files.

----

[bool](class_bool.md) **unescape_keys** = `false` [🔗](class_resourceimportercsvtranslation.md)

If `true`, message keys in the CSV file are unescaped using [String.c_unescape()](class_string.md) during the import process.

----

[bool](class_bool.md) **unescape_translations** = `true` [🔗](class_resourceimportercsvtranslation.md)

If `true`, message translations in the CSV file are unescaped using [String.c_unescape()](class_string.md) during the import process.
