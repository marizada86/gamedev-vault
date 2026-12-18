---
title: "AnimationNodeObserverOneShot"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeobserveroneshot.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeobserveroneshot.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeobserveroneshot.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4142d46bfbd7bb62be3e4cf7b96994ceacc507f79b48b188170ce901332a4b85
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeObserverOneShot

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [AnimationNodeObserver](class_animationnodeobserver.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Observer for events from [AnimationNodeOneShot](class_animationnodeoneshot.md) instances.

----

## Signals

**fade_in_finished**() [🔗](class_animationnodeobserveroneshot.md)

Emitted when the one-shot has finished fading in. Only emitted if fade-in time is greater than zero.

----

**fade_out_started**() [🔗](class_animationnodeobserveroneshot.md)

Emitted when the one-shot has started fading out. Only emitted if fade-out time is greater than zero.

----

**finished**() [🔗](class_animationnodeobserveroneshot.md)

Emitted when the one-shot has finished.

----

**started**() [🔗](class_animationnodeobserveroneshot.md)

Emitted when the one-shot has started.
