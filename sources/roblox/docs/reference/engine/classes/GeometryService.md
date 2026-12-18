---
title: "GeometryService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GeometryService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GeometryService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GeometryService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f73b477593edb35e350165a799c2b6008497770c3203b169f9badf7567840c36
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GeometryService

Service containing geometric operations.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Service containing geometric operations not directly related to specific
objects.

## Methods

### GeometryService:CalculateConstraintsToPreserve

Returns a table of [`Constraints`](Constraint.md) and
[`Attachments`](Attachment.md) which you may choose to preserve, along
with their respective parents.

Returns a table of [`Constraints`](Constraint.md) and
[`Attachments`](Attachment.md) which you may choose to preserve, along
with their respective parents. Iterating over this table lets you decide
whether to reparent recommended constraints and attachments to their
respective parents.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Code samples:** GeometryService-CalculateConstraintsToPreserve
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `source` (`Instance`) — An original object that the solid modeling operation was performed on, for example `part` in [`UnionAsync()`](GeometryService.md).
- `destination` (`Array`) — Array of resulting [`BaseParts`](BasePart.md) from the solid modeling operation, for example the results of [`UnionAsync()`](GeometryService.md).
- `options` (`Dictionary`, default `nil`) — Options dictionary for the method: - `tolerance` — The distance tolerance, in regards to   [`Class.Attachment`](Attachment.md) preservation, between the attachment and the   closest point on the original part's surface versus the closest   point on the resulting part's surface. If the resulting distance   following the solid modeling operation is greater than this value,   the [`Parent`](Instance.md) of attachments and their   associated constraints will be `nil` in the returned recommendation   table. - `weldConstraintPreserve` — A [`Enum.WeldConstraintPreserve`](../enums/WeldConstraintPreserve.md) enum   value describing how [`WeldConstraints`](WeldConstraint.md) are   preserved in the resulting recommendation table. - `dropAttachmentsWithoutConstraints` — Boolean with default of   `true`. If set to `false`, [`Attachments`](Attachment.md) that have   no [`Constraints`](Constraint.md) will be preserved.

**Returns**

- `Array` — Table containing information for general case [`Constraints`](Constraint.md), [`NoCollisionConstraints`](NoCollisionConstraint.md), and [`WeldConstraints`](WeldConstraint.md). In cases where an [`Class.Attachment`](Attachment.md) or [`Class.Constraint`](Constraint.md) should be dropped, its respective parent will be `nil`. For general case [`Constraints`](Constraint.md) such as [`Class.HingeConstraint`](HingeConstraint.md): <table size="small"> <thead>   <tr>     <th>Key</th>     <th>Type</th>   </tr> </thead> <tbody>   <tr>     <td><code>Attachment</code></td>     <td><code>Class.Attachment</code></td>   </tr>   <tr>     <td><code>Constraint</code></td>     <td><code>Class.Constraint</code> or <code>nil</code></td>   </tr>   <tr>     <td><code>AttachmentParent</code></td>     <td><code>Class.BasePart</code> or <code>nil</code></td>   </tr>   <tr>     <td><code>ConstraintParent</code></td>     <td><code>Class.BasePart</code> or <code>nil</code></td>   </tr> </tbody> </table> For [`WeldConstraints`](WeldConstraint.md): <table size="small"> <thead>   <tr>     <th>Key</th>     <th>Type</th>   </tr> </thead> <tbody>   <tr>     <td><code>WeldConstraint</code></td>     <td><code>Class.WeldConstraint</code></td>   </tr>   <tr>     <td><code>WeldConstraintParent</code></td>     <td><code>Class.BasePart</code> or <code>nil</code></td>   </tr>   <tr>     <td><code>WeldConstraintPart0</code></td>     <td><code>Class.BasePart</code></td>   </tr>   <tr>     <td><code>WeldConstraintPart1</code></td>     <td><code>Class.BasePart</code></td>   </tr> </tbody> </table> For [`NoCollisionConstraints`](NoCollisionConstraint.md): <table size="small"> <thead>   <tr>     <th>Key</th>     <th>Type</th>   </tr> </thead> <tbody>   <tr>     <td><code>NoCollisionConstraint</code></td>     <td><code>Class.NoCollisionConstraint</code></td>   </tr>   <tr>     <td><code>NoCollisionConstraintParent</code></td>     <td><code>Class.BasePart</code> or <code>nil</code></td>   </tr>   <tr>     <td><code>NoCollisionConstraintPart0</code></td>     <td><code>Class.BasePart</code></td>   </tr>   <tr>     <td><code>NoCollisionConstraintPart1</code></td>     <td><code>Class.BasePart</code></td>   </tr> </tbody> </table>

### GeometryService:FragmentAsync

Breaks a [`Class.BasePart`](BasePart.md) into multiple [`Class.MeshPart`](MeshPart.md) instances,
according to the pattern of points passed in, by using voronoi
decomposition.

