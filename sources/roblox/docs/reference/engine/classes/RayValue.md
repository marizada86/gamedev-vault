---
title: "RayValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RayValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RayValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RayValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cccc57fc7dffaf1240087c057b087dd75f5bf096e388fa725c23429a4cd007a3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RayValue

A container object for a single Ray.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Rays-RayValue-and-Raycasting

## Description

A RayValue is an object whose purpose is to store a single Ray. Similar to
CFrameValue, a RayValue's stored ray cannot be viewed or edited within the
Properties window within studio. Instead, use the Command bar to get and set
the value of these objects. For example, you can use a line like the one below
to create a new RayValue named "Value" within the [`Class.Workspace`](Workspace.md). It
creates a ray at (0, 50, 0) and it faces in the positive-X direction.

`Instance.new("RayValue").Value = Ray.new(Vector3.new(0, 50, 0), Vector3.new(10, 0, 0))`

Since there is no trivial way to edit rays within Studio, sometimes it is
better to use a CFrameValue instead (which can be changed through a part or
the camera). You can reconstruct a ray from a CFrame using
`Ray.new(cf.p, cf.lookVector * dist)`, where `cf` is a given CFrame and `dist`
is the length of the Ray you want to construct.

Like all "-Value" objects, this single value is stored in the Value property.
The Changed event for this (and other objects like it) will fire with the new
value being stored in the object, instead of a string representing the
property being changed.

## Properties

### RayValue.Value

The stored Ray.

The stored Ray.

- **Type:** `Ray`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### RayValue.Changed

Fired when [`Class.RayValue.Value`](RayValue.md) is changed.

This event fires whenever the [`Class.RayValue.Value`](RayValue.md) property is changed.
It will run with the new value being stored in the argument object,
instead of a string representing the property being changed.

This event, like other changed events, can be used to track when an
RayValue changes and to track the different values that it may change to.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **Code samples:** how-to-use-rayvalue-changed
- **security:** None

**Parameters**

- `value` (`Ray`) — The value after the change.

### RayValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.RayValue.Changed`](RayValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`Ray`)
