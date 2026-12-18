---
title: "OpenXRFutureResult"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrfutureresult.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrfutureresult.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrfutureresult.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba1d4ff2939b3472eff4caa9d5ba5a9de3154ca2bd09b14c600557d6b003d89f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRFutureResult

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Result object tracking the asynchronous result of an OpenXR Future object.

## Description

Result object tracking the asynchronous result of an OpenXR Future object, you can use this object to track the result status.

## Methods

| \|void\| | [cancel_future](class_openxrfutureresult.md)() |
| --- | --- |
| [int](class_int.md) | [get_future](class_openxrfutureresult.md)() \|const\| |
| [Variant](class_variant.md) | [get_result_value](class_openxrfutureresult.md)() \|const\| |
| [ResultStatus](class_openxrfutureresult.md) | [get_status](class_openxrfutureresult.md)() \|const\| |
| \|void\| | [set_result_value](class_openxrfutureresult.md)(result_value\: [Variant](class_variant.md)) |

----

## Signals

**completed**(result\: [OpenXRFutureResult](class_openxrfutureresult.md)) [🔗](class_openxrfutureresult.md)

Emitted when the asynchronous function is finished or has been cancelled.

----

## Enumerations

enum **ResultStatus**: [🔗](class_openxrfutureresult.md)

[ResultStatus](class_openxrfutureresult.md) **RESULT_RUNNING** = `0`

The asynchronous function is running.

[ResultStatus](class_openxrfutureresult.md) **RESULT_FINISHED** = `1`

The asynchronous function has finished.

[ResultStatus](class_openxrfutureresult.md) **RESULT_CANCELLED** = `2`

The asynchronous function has been cancelled.

----

## Method Descriptions

|void| **cancel_future**() [🔗](class_openxrfutureresult.md)

Cancel this future, this will interrupt and stop the asynchronous function.

----

[int](class_int.md) **get_future**() |const| [🔗](class_openxrfutureresult.md)

Return the `XrFutureEXT` value this result relates to.

----

[Variant](class_variant.md) **get_result_value**() |const| [🔗](class_openxrfutureresult.md)

Returns the result value of our asynchronous function (if set by the extension). The type of this result value depends on the function being called. Consult the documentation of the relevant function.

----

[ResultStatus](class_openxrfutureresult.md) **get_status**() |const| [🔗](class_openxrfutureresult.md)

Returns the status of this result.

----

|void| **set_result_value**(result_value\: [Variant](class_variant.md)) [🔗](class_openxrfutureresult.md)

Stores the result value we expose to the user.

**Note:** This method should only be called by an OpenXR extension that implements an asynchronous function.