Breaks a [`Class.BasePart`](BasePart.md) into multiple [`Class.MeshPart`](MeshPart.md) instances,
according to the pattern of points passed in, by using voronoi
decomposition. [`Class.Terrain`](Terrain.md) is not supported. Similar to
[`Clone()`](Instance.md), the returned parts have no set
[`Parent`](Instance.md).

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-FragmentAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`BasePart`) — A [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) to operate on.
- `sites` (`Array`) — Array of `Vector3` defining the site positions. Each site will become a separate part. You can also provide a jagged 2D array of `Vector3` by including inner arrays of `Vector3` as elements of the outer array. Each inner array will have all of its voronoi cells merged into a single part. [`Class.GeometryService:GenerateFragmentSites`](GeometryService.md) can be used to easily create this input.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts, with one caveat: If a 2D array of sites is   provided, this collision fidelity will only be applied to parts   which came from more than one site. The others will be given `Hull`   precision. - `RenderFidelity` — The value of   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts. - `SplitApart` — Boolean controlling whether a part should be split   into multiple parts if it contains multiple connected components.   Default is `true` (split).

**Returns**

- `Array` — Array of [`Class.MeshPart`](MeshPart.md) along with mapping info. Each array element is a Dictionary with two elements: `{ “Instance”: instance, “Index”: index }`. `Index` is the index in the outer array of sites; in other words, it tells you which group of sites this instance came from. Note that it is possible for multiple instances to have the same index, if SplitApart is `true`.

### GeometryService:GenerateFragmentSites

Provides an array of positions which can easily be passed into
`FragmentAsync` to perform simple types of destruction.

Provides an array of positions which can easily be passed into
[`FragmentAsync()`](GeometryService.md) to perform common
types of destruction: Fragmenting an entire [`Class.BasePart`](BasePart.md) into pieces,
or a localized area of a [`Class.BasePart`](BasePart.md) into pieces.

The positions outputted are partially random, so the output should not be
relied on to look exactly the same as the first time it is run with the
same parameters.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.
Luau code to mimic this API has also been provided on that page, which can
be freely modified if a slightly different effect is desired.

- **Code samples:** GeometryService-GenerateFragmentSites
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`BasePart`) — The [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) which you are planning to pass into [`FragmentAsync()`](GeometryService.md). This is necessary to make the fragment site generation and the subsequent [`FragmentAsync()`](GeometryService.md) call efficient.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `SiteSpacing` — The approximate distance between sites, which   directly corresponds to the diameter of the resulting fragments. If   not specified, a reasonable value will be chosen. - `Origin` — If provided, this will be the center of the area to be   fragmented. If not provided, the entire object will be fragmented. - `Radius` — If provided, this will be the center of the area to be   fragmented. Either `Origin` and `Radius` should both be provided, or   neither.

**Returns**

- `Array` — An array of `Vector3` which is typically passed into [`FragmentAsync()`](GeometryService.md). The output depends on the options provided. If `Origin` and `Radius` are provided, then the output array will contain several `Vector3` elements which will all be located within the radius, but the first element of the array will be an inner array containing many `Vector3` sites which are outside the radius. If `Origin` and `Radius` are not provided, the output will simply be an array of `Vector3` positions within the extents of the input `part`.

### GeometryService:IntersectAsync

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) from the intersecting geometry of multiple
parts.

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) from the intersecting geometry of multiple
parts. Primitive [`Parts`](Part.md), [`PartOperations`](PartOperation.md),
and [`MeshParts`](MeshPart.md) are supported as inputs, but not
[`Class.Terrain`](Terrain.md).

Similarly to [`Clone()`](Instance.md), the returned parts have no
set [`Parent`](Instance.md). In most cases, you should parent the
results to the same place as the main part, then
[`Destroy()`](Instance.md) the original parts.

This function replaces [`Class.BasePart:IntersectAsync()`](BasePart.md). Go to that page
for a description of the differences.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-IntersectAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`Instance`) — Main [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) to operate on.
- `parts` (`Array`) — Array of other parts to intersect with the main part.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts. - `RenderFidelity` — The value of   [`RenderFidelity`](PartOperation.md) or   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts. - `SplitApart` — Boolean controlling whether the objects should all be   kept together or properly split apart. Default is `true` (split).

**Returns**

- `Array` — One or more [`PartOperations`](PartOperation.md) or [`MeshParts`](MeshPart.md). If the input contained any [`MeshParts`](MeshPart.md), then the results will always be [`MeshParts`](MeshPart.md).

### GeometryService:SubtractAsync

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) from one part minus the space occupied by other
parts.

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) consisting of the space occupied by one part
minus the space occupied by the other parts. Primitive [`Parts`](Part.md),
[`PartOperations`](PartOperation.md), and [`MeshParts`](MeshPart.md) are
supported as inputs, but not [`Class.Terrain`](Terrain.md).

Similarly to [`Clone()`](Instance.md), the returned parts have no
set [`Parent`](Instance.md). In most cases, you should parent the
results to the same place as the main part, then
[`Destroy()`](Instance.md) the original parts.

