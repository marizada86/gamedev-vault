---
title: "XRNode3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrnode3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrnode3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrnode3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04a235548d94691a3c96c1809c166643c7d650cf14a93030b636a7d601042ac2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRNode3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [XRAnchor3D](class_xranchor3d.md), [XRController3D](class_xrcontroller3d.md)

A 3D node that has its position automatically updated by the [XRServer](class_xrserver.md).

## Description

This node can be bound to a specific pose of an [XRPositionalTracker](class_xrpositionaltracker.md) and will automatically have its [Node3D.transform](class_node3d.md) updated by the [XRServer](class_xrserver.md). Nodes of this type must be added as children of the [XROrigin3D](class_xrorigin3d.md) node.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| --- | --- | --- |
| [StringName](class_stringname.md) | [pose](class_xrnode3d.md) | `&"default"` |
| [bool](class_bool.md) | [show_when_tracked](class_xrnode3d.md) | `false` |
| [StringName](class_stringname.md) | [tracker](class_xrnode3d.md) | `&""` |

## Methods

| [bool](class_bool.md) | [get_has_tracking_data](class_xrnode3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_is_active](class_xrnode3d.md)() \|const\| |
| [XRPose](class_xrpose.md) | [get_pose](class_xrnode3d.md)() |
| \|void\| | [trigger_haptic_pulse](class_xrnode3d.md)(action_name\: [String](class_string.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) |

----

## Signals

**tracking_changed**(tracking\: [bool](class_bool.md)) [🔗](class_xrnode3d.md)

Emitted when the [tracker](class_xrnode3d.md) starts or stops receiving updated tracking data for the [pose](class_xrnode3d.md) being tracked. The `tracking` argument indicates whether the tracker is getting updated tracking data.

----

## Property Descriptions

[StringName](class_stringname.md) **pose** = `&"default"` [🔗](class_xrnode3d.md)

- |void| **set_pose_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_pose_name**()

The name of the pose we're bound to. Which poses a tracker supports is not known during design time.

Godot defines number of standard pose names such as `aim` and `grip` but other may be configured within a given [XRInterface](class_xrinterface.md).

----

[bool](class_bool.md) **show_when_tracked** = `false` [🔗](class_xrnode3d.md)

- |void| **set_show_when_tracked**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_show_when_tracked**()

Enables showing the node when tracking starts, and hiding the node when tracking is lost.

----

[StringName](class_stringname.md) **tracker** = `&""` [🔗](class_xrnode3d.md)

- |void| **set_tracker**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_tracker**()

The name of the tracker we're bound to. Which trackers are available is not known during design time.

Godot defines a number of standard trackers such as `left_hand` and `right_hand` but others may be configured within a given [XRInterface](class_xrinterface.md).

----

## Method Descriptions

[bool](class_bool.md) **get_has_tracking_data**() |const| [🔗](class_xrnode3d.md)

Returns `true` if the [tracker](class_xrnode3d.md) has current tracking data for the [pose](class_xrnode3d.md) being tracked.

----

[bool](class_bool.md) **get_is_active**() |const| [🔗](class_xrnode3d.md)

Returns `true` if the [tracker](class_xrnode3d.md) has been registered and the [pose](class_xrnode3d.md) is being tracked.

----

[XRPose](class_xrpose.md) **get_pose**() [🔗](class_xrnode3d.md)

Returns the [XRPose](class_xrpose.md) containing the current state of the pose being tracked. This gives access to additional properties of this pose.

----

|void| **trigger_haptic_pulse**(action_name\: [String](class_string.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) [🔗](class_xrnode3d.md)

Triggers a haptic pulse on a device associated with this interface.

`action_name` is the name of the action for this pulse.

`frequency` is the frequency of the pulse, set to `0.0` to have the system use a default frequency.

`amplitude` is the amplitude of the pulse between `0.0` and `1.0`.

`duration_sec` is the duration of the pulse in seconds.

`delay_sec` is a delay in seconds before the pulse is given.
