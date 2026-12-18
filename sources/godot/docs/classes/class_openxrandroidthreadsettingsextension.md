---
title: "OpenXRAndroidThreadSettingsExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrandroidthreadsettingsextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrandroidthreadsettingsextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrandroidthreadsettingsextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: da8c123e875588781d226afaebdb20528bf417062e3eaf676fe21a3e78b1af51
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRAndroidThreadSettingsExtension

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

Wraps the [XR_KHR_android_thread_settings](https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html#XR_KHR_android_thread_settings) extension.

## Description

For XR to be comfortable, it is important for applications to deliver frames quickly and consistently. In order to make sure the important application threads get their full share of time, these threads must be identified to the system, which will adjust their scheduling priority accordingly.

## Methods

| [bool](class_bool.md) | [set_application_thread_type](class_openxrandroidthreadsettingsextension.md)(thread_type\: [ThreadType](class_openxrandroidthreadsettingsextension.md), thread_id\: [int](class_int.md) = 0) |
| --- | --- |

----

## Enumerations

enum **ThreadType**: [🔗](class_openxrandroidthreadsettingsextension.md)

[ThreadType](class_openxrandroidthreadsettingsextension.md) **THREAD_TYPE_APPLICATION_MAIN** = `0`

Hints to the XR runtime that the thread is doing time critical CPU tasks.

[ThreadType](class_openxrandroidthreadsettingsextension.md) **THREAD_TYPE_APPLICATION_WORKER** = `1`

Hints to the XR runtime that the thread is doing background CPU tasks.

[ThreadType](class_openxrandroidthreadsettingsextension.md) **THREAD_TYPE_RENDERER_MAIN** = `2`

Hints to the XR runtime that the thread is doing time critical graphics device tasks.

[ThreadType](class_openxrandroidthreadsettingsextension.md) **THREAD_TYPE_RENDERER_WORKER** = `3`

Hints to the XR runtime that the thread is doing background graphics device tasks.

----

## Method Descriptions

[bool](class_bool.md) **set_application_thread_type**(thread_type\: [ThreadType](class_openxrandroidthreadsettingsextension.md), thread_id\: [int](class_int.md) = 0) [🔗](class_openxrandroidthreadsettingsextension.md)

Sets the thread type of the given thread, so that the XR runtime can adjust its scheduling priority accordingly.

`thread_id` refers to the OS thread id (ie from `gettid()`). When `thread_id` is `0`, it will set the thread type of the current thread.

**NOTE:** The id returned by [Thread.get_id()](class_thread.md) is incompatible with `thread_id`.
