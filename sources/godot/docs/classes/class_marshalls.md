---
title: "Marshalls"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_marshalls.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_marshalls.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_marshalls.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3fec55ff3a5ddd808d72d96475d45502edae61bb349f655ba35aac455075511f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Marshalls

**Inherits:** [Object](class_object.md)

Data transformation (marshaling) and encoding helpers.

## Description

Provides data transformation and encoding utility functions.

## Methods

| [PackedByteArray](class_packedbytearray.md) | [base64_to_raw](class_marshalls.md)(base64_str\: [String](class_string.md)) |
| --- | --- |
| [String](class_string.md) | [base64_to_utf8](class_marshalls.md)(base64_str\: [String](class_string.md)) |
| [Variant](class_variant.md) | [base64_to_variant](class_marshalls.md)(base64_str\: [String](class_string.md), allow_objects\: [bool](class_bool.md) = false) |
| [String](class_string.md) | [raw_to_base64](class_marshalls.md)(array\: [PackedByteArray](class_packedbytearray.md)) |
| [String](class_string.md) | [utf8_to_base64](class_marshalls.md)(utf8_str\: [String](class_string.md)) |
| [String](class_string.md) | [variant_to_base64](class_marshalls.md)(variant\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) |

----

## Method Descriptions

[PackedByteArray](class_packedbytearray.md) **base64_to_raw**(base64_str\: [String](class_string.md)) [🔗](class_marshalls.md)

Returns a decoded [PackedByteArray](class_packedbytearray.md) corresponding to the Base64-encoded string `base64_str`.

----

[String](class_string.md) **base64_to_utf8**(base64_str\: [String](class_string.md)) [🔗](class_marshalls.md)

Returns a decoded string corresponding to the Base64-encoded string `base64_str`.

----

[Variant](class_variant.md) **base64_to_variant**(base64_str\: [String](class_string.md), allow_objects\: [bool](class_bool.md) = false) [🔗](class_marshalls.md)

Returns a decoded [Variant](class_variant.md) corresponding to the Base64-encoded string `base64_str`. If `allow_objects` is `true`, decoding objects is allowed.

Internally, this uses the same decoding mechanism as the [@GlobalScope.bytes_to_var()](class_@globalscope.md) method.

**Warning:** Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threats such as remote code execution.

----

[String](class_string.md) **raw_to_base64**(array\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_marshalls.md)

Returns a Base64-encoded string of a given [PackedByteArray](class_packedbytearray.md).

----

[String](class_string.md) **utf8_to_base64**(utf8_str\: [String](class_string.md)) [🔗](class_marshalls.md)

Returns a Base64-encoded string of the UTF-8 string `utf8_str`.

----

[String](class_string.md) **variant_to_base64**(variant\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) [🔗](class_marshalls.md)

Returns a Base64-encoded string of the [Variant](class_variant.md) `variant`. If `full_objects` is `true`, encoding objects is allowed (and can potentially include code).

Internally, this uses the same encoding mechanism as the [@GlobalScope.var_to_bytes()](class_@globalscope.md) method.
