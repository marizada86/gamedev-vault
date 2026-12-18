---
title: "PackedDataContainerRef"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packeddatacontainerref.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packeddatacontainerref.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packeddatacontainerref.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 789fb2e95e3322350cc472d87baaeeda37a5b7062d05fb2d84e94e5215ddf4d4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedDataContainerRef

**Deprecated:** Use [@GlobalScope.var_to_bytes()](class_@globalscope.md) or [FileAccess.store_var()](class_fileaccess.md) instead. To enable data compression, use [PackedByteArray.compress()](class_packedbytearray.md) or [FileAccess.open_compressed()](class_fileaccess.md).

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An internal class used by [PackedDataContainer](class_packeddatacontainer.md) to pack nested arrays and dictionaries.

## Description

When packing nested containers using [PackedDataContainer](class_packeddatacontainer.md), they are recursively packed into **PackedDataContainerRef** (only applies to [Array](class_array.md) and [Dictionary](class_dictionary.md)). Their data can be retrieved the same way as from [PackedDataContainer](class_packeddatacontainer.md).

```
var packed = PackedDataContainer.new()
packed.pack([1, 2, 3, ["nested1", "nested2"], 4, 5, 6])

for element in packed:
    if element is PackedDataContainerRef:
        for subelement in element:
            print("::", subelement)
    else:
        print(element)
```

Prints:

```text
1
2
3
::nested1
::nested2
4
5
6
```

## Methods

| [int](class_int.md) | [size](class_packeddatacontainerref.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[int](class_int.md) **size**() |const| [🔗](class_packeddatacontainerref.md)

Returns the size of the packed container (see [Array.size()](class_array.md) and [Dictionary.size()](class_dictionary.md)).
