---
title: "Mutex"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_mutex.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_mutex.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_mutex.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c4463e420b0a830c004b09c32b36aa3a1de2d7d52d2375cd1c58fd6391b64213
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Mutex

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A binary [Semaphore](class_semaphore.md) for synchronization of multiple [Thread](class_thread.md)s.

## Description

A synchronization mutex (mutual exclusion). This is used to synchronize multiple [Thread](class_thread.md)s, and is equivalent to a binary [Semaphore](class_semaphore.md). It guarantees that only one thread can access a critical section at a time.

This is a reentrant mutex, meaning that it can be locked multiple times by one thread, provided it also unlocks it as many times.

**Warning:** To ensure proper cleanup without crashes or deadlocks, the following conditions must be met:

- When a **Mutex**'s reference count reaches zero and it is therefore destroyed, no threads (including the one on which the destruction will happen) must have it locked.

- When a [Thread](class_thread.md)'s reference count reaches zero and it is therefore destroyed, it must not have any mutex locked.

## Tutorials

- [Using multiple threads](../tutorials/performance/using_multiple_threads.md)

- [Thread-safe APIs](../tutorials/performance/thread_safe_apis.md)

## Methods

| \|void\| | [lock](class_mutex.md)() |
| --- | --- |
| [bool](class_bool.md) | [try_lock](class_mutex.md)() |
| \|void\| | [unlock](class_mutex.md)() |

----

## Method Descriptions

|void| **lock**() [🔗](class_mutex.md)

Locks this **Mutex**, blocks until it is unlocked by the current owner.

**Note:** This function returns without blocking if the thread already has ownership of the mutex.

----

[bool](class_bool.md) **try_lock**() [🔗](class_mutex.md)

Tries locking this **Mutex**, but does not block. Returns `true` on success, `false` otherwise.

**Note:** This function returns `true` if the thread already has ownership of the mutex.

----

|void| **unlock**() [🔗](class_mutex.md)

Unlocks this **Mutex**, leaving it to other threads.

**Note:** If a thread called [lock()](class_mutex.md) or [try_lock()](class_mutex.md) multiple times while already having ownership of the mutex, it must also call [unlock()](class_mutex.md) the same number of times in order to unlock it correctly.

**Warning:** Calling [unlock()](class_mutex.md) more times than [lock()](class_mutex.md) on a given thread, thus ending up trying to unlock a non-locked mutex, is wrong and may causes crashes or deadlocks.
