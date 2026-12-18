---
title: "SelectionSphere"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelectionSphere.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelectionSphere.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelectionSphere
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f3914ffed5dfd53b3af770b6e73cb7c7a0939fa7a79c6345f5f2a0ca8ec1cf24
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionSphere

Renders a 3D sphere around its [`Adornee`](PVAdornment.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PVAdornment

## Description

`SelectionSphere` renders a 3D sphere around its
[`Adornee`](PVAdornment.md) when it is a descendant of the
[`Class.Workspace`](Workspace.md) or anywhere where GUI objects are rendered. The sphere's
geometry consists of a ring/outline in addition to a surface.
`SelectionSphere` does not capture any form of input; it is solely a visual
effect.

For an outline/fill overlay effect which covers non‑primitive geometry such as
that of a [`Class.MeshPart`](MeshPart.md), see [`Class.Highlight`](Highlight.md).

## Properties

### SelectionSphere.SurfaceColor

A [`Datatype.BrickColor`](../datatypes/BrickColor.md) version of
[`SurfaceColor3`](SelectionBox.md).

A [`Datatype.BrickColor`](../datatypes/BrickColor.md) version of
[`SurfaceColor3`](SelectionBox.md).

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated in favor of
[`SurfaceColor3`](SelectionSphere.md) which uses the more
precise [`Datatype.Color3`](../datatypes/Color3.md) data type instead of a [`Datatype.BrickColor`](../datatypes/BrickColor.md)
used by this property.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic, UI

### SelectionSphere.SurfaceColor3

Determines the color of the sphere's surface.

`SurfaceColor3` determines the color of the sphere's surface.

See also [`Color3`](SelectionSphere.md), a property of the
superclass [`Class.GuiBase3d`](GuiBase3d.md) which controls the color of the outline
rather than the surface faces.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### SelectionSphere.SurfaceTransparency

Determines the transparency of the sphere's surface.

`SurfaceTransparency` determines the transparency of the sphere's surface,
similar to the way [`Class.BasePart.Transparency`](BasePart.md) works. By default, this
property is `1` which causes the surfaces to be invisible.

See also [`Transparency`](SelectionSphere.md), a property of
the superclass [`Class.GuiBase3d`](GuiBase3d.md) which controls the transparency of the
outline rather than the surface.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
