---
title: "AnimationNodeObserverTransition"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeobservertransition.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeobservertransition.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeobservertransition.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f3c43acef74f9630c73e91c9df1975b5b1026796a4f8969bd04f65042f302b4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeObserverTransition

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [AnimationNodeObserver](class_animationnodeobserver.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Observer for events from [AnimationNodeTransition](class_animationnodetransition.md) instances.

----

## Signals

**state_finished**(state\: [String](class_string.md)) [🔗](class_animationnodeobservertransition.md)

Emitted when transitioning out of a state. If crossfade time is greater than zero, emits when the crossfade finishes. Otherwise, emits immediately before [state_started](class_animationnodeobservertransition.md) emits for the new state.

----

**state_started**(state\: [String](class_string.md)) [🔗](class_animationnodeobservertransition.md)

Emitted when a transition to a new state starts.
