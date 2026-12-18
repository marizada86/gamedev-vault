---
title: "Thread"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_thread.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_thread.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_thread.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4bb89263f470b367fb36da917fef461fd8d733fbb05468317213797fa8a9f215
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Thread

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A unit of execution in a process.

## Description

A unit of execution in a process. Can run methods on [Object](class_object.md)s simultaneously. The use of synchronization via [Mutex](class_mutex.md) or [Semaphore](class_semaphore.md) is advised if working with shared objects.

**Warning:** To ensure proper cleanup without crashes or deadlocks, when a **Thread**'s reference count reaches zero and it is therefore destroyed, the following conditions must be met:

- It must not have any [Mutex](class_mutex.md) objects locked.

- It must not be waiting on any [Semaphore](class_semaphore.md) objects.

- [wait_to_finish()](class_thread.md) should have been called on it.

## Tutorials

- [Using multiple threads](../tutorials/performance/using_multiple_threads.md)

- [Thread-safe APIs](../tutorials/performance/thread_safe_apis.md)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Methods

| [String](class_string.md) | [get_id](class_thread.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_alive](class_thread.md)() \|const\| |
| [bool](class_bool.md) | [is_main_thread](class_thread.md)() \|static\| |
| [bool](class_bool.md) | [is_started](class_thread.md)() \|const\| |
| \|void\| | [set_thread_safety_checks_enabled](class_thread.md)(enabled\: [bool](class_bool.md)) \|static\| |
| [Error](class_@globalscope.md) | [start](class_thread.md)(callable\: [Callable](class_callable.md), priority\: [Priority](class_thread.md) = 1) |
| [Variant](class_variant.md) | [wait_to_finish](class_thread.md)() |

----

## Enumerations

enum **Priority**: [🔗](class_thread.md)

[Priority](class_thread.md) **PRIORITY_LOW** = `0`

A thread running with lower priority than normally.

[Priority](class_thread.md) **PRIORITY_NORMAL** = `1`

A thread with a standard priority.

[Priority](class_thread.md) **PRIORITY_HIGH** = `2`

A thread running with higher priority than normally.

----

## Method Descriptions

[String](class_string.md) **get_id**() |const| [🔗](class_thread.md)

Returns the current **Thread**'s ID, uniquely identifying it among all threads. If the **Thread** has not started running or if [wait_to_finish()](class_thread.md) has been called, this returns an empty string.

----

[bool](class_bool.md) **is_alive**() |const| [🔗](class_thread.md)

Returns `true` if this **Thread** is currently running the provided function. This is useful for determining if [wait_to_finish()](class_thread.md) can be called without blocking the calling thread.

To check if a **Thread** is joinable, use [is_started()](class_thread.md).

----

[bool](class_bool.md) **is_main_thread**() |static| [🔗](class_thread.md)

Returns `true` if the thread this method was called from is the main thread.

**Note:** This is a static method and isn't associated with a specific **Thread** object.

----

[bool](class_bool.md) **is_started**() |const| [🔗](class_thread.md)

Returns `true` if this **Thread** has been started. Once started, this will return `true` until it is joined using [wait_to_finish()](class_thread.md). For checking if a **Thread** is still executing its task, use [is_alive()](class_thread.md).

----

|void| **set_thread_safety_checks_enabled**(enabled\: [bool](class_bool.md)) |static| [🔗](class_thread.md)

Sets whether the thread safety checks the engine normally performs in methods of certain classes (e.g., [Node](class_node.md)) should happen **on the current thread**.

The default, for every thread, is that they are enabled (as if called with `enabled` being `true`).

Those checks are conservative. That means that they will only succeed in considering a call thread-safe (and therefore allow it to happen) if the engine can guarantee such safety.

Because of that, there may be cases where the user may want to disable them (`enabled` being `false`) to make certain operations allowed again. By doing so, it becomes the user's responsibility to ensure thread safety (e.g., by using [Mutex](class_mutex.md)) for those objects that are otherwise protected by the engine.

**Note:** This is an advanced usage of the engine. You are advised to use it only if you know what you are doing and there is no safer way.

**Note:** This is useful for scripts running on either arbitrary **Thread** objects or tasks submitted to the [WorkerThreadPool](class_workerthreadpool.md). It doesn't apply to code running during [Node](class_node.md) group processing, where the checks will be always performed.

**Note:** Even in the case of having disabled the checks in a [WorkerThreadPool](class_workerthreadpool.md) task, there's no need to re-enable them at the end. The engine will do so.

----

[Error](class_@globalscope.md) **start**(callable\: [Callable](class_callable.md), priority\: [Priority](class_thread.md) = 1) [🔗](class_thread.md)

Starts a new **Thread** that calls `callable`.

If the method takes some arguments, you can pass them using [Callable.bind()](class_callable.md).

The `priority` of the **Thread** can be changed by passing a value from the [Priority](class_thread.md) enum.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) on failure.

----

[Variant](class_variant.md) **wait_to_finish**() [🔗](class_thread.md)

Joins the **Thread** and waits for it to finish. Returns the output of the [Callable](class_callable.md) passed to [start()](class_thread.md).

Should either be used when you want to retrieve the value returned from the method called by the **Thread** or before freeing the instance that contains the **Thread**.

To determine if this can be called without blocking the calling thread, check if [is_alive()](class_thread.md) is `false`.
