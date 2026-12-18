---
title: "PackedDataContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packeddatacontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packeddatacontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packeddatacontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70571c42d17538089677e1708e07f3b7dffe0bd0b6d79fe40b24257cfa4e59f0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedDataContainer

**Deprecated:** Use [@GlobalScope.var_to_bytes()](class_@globalscope.md) or [FileAccess.store_var()](class_fileaccess.md) instead. To enable data compression, use [PackedByteArray.compress()](class_packedbytearray.md) or [FileAccess.open_compressed()](class_fileaccess.md).

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Efficiently packs and serializes [Array](class_array.md) or [Dictionary](class_dictionary.md).

## Description

**PackedDataContainer** can be used to efficiently store data from untyped containers. The data is packed into raw bytes and can be saved to file. Only [Array](class_array.md) and [Dictionary](class_dictionary.md) can be stored this way.

You can retrieve the data by iterating on the container, which will work as if iterating on the packed data itself. If the packed container is a [Dictionary](class_dictionary.md), the data can be retrieved by key names ([String](class_string.md)/[StringName](class_stringname.md) only).

```
var data = { "key": "value", "another_key": 123, "lock": Vector2() }
var packed = PackedDataContainer.new()
packed.pack(data)
ResourceSaver.save(packed, "packed_data.res")
```

```
var container = load("packed_data.res")
for key in container:
    prints(key, container[key])
```

Prints:

```text
key value
lock (0, 0)
another_key 123
```

Nested containers will be packed recursively. While iterating, they will be returned as [PackedDataContainerRef](class_packeddatacontainerref.md).

## Methods

| [Error](class_@globalscope.md) | [pack](class_packeddatacontainer.md)(value\: [Variant](class_variant.md)) |
| --- | --- |
| [int](class_int.md) | [size](class_packeddatacontainer.md)() \|const\| |

----

## Method Descriptions

[Error](class_@globalscope.md) **pack**(value\: [Variant](class_variant.md)) [🔗](class_packeddatacontainer.md)

Packs the given container into a binary representation. The `value` must be either [Array](class_array.md) or [Dictionary](class_dictionary.md), any other type will result in invalid data error.

**Note:** Subsequent calls to this method will overwrite the existing data.

----

[int](class_int.md) **size**() |const| [🔗](class_packeddatacontainer.md)

Returns the size of the packed container (see [Array.size()](class_array.md) and [Dictionary.size()](class_dictionary.md)).
