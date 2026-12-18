---
title: "OpenXRFutureExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrfutureextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrfutureextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrfutureextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b289ab4f9d9f56131a20387287018168966fa2e8c65214ec78a2ec7dfbe46d2c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRFutureExtension

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

The OpenXR Future extension allows for asynchronous APIs to be used.

## Description

This is a support extension in OpenXR that allows other OpenXR extensions to start asynchronous functions and get a callback after this function finishes. It is not intended for consumption within GDScript but can be accessed from GDExtension.

## Methods

| \|void\| | [cancel_future](class_openxrfutureextension.md)(future\: [int](class_int.md)) |
| --- | --- |
| [bool](class_bool.md) | [is_active](class_openxrfutureextension.md)() \|const\| |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [register_future](class_openxrfutureextension.md)(future\: [int](class_int.md), on_success\: [Callable](class_callable.md) = Callable()) |

----

## Method Descriptions

|void| **cancel_future**(future\: [int](class_int.md)) [🔗](class_openxrfutureextension.md)

Cancels an in-progress future. `future` must be an `XrFutureEXT` value previously returned by an API that started an asynchronous function.

----

[bool](class_bool.md) **is_active**() |const| [🔗](class_openxrfutureextension.md)

Returns `true` if futures are available in the OpenXR runtime used. This function will only return a usable result after OpenXR has been initialized.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **register_future**(future\: [int](class_int.md), on_success\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrfutureextension.md)

Register an OpenXR Future object so we monitor for completion. `future` must be an `XrFutureEXT` value previously returned by an API that started an asynchronous function.

You can optionally specify `on_success`, it will be invoked on successful completion of the future.

Or you can use the returned [OpenXRFutureResult](class_openxrfutureresult.md) object to `await` its [OpenXRFutureResult.completed](class_openxrfutureresult.md) signal.

```
var future_result = OpenXRFutureExtension.register_future(future)
await future_result.completed
if future_result.get_status() == OpenXRFutureResult.RESULT_FINISHED:
    # Handle your success
    pass
```
