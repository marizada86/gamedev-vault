---
title: "PartOperation"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PartOperation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PartOperation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PartOperation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8a6932b2836cfde97d18c3e4d8229a33f04a7edef377532a72b3e7abeeee0165
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PartOperation

An abstract class that all parts based on solid modeling inherit from.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TriangleMeshPart
- **Descendants:** IntersectOperation, NegateOperation, UnionOperation

## Description

An abstract class that all parts based on
[solid modeling](../../../parts/solid-modeling.md) inherit from.

## Properties

### PartOperation.RenderFidelity

The level of detail used to render the solid modeled part.

This property determines the level of detail that the solid modeled part
will be shown in. It can be set to the possible values of the
[`Enum.RenderFidelity`](../enums/RenderFidelity.md) enum except for
[`Performance`](../enums/RenderFidelity.md).

The default value is [`Automatic`](../enums/RenderFidelity.md), meaning
the part's detail is based on its distance from the camera as outlined in
the following table.

<table>
    <thead>
        <tr>
            <th>Distance From Camera</th>
            <th>Render Fidelity</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Less than 250 studs</td>
            <td>Highest</td>
        </tr>
        <tr>
            <td>250-500 studs</td>
            <td>Medium</td>
        </tr>
        <tr>
            <td>500 or more studs</td>
            <td>Lowest</td>
        </tr>
    </tbody>
</table>

- **Type:** `RenderFidelity`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, CSG

### PartOperation.SmoothingAngle

An angle in degrees which affects the smooth shading of a solid modeled
part.

This property represents an angle in degrees for a threshold value between
face normals on a [solid modeled](../../../parts/solid-modeling.md) part.
If the normal difference is less than the value, normals will be adjusted
to smooth the difference. While a value between 30 and 70 degrees usually
produces a good result, values between 90 and 180 are not recommended as
they may cause a "shadowing" effect on unions with sharp edges.

Note that smoothing does not affect the normals between different
materials or different colors.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, CSG

### PartOperation.TriangleCount

The number of polygons in this solid model.

The number of polygons in this solid model.

- **Type:** `int`
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, CSG

### PartOperation.UsePartColor

Sets whether the [`Class.PartOperation`](PartOperation.md) can be recolored using inherited
color properties.

Sets whether the [`Class.PartOperation`](PartOperation.md) can be recolored using the
[`Class.BasePart.Color`](BasePart.md) or [`Class.BasePart.BrickColor`](BasePart.md) properties. When
true, the entire union will be colored as per [`Color`](BasePart.md)
or [`BrickColor`](BasePart.md). When false, the parts in the
union will maintain their original colors from before the onion operation
was performed.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, CSG

## Methods

### PartOperation:SubstituteGeometry

Substitutes the geometry of this [`Class.PartOperation`](PartOperation.md) with the geometry
of another [`Class.PartOperation`](PartOperation.md).

Substitutes the geometry of this [`Class.PartOperation`](PartOperation.md) with the geometry
of another [`Class.PartOperation`](PartOperation.md). This makes it easier to utilize the
geometry of a solid modeling operation like
[`UnionAsync()`](GeometryService.md),
[`SubtractAsync()`](GeometryService.md), or
[`IntersectAsync()`](GeometryService.md) but maintain
properties, attributes, tags, and children of the main part such as
[`Attachments`](Attachment.md), [`Constraints`](Constraint.md),
[`ParticleEmitters`](ParticleEmitter.md), light objects, decals, and more.
This approach also circumvents the potential "flicker" of completely
replacing the original [`Class.PartOperation`](PartOperation.md) with another.

Note that if you're calling this method on a [`Class.PartOperation`](PartOperation.md) with
child [`Attachments`](Attachment.md) or [`Constraints`](Constraint.md),
you should calculate the affected instances with
[`CalculateConstraintsToPreserve()`](GeometryService.md),
then drop those whose recommended parent is `nil`.

- **Code samples:** PartOperation-SubstituteGeometry
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, CSG

**Parameters**

- `source` (`Instance`) — The [`Class.PartOperation`](PartOperation.md) whose geometry will substitute the geometry of this [`Class.PartOperation`](PartOperation.md).

**Returns**

- `()`
