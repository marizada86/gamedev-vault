---
title: "AwaitTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_awaittweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_awaittweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_awaittweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4cb25201d5c51fdaac463b97edafe9d79e8b1a6da29cd85f11e492bedfa395f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AwaitTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Awaits a specified signal.

## Description

**AwaitTweener** is used to await a specified signal, allowing asynchronous steps in [Tween](class_tween.md) animation. See [Tween.tween_await()](class_tween.md) for more usage information.

The [Tweener.finished](class_tweener.md) signal is emitted when either the awaited signal is received, when timeout is reached, or when the target object is freed.

## Methods

| [AwaitTweener](class_awaittweener.md) | [set_timeout](class_awaittweener.md)(timeout\: [float](class_float.md)) |
| --- | --- |

----

## Method Descriptions

[AwaitTweener](class_awaittweener.md) **set_timeout**(timeout\: [float](class_float.md)) [🔗](class_awaittweener.md)

Sets the maximum time an **AwaitTweener** can wait for the signal. Can be used as a safeguard for signals that may never be emitted. If not specified, the tweener will wait indefinitely.
