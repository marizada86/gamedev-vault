---
title: "Support different actor area access"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/navigation/navigation_different_actor_area_access.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/navigation/navigation_different_actor_area_access.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/navigation/navigation_different_actor_area_access.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 95780a8a4202585070c52481092397da87da4741db919833856340067aafe3de
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Support different actor area access

*[image not included]*

A typical example for different area access in gameplay are doors that connect rooms
with different navigation meshes and are not accessible by all actors all the time.

Add a NavigationRegion at the door position.
Add an appropriate navigation mesh the size of the door that can connect with the surrounding navigation meshes.
In order to control access, enable / disable navigation layer bits so path queries
that use the same navigation layer bits can find a path through the "door" navigation mesh.

The bitmask can act as a set of door keys or abilities and only actors with at least
one matching and enabled bit layer in their pathfinding query will find a path through this region.
See [Using NavigationLayers](navigation_using_navigationlayers.md) for more information on how to work with navigation layers and the bitmask.

*[image not included]*

The entire "door" region can also be enabled / disable if required but if disabled will block access for all path queries.

Prefer working with navigation layers in path queries whenever possible as enabling or disabling
navigation layers on a region triggers a costly recalculation of the navigation map connections.

> **Warning**
> Changing navigation layers will only affect new path queries but not automatically update existing paths.
