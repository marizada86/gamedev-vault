---
title: "Tweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 343b7d4a32818cbaf90566e0bffcc14168b5fcb8d19422612213dc83c26af4b4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Tweener

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AwaitTweener](class_awaittweener.md), [CallbackTweener](class_callbacktweener.md), [IntervalTweener](class_intervaltweener.md), [MethodTweener](class_methodtweener.md), [PropertyTweener](class_propertytweener.md), [SubtweenTweener](class_subtweentweener.md)

Abstract class for all Tweeners used by [Tween](class_tween.md).

## Description

Tweeners are objects that perform a specific animating task, e.g. interpolating a property or calling a method at a given time. A **Tweener** can't be created manually, you need to use a dedicated method from [Tween](class_tween.md).

----

## Signals

**finished**() [🔗](class_tweener.md)

Emitted when the **Tweener** has just finished its job or became invalid (e.g. due to a freed object).
