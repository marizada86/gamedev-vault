---
title: "AudioListener3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiolistener3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiolistener3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiolistener3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fe9142cea7d3185b3e80fb3558aad3e5eced762f17610a843db58eaec04bf9c4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioListener3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Overrides the location sounds are heard from.

## Description

Once added to the scene tree and enabled using [make_current()](class_audiolistener3d.md), this node will override the location sounds are heard from. This can be used to listen from a location different from the [Camera3D](class_camera3d.md).

## Properties

| [DopplerTracking](class_audiolistener3d.md) | [doppler_tracking](class_audiolistener3d.md) | `0` |
| --- | --- | --- |

## Methods

| \|void\| | [clear_current](class_audiolistener3d.md)() |
| --- | --- |
| [Transform3D](class_transform3d.md) | [get_listener_transform](class_audiolistener3d.md)() \|const\| |
| [bool](class_bool.md) | [is_current](class_audiolistener3d.md)() \|const\| |
| \|void\| | [make_current](class_audiolistener3d.md)() |

----

## Enumerations

enum **DopplerTracking**: [🔗](class_audiolistener3d.md)

[DopplerTracking](class_audiolistener3d.md) **DOPPLER_TRACKING_DISABLED** = `0`

Disables [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) simulation (default).

[DopplerTracking](class_audiolistener3d.md) **DOPPLER_TRACKING_IDLE_STEP** = `1`

Simulate [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_process`. Changes in the relative velocity of this listener compared to those objects affect how audio is perceived (changing the audio's [AudioStreamPlayer3D.pitch_scale](class_audiostreamplayer3d.md)).

[DopplerTracking](class_audiolistener3d.md) **DOPPLER_TRACKING_PHYSICS_STEP** = `2`

Simulate [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_physics_process`. Changes in the relative velocity of this listener compared to those objects affect how audio is perceived (changing the audio's [AudioStreamPlayer3D.pitch_scale](class_audiostreamplayer3d.md)).

----

## Property Descriptions

[DopplerTracking](class_audiolistener3d.md) **doppler_tracking** = `0` [🔗](class_audiolistener3d.md)

- |void| **set_doppler_tracking**(value\: [DopplerTracking](class_audiolistener3d.md))
- [DopplerTracking](class_audiolistener3d.md) **get_doppler_tracking**()

If not [DOPPLER_TRACKING_DISABLED](class_audiolistener3d.md), this listener will simulate the [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) for objects changed in particular `_process` methods.

**Note:** The Doppler effect will only be heard on [AudioStreamPlayer3D](class_audiostreamplayer3d.md)s if [AudioStreamPlayer3D.doppler_tracking](class_audiostreamplayer3d.md) is not set to [AudioStreamPlayer3D.DOPPLER_TRACKING_DISABLED](class_audiostreamplayer3d.md).

----

## Method Descriptions

|void| **clear_current**() [🔗](class_audiolistener3d.md)

Disables the listener to use the current camera's listener instead.

----

[Transform3D](class_transform3d.md) **get_listener_transform**() |const| [🔗](class_audiolistener3d.md)

Returns the listener's global orthonormalized [Transform3D](class_transform3d.md).

----

[bool](class_bool.md) **is_current**() |const| [🔗](class_audiolistener3d.md)

Returns `true` if the listener was made current using [make_current()](class_audiolistener3d.md), `false` otherwise.

**Note:** There may be more than one AudioListener3D marked as "current" in the scene tree, but only the one that was made current last will be used.

----

|void| **make_current**() [🔗](class_audiolistener3d.md)

Enables the listener. This will override the current camera's listener.
