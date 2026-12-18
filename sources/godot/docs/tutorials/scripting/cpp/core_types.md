---
title: "Core functions and types"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/cpp/core_types.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/cpp/core_types.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/cpp/core_types.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 38e36c76aeb4097e700db88bfa1df6a90f9c277768a3c2d721613ab89824e412
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Core functions and types

godot-cpp's API is designed to be as similar as possible to Godot's internal API.

This means that, in general, you can use the [Engine details](../../../engine_details/architecture/index.md) section to learn how to
work with godot-cpp. In addition, it can often be useful to browse the [engine's code](https://github.com/godotengine/godot)
for examples for how to work with Godot's API.

That being said, there are some differences to be aware of, which are documented here.

## Common functions and macros

Please refer to [Common engine methods and macros](../../../engine_details/architecture/common_engine_methods_and_macros.md) for information on this. The functions and macros documented
there are also available in godot-cpp.

## Core types

Godot's [Core types](../../../engine_details/architecture/core_types.md) are also available in godot-cpp, and the same recommendations apply
as described in that article. The types are regularly synchronized with the Godot codebase.

In your own code, you can also use [C++ STL types](https://en.cppreference.com/w/cpp/container.html), or types from
any library you choose, but they won't be compatible with Godot's APIs.

### Packed arrays

While in Godot, the `Packed*Array` types are aliases of `Vector`, in godot-cpp, they're their own types, using the
Godot bindings. This is because `Packed*Array` are exposed to Godot and limited to only Godot types, whereas `Vector`
can hold any C++ type which Godot might not be able to understand.

In general, the `Packed*Array` types work the same way as their `Vector` aliases, however, there are some notable
differences.

#### Data access

`Vector` keeps its data entirely within the GDExtension, whereas the `Packed*Array` types keep their data on the
Godot side. This means that any time a `Packed*Array` is accessed, it needs to call into Godot.

To efficiently read or write a large amount of data into a `Packed*Array`, you should call `.ptr()` (for reading)
or `.ptrw()` (for writing) to get a pointer directly to the array's memory:

```cpp
// BAD!
void my_bad_function(const PackedByteArray &p_array) {
    for (int i = 0; i < p_array.size(); i++) {
        // Each time this runs it needs to call into Godot.
        uint8_t byte = p_array[i];

        // .. do something with the byte.
    }
}

// GOOD :-)
void my_good_function(const PackedByteArray &p_array) {
    const uint8_t *array_ptr = p_array.ptr();
    for (int i = 0; i < p_array.size(); i++) {
        // This directly accesses the memory!
        uint8_t byte = array_ptr[i];

        // .. do something with the byte.
    }
}
```

#### Copying

`Variant` wrappers for `Packed*Array` treat them as pass-by-reference, while the `Packed*Array`
types themselves are pass-by-value (implemented as copy-on-write).

In addition, it may be of interest that GDScript calls use the `Variant` call interface: Any `Packed*Array`
arguments to your functions will be passed in a `Variant`, and unpacked from there. This can create copies of the
types, so the argument you receive may be a copy of the argument that the function was called with. In practice, this
means you cannot rely on that the argument passed to you can be modified at the caller's site.

## Variant class

Please refer to [Variant class](../../../engine_details/architecture/variant_class.md) to learn about how to work with `Variant`.

Most importantly, you should be aware that all functions exposed through the GDExtension API must be compatible with
`Variant`.

## Object class

Please refer to [Object class](../../../engine_details/architecture/object_class.md) to learn how to register and work with your own `Object` types.

We are not aware of any major differences between the godot-cpp `Object` API and Godot's internal `Object` API,
except that some methods are available in Godot's internal API that are not available in godot-cpp.

You should be aware that the pointer to your godot-cpp `Object` is different from the pointer that Godot uses
internally. This is because the godot-cpp version is an extension instance, allocated separately from the original
`Object`. However, in practice, this difference is usually not noticeable.
