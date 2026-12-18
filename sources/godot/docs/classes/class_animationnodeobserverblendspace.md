---
title: "AnimationNodeObserverBlendSpace"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeobserverblendspace.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeobserverblendspace.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeobserverblendspace.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8828178584bff9f58fcc220ddcb20284c2ccf1ed47a4fc6bd45784901709965f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeObserverBlendSpace

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [AnimationNodeObserver](class_animationnodeobserver.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Observer for events from [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md) and [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md) instances.

----

## Signals

**closest_point_changed**(closest_point_name\: [StringName](class_stringname.md)) [🔗](class_animationnodeobserverblendspace.md)

Emitted when the closest point to the current blend position changes.
