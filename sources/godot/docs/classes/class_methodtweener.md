---
title: "MethodTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_methodtweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_methodtweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_methodtweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f766312698b3e1484f4f6ba0e7ad2add40addd089a12c67fab0e120de8952bc5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MethodTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Interpolates an abstract value and supplies it to a method called over time.

## Description

**MethodTweener** is similar to a combination of [CallbackTweener](class_callbacktweener.md) and [PropertyTweener](class_propertytweener.md). It calls a method providing an interpolated value as a parameter. See [Tween.tween_method()](class_tween.md) for more usage information.

The tweener will finish automatically if the callback's target object is freed.

**Note:** [Tween.tween_method()](class_tween.md) is the only correct way to create **MethodTweener**. Any **MethodTweener** created manually will not function correctly.

## Methods

| [MethodTweener](class_methodtweener.md) | [set_delay](class_methodtweener.md)(delay\: [float](class_float.md)) |
| --- | --- |
| [MethodTweener](class_methodtweener.md) | [set_ease](class_methodtweener.md)(ease\: [EaseType](class_tween.md)) |
| [MethodTweener](class_methodtweener.md) | [set_trans](class_methodtweener.md)(trans\: [TransitionType](class_tween.md)) |

----

## Method Descriptions

[MethodTweener](class_methodtweener.md) **set_delay**(delay\: [float](class_float.md)) [🔗](class_methodtweener.md)

Sets the time in seconds after which the **MethodTweener** will start interpolating. By default there's no delay.

----

[MethodTweener](class_methodtweener.md) **set_ease**(ease\: [EaseType](class_tween.md)) [🔗](class_methodtweener.md)

Sets the type of used easing from [EaseType](class_tween.md). If not set, the default easing is used from the [Tween](class_tween.md) that contains this Tweener.

----

[MethodTweener](class_methodtweener.md) **set_trans**(trans\: [TransitionType](class_tween.md)) [🔗](class_methodtweener.md)

Sets the type of used transition from [TransitionType](class_tween.md). If not set, the default transition is used from the [Tween](class_tween.md) that contains this Tweener.
