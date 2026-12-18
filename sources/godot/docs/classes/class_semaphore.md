---
title: "Semaphore"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_semaphore.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_semaphore.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_semaphore.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 555a55c74dee7391ef32fb4a8f8ac26420bcfd9bfa26690b7cd28fce4c6a5455
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Semaphore

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A synchronization mechanism used to control access to a shared resource by [Thread](class_thread.md)s.

## Description

A synchronization semaphore that can be used to synchronize multiple [Thread](class_thread.md)s. Initialized to zero on creation. For a binary version, see [Mutex](class_mutex.md).

**Warning:** Semaphores must be used carefully to avoid deadlocks.

**Warning:** To guarantee that the operating system is able to perform proper cleanup (no crashes, no deadlocks), these conditions must be met:

- When a **Semaphore**'s reference count reaches zero and it is therefore destroyed, no threads must be waiting on it.

- When a [Thread](class_thread.md)'s reference count reaches zero and it is therefore destroyed, it must not be waiting on any semaphore.

## Tutorials

- [Using multiple threads](../tutorials/performance/using_multiple_threads.md)

- [Thread-safe APIs](../tutorials/performance/thread_safe_apis.md)

## Methods

| \|void\| | [post](class_semaphore.md)(count\: [int](class_int.md) = 1) |
| --- | --- |
| [bool](class_bool.md) | [try_wait](class_semaphore.md)() |
| \|void\| | [wait](class_semaphore.md)() |

----

## Method Descriptions

|void| **post**(count\: [int](class_int.md) = 1) [🔗](class_semaphore.md)

Lowers the **Semaphore**, allowing one thread in, or more if `count` is specified.

----

[bool](class_bool.md) **try_wait**() [🔗](class_semaphore.md)

Like [wait()](class_semaphore.md), but won't block, so if the value is zero, fails immediately and returns `false`. If non-zero, it returns `true` to report success.

----

|void| **wait**() [🔗](class_semaphore.md)

Waits for the **Semaphore**, if its value is zero, blocks until non-zero.