This function replaces [`Class.BasePart:SubtractAsync()`](BasePart.md). Go to that page
for a description of the differences.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-SubtractAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`Instance`) — Main [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) to operate on.
- `parts` (`Array`) — Array of parts to subtract from the main part.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts. - `RenderFidelity` — The value of   [`RenderFidelity`](PartOperation.md) or   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts. - `SplitApart` — Boolean controlling whether the objects should all be   kept together or properly split apart. Default is `true` (split).

**Returns**

- `Array` — One or more [`PartOperations`](PartOperation.md) or [`MeshParts`](MeshPart.md). If the input contained any [`MeshParts`](MeshPart.md), then the results will always be [`MeshParts`](MeshPart.md).

### GeometryService:SplitApartAsync

Splits each [`Class.PartOperation`](PartOperation.md) or [`Class.MeshPart`](MeshPart.md) into one part per
disconnected solid region.

Splits each input into disconnected solid regions. [`Class.MeshPart`](MeshPart.md) inputs
produce [`Class.MeshPart`](MeshPart.md) pieces; [`Class.PartOperation`](PartOperation.md) inputs produce
[`Class.PartOperation`](PartOperation.md) pieces. When history is preserved in Studio, pieces
split from a [`Class.UnionOperation`](UnionOperation.md) or [`Class.IntersectOperation`](IntersectOperation.md) are
[`UnionOperations`](UnionOperation.md) that keep the input as their
history, so Separate restores it. Like
[`UnionAsync()`](GeometryService.md) with `SplitApart`,
normalization may drop degenerate slivers.

The inputs are unchanged, and returned parts have no set
[`Parent`](Instance.md).

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-SplitApartAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `parts` (`Array`) — Array of [`Class.PartOperation`](PartOperation.md) and [`Class.MeshPart`](MeshPart.md) instances to split independently. [`Class.NegateOperation`](NegateOperation.md) is not supported.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts. - `RenderFidelity` — The value of   [`RenderFidelity`](PartOperation.md) or   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts. - `UseOffCenterCoordinates` — Boolean, default `true`. Keeps each   input's [`CFrame`](BasePart.md) for its pieces; `false`   centers each piece's frame on its geometry.

**Returns**

- `Array` — Array of dictionaries `{ “Instance”: instance, “Index”: index }`, where `Index` is the 1-based position of the source input in `parts`. Inputs with a single connected solid produce no entries.

### GeometryService:SweepPartAsync

Creates a [`Class.MeshPart`](MeshPart.md) which has the shape of the input part
stretched/dragged through the given set of `CFrame` positions.

Creates a [`Class.MeshPart`](MeshPart.md) which has the shape of the input part
stretched/dragged through the given set of `CFrame` positions. The exact
shape of the result is defined as the union of the convex hulls of each
adjacent pair of `CFrames`.

If a single `CFrame` is provided, the result will be a convex hull of the
input part.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-SweepPartAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`BasePart`) — A [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) to operate on.
- `cframes` (`Array`) — Array of coordinate frames to sweep parts through.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts. - `RenderFidelity` — The value of   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts.

**Returns**

- `MeshPart` — A new [`Class.MeshPart`](MeshPart.md) with the swept geometry.

### GeometryService:UnionAsync

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) from one part plus the space occupied by other
parts.

Creates one or more [`PartOperations`](PartOperation.md) or
[`MeshParts`](MeshPart.md) consisting of the space occupied by one part
plus the space occupied by the other parts. Primitive [`Parts`](Part.md),
[`PartOperations`](PartOperation.md), and [`MeshParts`](MeshPart.md) are
supported as inputs, but not [`Class.Terrain`](Terrain.md).

Similarly to [`Clone()`](Instance.md), the returned parts have no
set [`Parent`](Instance.md). In most cases, you should parent the
results to the same place as the main part, then
[`Destroy()`](Instance.md) the original parts.

This function replaces [`Class.BasePart:UnionAsync()`](BasePart.md). Go to that page for
a description of the differences.

For more information and detailed examples, see
https://create.roblox.com/docs/parts/solid-modeling#in-experience-solid-modeling.

- **Tags:** Yields
- **Code samples:** GeometryService-UnionAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `part` (`Instance`) — Main [`Class.Part`](Part.md), [`Class.PartOperation`](PartOperation.md), or [`Class.MeshPart`](MeshPart.md) to operate on.
- `parts` (`Array`) — Array of parts to union with the main part.
- `options` (`Dictionary`, default `nil`) — Options table containing all the controls for the method: - `CollisionFidelity` — The value of   [`CollisionFidelity`](TriangleMeshPart.md) in the   resulting parts. - `RenderFidelity` — The value of   [`RenderFidelity`](PartOperation.md) or   [`RenderFidelity`](MeshPart.md) in the resulting   parts. - `FluidFidelity` — The value of   [`FluidFidelity`](TriangleMeshPart.md) in the   resulting parts. - `SplitApart` — Boolean controlling whether the objects should all be   kept together or properly split apart. Default is `true` (split).

**Returns**

- `Array` — One or more [`PartOperations`](PartOperation.md) or [`MeshParts`](MeshPart.md). If the input contained any [`MeshParts`](MeshPart.md), then the results will always be [`MeshParts`](MeshPart.md).
