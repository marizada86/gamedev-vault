---
title: "EditableMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/EditableMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/EditableMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/EditableMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b2c87b9cf775b06e4c4998442da16805bb7ac4ffa42894d36fbc50726b1d081f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EditableMesh

Object which allows for the runtime creation and manipulation of meshes.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable

## Description

`EditableMesh` changes the applied visual mesh when linked to a
[`Class.MeshPart`](MeshPart.md), allowing for querying and modification of the mesh both in
Studio and in-game.

###### Enabling for published games

For security purposes, using `EditableMesh` fails by default in published
games. To enable it, open the
[Creator Dashboard](https://create.roblox.com/dashboard/creations), go to the
game's **Configure**&nbsp;⟩ **Settings**, and toggle on **Enable Mesh / Image
APIs**. Alternatively, in Studio, open **Experience Settings** and toggle on
**Allow Mesh / Image APIs** under **Security**. Remember to review the
[Terms of Use](https://en.help.roblox.com/hc/en-us/articles/115004647846-Roblox-Terms-of-Use#creators-restrictions-on-use)
before enabling the toggle.

###### Permissions

To prevent misuse, [`Class.AssetService:CreateEditableMeshAsync()`](AssetService.md) only allows
you to load and edit mesh assets if any of the following is true:

- Owned by or explicitly shared with the game owner.
- Owned by or explicitly shared with the logged in Studio user.
- Owned by or explicitly shared with the logged in player if the
  `EditableMesh` is on the client side.
- Owned by a group where the game owner, Studio user, or player has a role
  with permission to edit the group's assets. See
  [Roles and permissions](../../../projects/groups.md#roles-and-permissions)
  for more information.

See [Grant permissions](../../../projects/assets/privacy.md#grant-permissions)
to learn how to share assets with users or groups.

The APIs throw an error if they are used to load an asset that does not meet
the criteria above.

###### Memory limits

Editable assets are currently expensive for memory usage. To minimize its
impact on client performance, `EditableMesh` has strict client-side memory
budgets, although the server, Studio, and plugins operate with unlimited
memory. Using [`FixedSize`](EditableMesh.md) may help you stay
within the memory budget and, in some scenarios, linking one `EditableMesh` to
multiple [`MeshParts`](MeshPart.md) (multi-referencing) can help with memory
optimization.

If an `EditableMesh` no longer changes, you can save a significant amount of
memory budget by converting it to [`Opaque`](../enums/ContentSourceType.md) content with
[`Class.AssetService:CreateDataModelContentAsync()`](AssetService.md). Use the returned
[`Datatype.Content`](../datatypes/Content.md) in place of the `EditableMesh`, then call
[`Destroy()`](EditableMesh.md) to release the editable copy. To edit
the mesh again, pass the opaque content to
[`Class.AssetService:CreateEditableMeshAsync()`](AssetService.md).

###### Creation and display

An `EditableMesh` can be created from an existing [`Datatype.Content`](../datatypes/Content.md) of a
[`Class.MeshPart`](MeshPart.md) or a mesh ID using
[`Class.AssetService:CreateEditableMeshAsync()`](AssetService.md), or a blank `EditableMesh` can
be created with [`Class.AssetService:CreateEditableMesh()`](AssetService.md). It can then be
displayed, modified, and its collision model updated. Not all of the steps are
necessary; for example, you might want to create an `EditableMesh` just to
raycast without ever displaying it.

```lua
local AssetService = game:GetService("AssetService")

-- Create empty EditableMesh
local editableMesh = AssetService:CreateEditableMesh()

-- Create EditableMesh from asset ID
local editableMeshFromAsset = nil
local success, errorMessage = pcall(function()
	editableMeshFromAsset = AssetService:CreateEditableMeshAsync(Content.fromAssetId(ASSET_ID))
end)

-- Create EditableMesh from another EditableMesh
local editableMeshFromAnother = nil
local success, errorMessage = pcall(function()
	editableMeshFromAnother = AssetService:CreateEditableMeshAsync(Content.fromObject(OTHER_EDITABLE_MESH))
end)

-- Create EditableMesh from MeshPart
local editableMeshFromMeshPart = nil
local success, errorMessage = pcall(function()
	editableMeshFromMeshPart = AssetService:CreateEditableMeshAsync(MESH_PART.MeshContent)
end)
```

An `EditableMesh` is displayed when it's linked to a new [`Class.MeshPart`](MeshPart.md),
through [`Class.AssetService:CreateMeshPartAsync()`](AssetService.md). You can create more
[`Class.MeshPart`](MeshPart.md) instances that reference the same `EditableMesh`
[`Datatype.Content`](../datatypes/Content.md), or link to an existing [`Class.MeshPart`](MeshPart.md) through
[`Class.MeshPart:ApplyMesh()`](MeshPart.md).

```lua
local AssetService = game:GetService("AssetService")
local Workspace = game:GetService("Workspace")

-- Create EditableMesh from asset ID
local editableMeshFromAsset = nil
local success, errorMessage = pcall(function()
	editableMeshFromAsset = AssetService:CreateEditableMeshAsync(Content.fromAssetId(ASSET_ID))
end)

-- Create new MeshPart linked to the EditableMesh
local newMeshPart = nil
local success, errorMessage = pcall(function()
	newMeshPart = AssetService:CreateMeshPartAsync(Content.fromObject(editableMeshFromAsset))
end)

-- Alternatively, link the new MeshPart created above to an existing MeshPart
local existingMeshPart = Workspace:FindFirstChild("EXISTING_MESH_PART")
existingMeshPart:ApplyMesh(newMeshPart)
```

To recalculate collision and fluid geometry after editing, you can again call
[`Class.AssetService:CreateMeshPartAsync()`](AssetService.md) and [`Class.MeshPart:ApplyMesh()`](MeshPart.md) to
update an existing [`Class.MeshPart`](MeshPart.md). It's generally recommended to do this at
the end of a conceptual edit, not after individual calls to methods that
manipulate geometry. Visual changes to the mesh will always be immediately
reflected by the engine, without the need to call
[`Class.AssetService:CreateMeshPartAsync()`](AssetService.md).

###### Fixed-size meshes

When creating an `EditableMesh` from an existing mesh asset (via
[`Class.AssetService:CreateEditableMeshAsync()`](AssetService.md)), the resulting editable mesh
is fixed-size by default. Fixed-size meshes are more efficient in terms of
memory but you cannot change the number of vertices, faces, or attributes.
Only the values of vertex attributes and positions can be edited.

```lua
local AssetService = game:GetService("AssetService")

-- Create EditableMesh without fixed-size default
local editableMeshFromAsset = nil
local success, errorMessage = pcall(function()
	editableMeshFromAsset = AssetService:CreateEditableMeshAsync(Content.fromAssetId(ASSET_ID), {FixedSize = false})
end)
```

###### Stable IDs

Many `EditableMesh` methods take **vertex**, **normal**, **UV**, **color** and
**face** IDs. These are represented as integers in Luau but they require some
special handling. The main difference is that IDs are stable and they remain
the same even if other parts of the mesh change. For example, if an
`EditableMesh` has five vertices `{1, 2, 3, 4, 5}` and you remove vertex `4`,
the new vertices will be `{1, 2, 3, 5}`.

Note that the IDs are not guaranteed to be in order and there may be holes in
the numbering, so when iterating through vertices or faces, you should iterate
through the table returned by [`GetVertices()`](EditableMesh.md)
or [`GetFaces()`](EditableMesh.md).

For debugging purposes, it can be very helpful to get a more readable string
for a stable ID with [`IdDebugString()`](EditableMesh.md).

###### Split vertex attributes

A **vertex** is a corner of a face, and topologically connects faces together.
Each vertex has a single **position**, while its **normal**, **UV
coordinate**, and **color** (with transparency) are stored per face corner. A
vertex shared by multiple faces can use the same values on every face, or
different values on each.

Sometimes it's useful for all faces that touch a vertex to use the same
attribute values, but sometimes you'll want different faces to use different
attribute values on the same vertex. For example, on a smooth sphere, each
vertex will only have a single normal. In contrast, at the corner of a cube,
the vertex will have 3 different normals (one for each adjacent face). You can
also have seams in the UV coordinates or sharp changes in the vertex colors.

When creating faces with [`AddFace()`](EditableMesh.md) or
[`AddTriangle()`](EditableMesh.md), each corner of the new face
is automatically assigned a normal, UV, and color attribute. If a vertex
already belongs to an existing face, the new face **reuses** that vertex's
existing attributes (producing smooth shading and continuous UVs). If the
vertex is new, fresh attribute IDs are created with default values
(auto-computed normal, UV of `(0, 0)`, white color). To create a seam, you
should create new attributes and set them on the face. For example, this code
will create a sharp cube:

```lua
local AssetService = game:GetService("AssetService")

-- Given 4 vertex IDs, adds a new normal and a quad face, making a sharp quad
local function addSharpQuad(editableMesh, vid0, vid1, vid2, vid3)
	local nid = editableMesh:AddNormal() -- This creates a normal ID which is automatically computed

	local fid = editableMesh:AddFace(vid0, vid1, vid2, vid3)
	editableMesh:SetFaceNormals(fid, {nid, nid, nid, nid})
end

-- Makes a cube with creased edges between the 6 sides
local function makeSharpCube()
	local editableMesh = AssetService:CreateEditableMesh()

	local v1 = editableMesh:AddVertex(Vector3.new(0, 0, 0))
	local v2 = editableMesh:AddVertex(Vector3.new(1, 0, 0))
	local v3 = editableMesh:AddVertex(Vector3.new(0, 1, 0))
	local v4 = editableMesh:AddVertex(Vector3.new(1, 1, 0))
	local v5 = editableMesh:AddVertex(Vector3.new(0, 0, 1))
	local v6 = editableMesh:AddVertex(Vector3.new(1, 0, 1))
	local v7 = editableMesh:AddVertex(Vector3.new(0, 1, 1))
	local v8 = editableMesh:AddVertex(Vector3.new(1, 1, 1))

	addSharpQuad(editableMesh, v5, v6, v8, v7) -- Front
	addSharpQuad(editableMesh, v1, v3, v4, v2) -- Back
	addSharpQuad(editableMesh, v1, v5, v7, v3) -- Left
	addSharpQuad(editableMesh, v2, v4, v8, v6) -- Right
	addSharpQuad(editableMesh, v1, v2, v6, v5) -- Bottom
	addSharpQuad(editableMesh, v3, v7, v8, v4) -- Top

	editableMesh:RemoveUnused()
	return editableMesh
end
```

###### Winding

Mesh faces have a front side and a back side. When drawing meshes, only the
front of the faces are drawn by default, although you can change this by
setting the mesh' [`DoubleSided`](MeshPart.md) property to `true`.

The order of the vertices around the face determines whether you are looking
at the front or the back. The front of the face is visible when the vertices
go counterclockwise around it.

*[image not included: Order of the vertices around the face]*

###### FACS poses

Animatable heads use the Facial Action Coding System (FACS). See the
[FACS poses reference](../../../avatar/dynamic-heads/facs-poses-reference.md)
for helpful information when using
[`GetFacsPoses()`](EditableMesh.md) and similar methods.

Each FACS pose is specified by an [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) value. For the FACS
pose, virtual bones can each have a [`Datatype.CFrame`](../datatypes/CFrame.md) that transforms the
bones' initial [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh into the
[`Datatype.CFrame`](../datatypes/CFrame.md) for that FACS action unit's pose. All bone
[`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

These FACS poses are blended together during animation. Sometimes, the
blending of the base poses produces poor results. In those cases, you can
override the blending of specific combinations of base poses with a
[corrective pose](../../../art/characters/facial-animation/create-basic-heads.md#combination-poses)
that is more pleasing. A corrective pose is specified by 2 or 3
[`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values. Like a base FACS pose, for a corrective pose,
virtual bones can each have a [`Datatype.CFrame`](../datatypes/CFrame.md) that transforms the bones'
initial [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh into the
[`Datatype.CFrame`](../datatypes/CFrame.md) for that FACS corrective.

Please note that corrective poses that operate on both left and right action
units are not currently expressible. For example, using `LeftCheekPuff` and
`RightEyeClosed` together in a corrective pose is not currently possible.

###### Batching

The **batch** methods let you create, read, update, and remove many mesh
elements in a single call instead of invoking the singular methods
([`AddVertex()`](EditableMesh.md),
[`SetPosition()`](EditableMesh.md),
[`GetColor()`](EditableMesh.md), and so on) once per element.
Batching your mesh operations is typically much more performant than handling
them one by one.

Rather than one method per attribute, each batch method shares a small set of
general entry points and uses an [`Enum.MeshAttribute`](../enums/MeshAttribute.md) value (or the type
already encoded in each mesh ID) to determine which attribute you mean. For
example, [`BatchSetValues()`](EditableMesh.md) sets positions
when called with vertex IDs, but sets normals when called with normal IDs. You
cannot mix-and-match ID types within a single call.

Batch setters take parallel arrays: element `i` of every argument array
describes the same logical operation. In
[`BatchSetValues(ids, values)`](EditableMesh.md), `values[i]`
is written to `ids[i]`. All argument arrays must be the same length or the
call errors. Batch getters take an array of IDs and return results in the same
order.

If a mesh ID is invalid, batching still applies updates to all elements before
the invalid ID, then stops.

###### Limitations

`EditableMesh` currently has a limit of 60,000 vertices and 20,000 triangles.
Faces can be triangles or quads, and each quad counts as 2 triangles toward
the triangle limit. Attempting to add too many vertices or triangles will
cause an error.

## Properties

### EditableMesh.FixedSize

Returns `true` if a mesh is fixed-size.

Fixed-sized meshes allow changing the values of vertex attributes but do
not allow vertices and faces to be added or deleted.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DynamicGeneration

## Methods

### EditableMesh:AddBone

Adds a new bone and returns a bone ID.

Adds a new bone to the mesh and returns a bone ID that persists across
topology changes. An error is thrown if the bone name is already in use,
the parent ID is invalid, or the mesh already contains the maximum number
of bones.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneProperties` (`Dictionary`) — Options table containing bone parameters: - `Name` — A string that specifies the bone name. Note that all bone   names in a mesh must be unique, and the maximum length is 100   characters. - `ParentId` — Optional bone ID of the new bone's parent. - `CFrame` — Initial [`Datatype.CFrame`](../datatypes/CFrame.md) of the bone in the bind pose of   the mesh, in the mesh's local space. - `Virtual` — Boolean that specifies whether this bone is virtual.   Virtual bones can only be bound to a [`Class.FaceControls`](FaceControls.md) instance.

**Returns**

- `int64` — Bone ID of the new bone.

### EditableMesh:AddColor

Adds a new color to the geometry and returns a color ID.

Adds a new vertex color attribute to the mesh and returns a color ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `color` (`Color3`) — The new color.
- `alpha` (`float`) — The color alpha (transparency). `0` is fully transparent, and `1` is fully opaque.

**Returns**

- `int64` — Color ID of the new color.

### EditableMesh:AddFace

Adds a new triangle or quad face to the mesh and returns a face ID.

Adds a new face from the given vertex IDs and returns a stable face ID. A
face is either a **triangle** (3 vertex IDs) or a **quad** (4 vertex IDs);
any other count throws an error. For adding triangles specifically, this
method is equivalent to [`AddTriangle()`](EditableMesh.md).

For rendering and collision, each quad is internally split into 2
triangles, so a quad counts as 2 triangles toward the mesh's triangle
limit.

###### Automatic attribute assignment

`AddFace()` only takes vertex IDs as arguments. For each vertex of the new
face, it automatically assigns normal, UV, and color attributes using the
following logic:

- If the vertex **already belongs to another face**, the new face corner
  **reuses** the same normal, UV, and color IDs from the existing face.
  This produces smooth shading and continuous UVs across adjacent faces by
  default.
- If the vertex **does not yet belong to any face**, new normal, UV, and
  color IDs are created with default values (auto-computed normal, UV
  coordinate of `(0, 0)`, and white color).

*[image not included: Two adjacent faces sharing vertex attribute IDs at their common vertices]*

###### Overriding attributes after adding a face

The auto-assigned attributes can be customized after adding a face. The
approach depends on whether you want to change attribute **values** while
keeping the topology intact, or create entirely new attribute IDs to add
or remove **seams** between faces.

**To change values in-place**, retrieve the auto-created IDs with methods
like [`GetVertexFaceUV()`](EditableMesh.md) and set
their values directly. This is more performant and avoids leaving unused
IDs in the mesh:

```lua
-- Create a triangle
local faceId = editableMesh:AddFace(v0, v1, v2)

-- Get the UV IDs that were automatically created
local uvId0 = editableMesh:GetVertexFaceUV(v0, faceId)
local uvId1 = editableMesh:GetVertexFaceUV(v1, faceId)
local uvId2 = editableMesh:GetVertexFaceUV(v2, faceId)

-- Set UV values on those existing UV IDs
editableMesh:SetUV(uvId0, Vector2.new(0, 0))
editableMesh:SetUV(uvId1, Vector2.new(1, 0))
editableMesh:SetUV(uvId2, Vector2.new(0, 1))
```

**To create a seam** — where the same vertex needs different attribute
values on different faces (for example, a UV seam or a sharp edge) —
create new attribute IDs with [`AddUV()`](EditableMesh.md),
[`AddNormal()`](EditableMesh.md), or
[`AddColor()`](EditableMesh.md), then assign them to the face
with [`SetFaceUVs()`](EditableMesh.md),
[`SetFaceNormals()`](EditableMesh.md), or
[`SetFaceColors()`](EditableMesh.md):

```lua
-- Create a triangle
local faceId = editableMesh:AddFace(v0, v1, v2)

-- Create new UV IDs with custom coordinates
local uv0 = editableMesh:AddUV(Vector2.new(0, 0))
local uv1 = editableMesh:AddUV(Vector2.new(1, 0))
local uv2 = editableMesh:AddUV(Vector2.new(0, 1))

-- Replace the face's UV IDs (creates a seam if the vertex had different UVs on another face)
editableMesh:SetFaceUVs(faceId, {uv0, uv1, uv2})
```

###### Normal sharing and smooth vs. sharp edges

Because new faces reuse normal IDs from adjacent faces by default, meshes
appear smooth. To create a **sharp edge** (crease) between faces, create a
separate normal ID for each face and assign it with
[`SetFaceNormals()`](EditableMesh.md):

*[image not included: Two adjacent faces with separate normal IDs producing flat shading]*

```lua
-- Two triangles sharing vertices v0 and v1, but with a sharp edge between them
local fid1 = editableMesh:AddFace(v0, v1, v2)
local fid2 = editableMesh:AddFace(v0, v3, v1)

-- Create separate normals for each face to produce a hard edge
local n1 = editableMesh:AddNormal() -- Auto-computed for fid1
local n2 = editableMesh:AddNormal() -- Auto-computed for fid2
editableMesh:SetFaceNormals(fid1, {n1, n1, n1})
editableMesh:SetFaceNormals(fid2, {n2, n2, n2})
```

See also [`SetNormal()`](EditableMesh.md) to manually specify
a normal vector, and [`ResetNormal()`](EditableMesh.md) to
revert a normal back to automatic computation.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexIds` (`Tuple`) — The new face's vertex IDs passed as separate arguments in order around the face. Provide 3 IDs to create a triangle or 4 IDs to create a quad.

**Returns**

- `int64` — Face ID of the new face.

### EditableMesh:AddNormal

Adds a new normal to the geometry and returns a normal ID.

Adds a new normal to the geometry and returns a normal ID. If the normal
value isn't specified, the normal will be automatically calculated.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `normal` (`Vector3?`) — The normal vector. If the normal value isn't specified, the normal will be automatically calculated.

**Returns**

- `int64` — Normal ID of the new normal.

### EditableMesh:AddTriangle

Adds a new triangle to the mesh and returns a face ID.

Adds a new triangle to the mesh and returns a stable face ID. This is
equivalent to calling [`AddFace()`](EditableMesh.md) with 3
vertex IDs.

See [`AddFace()`](EditableMesh.md) for information on how all
faces are added, including those added by
[`AddTriangle()`](EditableMesh.md). This includes details
related to automatic attribute assignment, overriding attributes, and
more.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId0` (`int64`) — ID of the first vertex of the triangle.
- `vertexId1` (`int64`) — ID of the second vertex of the triangle.
- `vertexId2` (`int64`) — ID of the third vertex of the triangle.

**Returns**

- `int64` — Stable face ID of the new face.

### EditableMesh:AddUV

Adds a new UV to the geometry and returns a UV ID.

Adds a new UV coordinate attribute to the mesh and returns a UV ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `uv` (`Vector2`) — The new UV coordinate.

**Returns**

- `int64` — UV ID of the new UV.

### EditableMesh:AddVertex

Adds a new vertex to the geometry and returns a vertex ID.

Adds a new vertex to the mesh and returns a vertex ID. The position is
specified in the mesh's local object space. An error is thrown if the mesh
already contains 60,000 vertices.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `p` (`Vector3`) — Position in the mesh's local object space.

**Returns**

- `int64` — Vertex ID of the new vertex.

### EditableMesh:BatchAdd

Creates new mesh elements of the given attribute type and returns their
IDs.

Creates new mesh elements of the given attribute type and returns their
IDs in the same order as the input data. This method always requires an
explicit [`Enum.MeshAttribute`](../enums/MeshAttribute.md) because its input is raw values with no
existing IDs to inspect. Throws an error if the attribute type is invalid,
the data format does not match, or adding the elements would exceed mesh
limits.

```lua
local vIds = mesh:BatchAdd(Enum.MeshAttribute.Vertex, positions)     -- Positions: {Vector3}
local nIds = mesh:BatchAdd(Enum.MeshAttribute.Normal, normals)       -- Normals: {Vector3}
local uIds = mesh:BatchAdd(Enum.MeshAttribute.UV, uvs)               -- UVs: {Vector2}
local cIds = mesh:BatchAdd(Enum.MeshAttribute.Color, colors, alphas) -- Colors: {Color3}, Alphas: {number}
local fIds = mesh:BatchAdd(Enum.MeshAttribute.Face, {
    {vIds[1], vIds[2], vIds[3]},
    {vIds[1], vIds[3], vIds[4]},
})
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `attr` (`MeshAttribute`) — The [`Enum.MeshAttribute`](../enums/MeshAttribute.md) type of element to create.
- `data` (`Array`) — Values to initialize the new elements. An array of [`Datatype.Vector3`](../datatypes/Vector3.md) for [`Vertex`](../enums/MeshAttribute.md) or [`Normal`](../enums/MeshAttribute.md); an array of [`Datatype.Vector2`](../datatypes/Vector2.md) for [`UV`](../enums/MeshAttribute.md); an array of [`Datatype.Color3`](../datatypes/Color3.md) followed by a matching array of alpha numbers (same length) for [`Color`](../enums/MeshAttribute.md); a 2D array of vertex-ID arrays for [`Face`](../enums/MeshAttribute.md).

**Returns**

- `Array` — Ordered array of new element IDs matching the input order.

### EditableMesh:BatchGetFaceAttributes

Returns the per-corner attribute IDs for each face in a batch.

Returns, for each face, the array of per-corner attribute IDs, one per
corner in the same order as
[`GetFaceVertices()`](EditableMesh.md).

```lua
local faceNormals = mesh:BatchGetFaceAttributes(Enum.MeshAttribute.Normal, faceIds) -- {{normalId}}
local faceVerts = mesh:BatchGetFaceAttributes(Enum.MeshAttribute.Vertex, faceIds)   -- {{vertexId}}
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `attr` (`MeshAttribute`) — The attribute to retrieve for each face's corners. Must be [`Enum.MeshAttribute.Vertex`](../enums/MeshAttribute.md), [`Enum.MeshAttribute.Normal`](../enums/MeshAttribute.md), [`Enum.MeshAttribute.Color`](../enums/MeshAttribute.md), or [`Enum.MeshAttribute.UV`](../enums/MeshAttribute.md); [`Enum.MeshAttribute.Face`](../enums/MeshAttribute.md) is not supported and throws an error.
- `faceIds` (`Array`) — Faces to query.

**Returns**

- `Array` — 2D array where `result[i]` is the array of attribute IDs at the corners of `faceIds[i]`.

### EditableMesh:BatchGetValues

Returns attribute values for each ID in a batch.

Returns attribute values for the given IDs in the same order as the input.
Passing an empty array returns an empty result.

```lua
local positions = mesh:BatchGetValues(vertexIds)     -- {Vector3}
local normals = mesh:BatchGetValues(normalIds)       -- {Vector3}
local uvs = mesh:BatchGetValues(uvIds)               -- {Vector2}
local colors, alphas = mesh:BatchGetValues(colorIds) -- {Color3}, {number}
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `ids` (`Array`) — IDs of the elements to read. All must be the same attribute type — vertex, normal, color, or UV. The attribute is determined by the ID type, so no [`Enum.MeshAttribute`](../enums/MeshAttribute.md) argument is needed. Mixing types, or passing face or bone IDs, throws an error.

**Returns**

- `Tuple` — A tuple of two values. The first is an array of attribute values: [`Datatype.Vector3`](../datatypes/Vector3.md) for vertex or normal IDs, [`Datatype.Vector2`](../datatypes/Vector2.md) for UV IDs, [`Datatype.Color3`](../datatypes/Color3.md) for color IDs. The second is `nil` for all attribute types except color, where it is an array of alpha numbers.

### EditableMesh:BatchGetVertexAttributes

Returns the attribute IDs associated with each vertex in a batch.

Returns, for each vertex, the array of associated attribute IDs, gathered
across all faces adjacent to that vertex. For example, using
[`Enum.MeshAttribute.Face`](../enums/MeshAttribute.md) returns every face that references each vertex.

```lua
local adjFaces = mesh:BatchGetVertexAttributes(Enum.MeshAttribute.Face, vertexIds) -- {{faceId}}
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `attr` (`MeshAttribute`) — The attribute type to look up. Must be [`Enum.MeshAttribute.Face`](../enums/MeshAttribute.md) (faces that reference each vertex), [`Enum.MeshAttribute.Normal`](../enums/MeshAttribute.md), [`Enum.MeshAttribute.Color`](../enums/MeshAttribute.md), or [`Enum.MeshAttribute.UV`](../enums/MeshAttribute.md); [`Enum.MeshAttribute.Vertex`](../enums/MeshAttribute.md) is not supported and throws an error (to read vertex positions, use [`BatchGetValues()`](EditableMesh.md)).
- `vertexIds` (`Array`) — Vertices to query.

**Returns**

- `Array` — 2D array where `result[i]` is the array of attribute IDs associated with `vertexIds[i]`.

### EditableMesh:BatchGetVertexFaceAttributes

Returns the attribute ID at each specified corner for a batch of
vertex–face pairs.

Returns the attribute ID at each corner specified by a vertex–face pair.

```lua
local cornerColors = mesh:BatchGetVertexFaceAttributes(Enum.MeshAttribute.Color, vertexIds, faceIds)
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `attr` (`MeshAttribute`) — The attribute to retrieve. Must be [`Enum.MeshAttribute.Normal`](../enums/MeshAttribute.md), [`Enum.MeshAttribute.Color`](../enums/MeshAttribute.md), or [`Enum.MeshAttribute.UV`](../enums/MeshAttribute.md); [`Enum.MeshAttribute.Vertex`](../enums/MeshAttribute.md) and [`Enum.MeshAttribute.Face`](../enums/MeshAttribute.md) are not supported and throw an error.
- `vertexIds` (`Array`) — Vertices that identify each corner.
- `faceIds` (`Array`) — Faces that identify each corner. Must be the same length as `vertexIds`.

**Returns**

- `Array` — Array of attribute IDs at each corner, in the same order as the inputs.

### EditableMesh:BatchRemove

Removes a batch of faces.

Removes a batch of faces. As with
[`RemoveFace()`](EditableMesh.md), the vertices and
attributes used by the removed faces are not automatically deleted; call
[`RemoveUnused()`](EditableMesh.md) afterward to clean up
unused elements.

```lua
mesh:BatchRemove(faceIds)
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceIds` (`Array`) — Face IDs to remove. An invalid or already-removed ID throws an error and removes nothing; duplicate IDs are collapsed to a single removal.

**Returns**

- `()`

### EditableMesh:BatchSetFaceAttributes

Sets the per-corner attribute IDs for each face in a batch.

Sets the per-corner attribute IDs for each face.

```lua
-- Assign normal IDs to every corner of two faces
mesh:BatchSetFaceAttributes(faceIds, {
	{n1, n2, n3},
	{n4, n5, n6},
})
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceIds` (`Array`) — Face IDs to update. Must be the same length as `attrIdArrays`.
- `attrIdArrays` (`Array`) — 2D array. `attrIdArrays[i]` is the list of attribute IDs for the corners of `faceIds[i]`, in order. Each inner array must have one entry per corner of the face. All IDs must be of the same attribute type — vertex, normal, color, or UV; mixing types (or passing another ID type) throws an error.

**Returns**

- `()`

### EditableMesh:BatchSetValues

Writes attribute values to a batch of mesh element IDs.

Writes attribute values to the given IDs. `values[i]` is written to
`ids[i]`; the `ids` and `values` arrays must be the same length, unless
`values` is `nil` to reset normals.

For color IDs, pass an array of [`Datatype.Color3`](../datatypes/Color3.md) to set the colors, or an
array of numbers to set the alphas. Mixing types in one call is an error.

```lua
mesh:BatchSetValues(vertexIds, positions) -- Positions: {Vector3}
mesh:BatchSetValues(normalIds, normals)   -- Normals: {Vector3}
mesh:BatchSetValues(uvIds, uvs)           -- UVs: {Vector2}
mesh:BatchSetValues(colorIds, colors)     -- Colors: {Color3}
mesh:BatchSetValues(colorIds, alphas)     -- Alphas: {number}
mesh:BatchSetValues(normalIds, nil)       -- Resets each normal to auto-computed
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `ids` (`Array`) — IDs of the elements to write. All must be the same attribute type — vertex, normal, color, or UV. The attribute is determined by the ID type, so no [`Enum.MeshAttribute`](../enums/MeshAttribute.md) argument is needed. Mixing types, or passing face or bone IDs, throws an error.
- `values` (`Array`) — Values to assign. Type depends on the ID type: [`Datatype.Vector3`](../datatypes/Vector3.md) for vertex or normal IDs, [`Datatype.Vector2`](../datatypes/Vector2.md) for UV IDs, [`Datatype.Color3`](../datatypes/Color3.md) or a number for color IDs. Pass `nil` for normal IDs to reset each normal to auto-computed values, equivalent to calling [`ResetNormal()`](EditableMesh.md) on each.

**Returns**

- `()`

### EditableMesh:BatchSetVertexFaceAttributes

Sets the attribute at a specific corner for each vertex–face pair in a
batch.

Sets the attribute at a specific corner — identified by a vertex–face pair
— for each element in the batch. For each index `i`, the attribute at
corner `(vertexIds[i], faceIds[i])` is set to `attrIds[i]`.

```lua
mesh:BatchSetVertexFaceAttributes(vertexIds, faceIds, colorIds)
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexIds` (`Array`) — Vertex IDs that identify each corner.
- `faceIds` (`Array`) — Face IDs that identify each corner. Must be the same length as `vertexIds`.
- `attrIds` (`Array`) — Attribute IDs to assign, one per pair; must be the same length as `vertexIds`. All must be the same attribute type — normal, color, or UV; passing a vertex or face ID throws an error.

**Returns**

- `()`

### EditableMesh:Clear

Clears all of an EditableMesh's geometry.

Removes all vertex data (including positions, normals, UV coordinates, and
colors), faces, bones, and FACS data without destroying the
[`Class.EditableMesh`](EditableMesh.md) or its allocated space.

This method cannot be called on a fixed-size mesh (where
[`FixedSize`](EditableMesh.md) is `true`). Attempting to do so
throws an error because fixed-size meshes do not allow adding or removing
elements.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Returns**

- `()`

### EditableMesh:Destroy

Destroys the mesh.

Destroys the contents of the mesh, immediately reclaiming used memory.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Returns**

- `()`

### EditableMesh:FindClosestPointOnSurface

Finds the closest point on the mesh's surface.

Finds the closest point on the mesh's surface. Returns the face ID, point
on the mesh in local object space, the barycentric coordinates of the
position within the face, and the 3 vertex IDs that the barycentric
coordinates correspond to. See
[`RaycastLocal()`](EditableMesh.md) for more information on
barycentric coordinates, including how they apply to quad faces. When the
mesh is skinned, this query operates against the bind-pose geometry, not
the deformed mesh as it appears at runtime.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `point` (`Vector3`) — Point position in the mesh's local object space.

**Returns**

- `Tuple` — Tuple of the face ID, point on the mesh in local object space, the barycentric coordinate of the position within the face, and the 3 vertex IDs that the barycentric coordinate weights.

### EditableMesh:FindClosestVertex

Finds the closest vertex to a specific point in space.

Finds the closest vertex to a specific point in space and returns a vertex
ID. When the mesh is skinned, this query operates against the bind-pose
geometry, not the deformed mesh as it appears at runtime.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `toThisPoint` (`Vector3`) — Point position in the mesh's local object space.

**Returns**

- `int64` — Closest vertex ID to the specified point in space.

### EditableMesh:FindVerticesWithinSphere

Finds all vertices within a specific sphere.

Finds all vertices within a specific sphere and returns a list of vertex
IDs. When the mesh is skinned, this query operates against the bind-pose
geometry, not the deformed mesh as it appears at runtime.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `center` (`Vector3`) — Center of the sphere in the mesh's local object space.
- `radius` (`float`) — Radius of the sphere.

**Returns**

- `Array` — List of vertex IDs within the requested sphere.

### EditableMesh:GetAdjacentFaces

Returns a list of faces adjacent to a given face.

Given a face ID, returns a list of adjacent faces.

*[image not included: Adjacent faces indicated around requested face]*

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to get adjacent faces.

**Returns**

- `Array` — List of face IDs adjacent to the given face.

### EditableMesh:GetAdjacentVertices

Returns a list of vertices adjacent to a given vertex.

Given a vertex ID, returns a list of adjacent vertices.

*[image not included: Adjacent vertices indicated around requested vertex]*

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID around which to get adjacent vertices.

**Returns**

- `Array` — List of IDs of adjacent vertices around the given vertex ID.

### EditableMesh:GetBoneByName

Finds the bone ID of the bone with the given name.

Finds the bone ID of the bone with the given name. Errors if no bone with
that name exists.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneName` (`string`) — Bone name to search for.

**Returns**

- `int64` — Bone ID of the bone with the given name.

### EditableMesh:GetBoneCFrame

Returns the initial [`Datatype.CFrame`](../datatypes/CFrame.md) of the bone in the bind pose of the
mesh.

Returns the initial [`Datatype.CFrame`](../datatypes/CFrame.md) of the bone in the bind pose of the
mesh, in the mesh's local space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to get the [`Datatype.CFrame`](../datatypes/CFrame.md).

**Returns**

- `CFrame` — Initial [`Datatype.CFrame`](../datatypes/CFrame.md) of the bone in the bind pose of the mesh, in the mesh's local space.

### EditableMesh:GetBoneIsVirtual

Returns `true` if the bone is virtual.

Returns `true` if the bone is virtual. Virtual bones can only be bound to
a [`Class.FaceControls`](FaceControls.md) instance.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to get whether the bone is virtual.

**Returns**

- `boolean` — Whether the bone with the given bone ID is virtual. Virtual bones can only be bound to a [`Class.FaceControls`](FaceControls.md) instance.

### EditableMesh:GetBoneName

Returns the bone name.

Returns the name string of the bone identified by the given bone ID. Bone
names are unique within the mesh and can be up to 100 characters long.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to get the name.

**Returns**

- `string` — Name of the bone with the given bone ID.

### EditableMesh:GetBoneParent

Returns the parent bone ID, if any.

Returns the bone ID of the parent bone in the bone hierarchy. If the bone
has no parent, returns `0`.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to get the parent.

**Returns**

- `int64` — Bone ID for the parent of the bone with the given bone ID. If there is no parent, returns `0`.

### EditableMesh:GetBones

Returns all bones of the mesh.

Returns all bones of the mesh as a list of bone IDs.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of bone IDs.

### EditableMesh:GetCenter

Returns the center of the mesh's axis-aligned bounding box.

Returns the center of the mesh's axis-aligned bounding box, in the mesh's
local object space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Vector3` — Center of the bounding box of the `EditableMesh`.

### EditableMesh:GetColor

Returns the color for the given color ID.

Returns the [`Datatype.Color3`](../datatypes/Color3.md) value stored at the given color ID. Use
[`GetColorAlpha()`](EditableMesh.md) to retrieve the alpha
component separately.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID for which to get the color.

**Returns**

- `Color3?` — Color for the requested color ID.

### EditableMesh:GetColorAlpha

Returns the color alpha (transparency) at the given color ID.

Returns the alpha component of the vertex color at the given color ID as a
number between `0` (fully transparent) and `1` (fully opaque). Use
[`GetColor()`](EditableMesh.md) to retrieve the RGB component.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID for which to get the alpha.

**Returns**

- `float?` — Color alpha at the request color ID.

### EditableMesh:GetColors

Returns all colors of the mesh.

Returns all colors of the mesh as a list of color IDs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of color IDs.

### EditableMesh:GetFaceColors

Returns the face's color IDs for the vertices on the face.

Returns an array of color IDs, one per vertex corner of the specified
face, in the same order as
[`GetFaceVertices()`](EditableMesh.md). Use these IDs
with [`GetColor()`](EditableMesh.md) and
[`GetColorAlpha()`](EditableMesh.md) to read the actual
color values.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to get the color IDs.

**Returns**

- `Array` — List of color IDs used for the vertices on the given face.

### EditableMesh:GetFaceNormals

Returns the face's normal IDs for the vertices on the face.

Returns an array of normal IDs, one per vertex corner of the specified
face, in the same order as
[`GetFaceVertices()`](EditableMesh.md). Use these IDs
with [`GetNormal()`](EditableMesh.md) to read the actual
normal vectors.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to get the normal IDs.

**Returns**

- `Array` — List of normal IDs used for the vertices on the given face.

### EditableMesh:GetFaces

Returns all faces of the mesh.

Returns all faces of the mesh as a list of face IDs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of face IDs.

### EditableMesh:GetFacesWithAttribute

Returns a list of faces that use a given attribute ID.

Returns a list of faces that use a given vertex ID, normal ID, UV ID, or
color ID.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `id` (`int64`) — Attribute ID for which to find faces that use it.

**Returns**

- `Array` — List of face IDs which use the given attribute ID.

### EditableMesh:GetFacesWithColor

Returns an array of face IDs that use the given color ID.

Returns an array of face IDs that use the given color ID. Use together
with [`GetVerticesWithColor()`](EditableMesh.md) to
obtain all face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID to find faces for.

**Returns**

- `Array` — List of face IDs that use the provided color ID.

### EditableMesh:GetFacesWithNormal

Returns an array of face IDs that use the given normal ID.

Returns an array of face IDs that use the given normal ID. Use together
with [`GetVerticesWithNormal()`](EditableMesh.md)
to obtain all face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `normalId` (`int64`) — Normal ID to find faces for.

**Returns**

- `Array` — List of face IDs that use the provided normal ID.

### EditableMesh:GetFacesWithUV

Returns an array of face IDs that use the given UV ID.

Returns an array of face IDs that use the given UV ID. Use together with
[`GetVerticesWithUV()`](EditableMesh.md) to obtain all
face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `uvId` (`int64`) — UV ID to find faces for.

**Returns**

- `Array` — List of face IDs that use the provided UV ID.

### EditableMesh:GetFaceUVs

Returns the face's UV IDs for the vertices on the face.

Returns an array of UV IDs, one per vertex corner of the specified face,
in the same order as
[`GetFaceVertices()`](EditableMesh.md). Use these IDs
with [`GetUV()`](EditableMesh.md) to read the actual UV
coordinates.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to get the UV IDs.

**Returns**

- `Array` — List of UV IDs used for the vertices on the given face.

### EditableMesh:GetFaceVertices

Returns the face's vertex IDs.

Returns an array of vertex IDs that define the corners of the given face,
in the same order used when the face was created.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to get the vertex IDs.

**Returns**

- `Array` — List of vertex IDs around the given face.

### EditableMesh:GetFacsCorrectivePose

Returns bone IDs and bone [`CFrames`](../datatypes/CFrame.md) for all bones in a
specific FACS corrective pose.

Returns bone IDs and bone [`CFrames`](../datatypes/CFrame.md) for all bones in a
specific FACS corrective pose. Each bone [`Datatype.CFrame`](../datatypes/CFrame.md) transforms the
bone from the initial bone [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh
to the combined bone [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose. All
[`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `actions` (`Array`) — Array or 2 or 3 [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values that specify a corrective pose.

**Returns**

- `Tuple` — Array of bone IDs and corresponding array of bone [`CFrames`](../datatypes/CFrame.md).

### EditableMesh:GetFacsCorrectivePoses

Returns all FACS corrective poses that are in use.

Returns all FACS corrective poses that are in use. Each corrective pose is
specified by 2 or 3 [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — Array of corrective poses. Each corrective pose is specified by a small array of 2 or 3 [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values.

### EditableMesh:GetFacsPose

Returns bone IDs and bone [`CFrames`](../datatypes/CFrame.md) for all bones in a
specific FACS action unit.

Returns bone IDs and bone [`CFrames`](../datatypes/CFrame.md) for all bones in a
specific FACS action unit. Each bone [`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone
from the initial bone [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh to
the combined bone [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose. All
[`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `action` (`FacsActionUnit`) — FACS action unit for which to get the pose.

**Returns**

- `Tuple` — Array of bone IDs and corresponding array of bone [`Datatype.CFrame`](../datatypes/CFrame.md).

### EditableMesh:GetFacsPoses

Returns all FACS action units that have poses defined.

Returns an array of [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values representing all base
FACS poses currently defined on this mesh. Use each returned value with
[`GetFacsPose()`](EditableMesh.md) to retrieve the bone
transforms for that pose. See also
[`GetFacsCorrectivePoses()`](EditableMesh.md) for
corrective poses.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — Array of [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md), one for each FACS action unit that has a pose defined.

### EditableMesh:GetNormal

Returns the normal vector for the given normal ID.

Returns the [`Datatype.Vector3`](../datatypes/Vector3.md) normal vector at the given normal ID. If
the normal vector was manually specified it will return that vector. If
the normal vector was not specified or was reset, this will return an
automatically calculated normal vector based on the shape of the mesh.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `normalId` (`int64`) — Normal ID for which to get the normal vector.

**Returns**

- `Vector3?` — Normal vector at the requested normal ID.

### EditableMesh:GetNormals

Returns all normals of the mesh.

Returns all normals of the mesh as a list of normal IDs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of normal IDs.

### EditableMesh:GetPosition

Gets the position of a vertex.

Gets the position of a vertex in the mesh's local object space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID for which to get the position.

**Returns**

- `Vector3` — Position of a vertex in the mesh's local object space.

### EditableMesh:GetSize

Returns the size of the mesh's axis-aligned bounding box.

Returns the size of the mesh's axis-aligned bounding box, in the mesh's
local object space.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Vector3` — Size of the `EditableMesh`.

### EditableMesh:GetUV

Returns UV coordinates at the given UV ID.

Returns the [`Datatype.Vector2`](../datatypes/Vector2.md) texture coordinate stored at the given UV
ID. UV coordinates map the mesh surface to a 2D texture.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `uvId` (`int64`) — UV ID for which to get the UV coordinate.

**Returns**

- `Vector2?` — UV coordinates at the requested UV ID.

### EditableMesh:GetUVs

Returns all UVs of the mesh.

Returns all UVs of the mesh as a list of UV IDs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of UV IDs.

### EditableMesh:GetVertexBones

Returns all bone IDs that are associated with the vertex for skinning.

Returns an array of bone IDs that influence the given vertex during
skinning deformation. A vertex can be influenced by up to 4 bones. The
returned array corresponds index-by-index with the weights returned by
[`GetVertexBoneWeights()`](EditableMesh.md) for the
same vertex.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID for which to get the associated bones.

**Returns**

- `Array` — Bone IDs associated with the vertex for skinning.

### EditableMesh:GetVertexBoneWeights

Returns skinning blend weights for each bone that is associated with the
vertex.

Returns an array of blend weights (each between `0` and `1`) for the bones
influencing this vertex during skeletal deformation. The returned array
corresponds index-by-index with the bone IDs returned by
[`GetVertexBones()`](EditableMesh.md) for the same
vertex.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID for which to get the associated bone weights.

**Returns**

- `Array` — Skinning blend weights for each bone that is associated with the vertex.

### EditableMesh:GetVertexColors

Returns the color IDs of the faces attached to the given vertex.

Returns an array of color IDs used on all face corners that reference the
given vertex. A vertex shared by multiple faces can have different color
IDs on each face (a color seam); this method returns all of them.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID to find color IDs.

**Returns**

- `Array` — Array of color IDs of faces attached to the given vertex.

### EditableMesh:GetVertexFaceColor

Returns the color ID of a vertex/face pair.

Returns the color ID assigned to a specific corner of a face, identified
by the vertex/face pair. This is useful when a vertex is shared by
multiple faces and you need the color for one particular face corner
rather than all of them.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.

**Returns**

- `int64` — Color ID of the vertex/face pair.

### EditableMesh:GetVertexFaceNormal

Returns the normal ID of a vertex/face pair.

Returns the normal ID assigned to a specific corner of a face, identified
by the vertex/face pair. This is useful when a vertex has split normals (a
sharp edge) and you need the normal for one particular face corner rather
than all of them.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.

**Returns**

- `int64` — Normal ID of the vertex/face pair.

### EditableMesh:GetVertexFaces

Returns the face IDs of the faces attached to the given vertex.

Returns an array of face IDs for all faces that have the given vertex as
one of their corners. Use this to traverse the mesh topology around a
vertex, for example to find all faces affected by moving a vertex.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID to find faces for.

**Returns**

- `Array` — Array of face IDs attached to the given vertex.

### EditableMesh:GetVertexFaceUV

Returns the UV ID of a vertex/face pair.

Returns the UV ID assigned to a specific corner of a face, identified by
the vertex/face pair. This is useful when a vertex has a UV seam and you
need the UV for one particular face corner rather than all of them.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.

**Returns**

- `int64` — UV ID of the vertex/face pair.

### EditableMesh:GetVertexNormals

Returns the normal IDs of the faces attached to the given vertex.

Returns an array of normal IDs used on all face corners that reference the
given vertex. A vertex shared by multiple faces can have different normal
IDs on each face (a hard/sharp edge); this method returns all of them.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID to find normal IDs.

**Returns**

- `Array` — Array of normal IDs of faces attached to the given vertex.

### EditableMesh:GetVertexUVs

Returns the UV IDs of the faces attached to the given vertex.

Returns an array of UV IDs used on all face corners that reference the
given vertex. A vertex shared by multiple faces can have different UV IDs
on each face (a UV seam); this method returns all of them.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID to find UV IDs.

**Returns**

- `Array` — Array of UV IDs of faces attached to the given vertex.

### EditableMesh:GetVertices

Returns all vertices as a list of vertex IDs.

Returns all vertex IDs in the mesh as a list of IDs. The IDs may not be
contiguous. Use this list to iterate over vertices safely, rather than
assuming consecutive numbering.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — List of vertex IDs.

### EditableMesh:GetVerticesWithAttribute

Returns a list of vertices that use a given attribute ID.

Returns a list of vertices that use a given face ID, normal ID, UV ID, or
color ID.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `id` (`int64`) — Attribute ID for which to find vertices that use it.

**Returns**

- `Array` — List of vertex IDs which use the given attribute ID.

### EditableMesh:GetVerticesWithColor

Returns an array of vertex IDs that use the given color ID.

Returns an array of vertex IDs that use the given color ID. Use together
with [`GetFacesWithColor()`](EditableMesh.md) to
obtain all face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID to find faces for.

**Returns**

- `Array` — List of face IDs that use the provided color ID.

### EditableMesh:GetVerticesWithNormal

Returns an array of vertex IDs that use the given normal ID.

Returns an array of vertex IDs that use the given normal ID. Use together
with [`GetFacesWithNormal()`](EditableMesh.md) to
obtain all face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `normalId` (`int64`) — Normal ID to find vertices for.

**Returns**

- `Array` — List of vertex IDs that use the provided normal ID.

### EditableMesh:GetVerticesWithUV

Returns an array of vertex IDs that use the given UV ID.

Returns an array of vertex IDs that use the given UV ID. Use together with
[`GetFacesWithUV()`](EditableMesh.md) to obtain all
face/vertex pairs.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `uvId` (`int64`) — UV ID to find vertices for.

**Returns**

- `Array` — List of vertex IDs that use the provided UV ID.

### EditableMesh:IdDebugString

Returns a string describing an ID, useful for debugging purposes.

Returns a string describing an ID, useful for debugging purposes, like
`f17` or `v12`, containing the type, ID number, and version.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `id` (`int64`) — ID for which to return a debugging information string.

**Returns**

- `string` — String that describes the ID in human-readable format.

### EditableMesh:MergeVertices

Merges vertices that touch together.

Merges vertices that touch together, to use a single vertex ID but keep
the other original attribute IDs.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `mergeTolerance` (`float`) — The distance at which the vertices are considered to touch each other.

**Returns**

- `Map` — A mapping of old vertex ID to new vertex ID for vertices that have been merged.

### EditableMesh:RaycastLocal

Casts a ray and returns the intersection point, face ID, and barycentric
coordinates.

Casts a ray and returns the face ID, point of intersection, barycentric
coordinates, and the 3 vertex IDs that the barycentric coordinates
correspond to. The inputs and outputs of this method are in the mesh's
local object space. When the mesh is skinned, this raycast operates
against the bind-pose geometry, not the deformed mesh as it appears at
runtime.

A **barycentric coordinate** is a way of specifying a point within a
triangle as a weighted combination of the triangle's 3 vertices. This is
useful as a general way of blending vertex attributes. See this method's
code sample as an illustration.

Because a barycentric coordinate is defined over exactly 3 vertices, when
the hit face is a quad, the coordinate and the returned vertex IDs refer
to 3 of the quad's 4 vertices forming the corners of the sub-triangle that
was hit. Use the returned vertex IDs, rather than the face's full vertex
list, to identify which vertices the weights apply to.

- **Code samples:** EditableMesh-RaycastLocal
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `origin` (`Vector3`) — Origin of the ray in the mesh's local object space.
- `direction` (`Vector3`) — Direction of the ray.

**Returns**

- `Tuple` — Tuple of the face ID, point of intersection, barycentric coordinates, and the 3 vertex IDs that the barycentric coordinates weight.

### EditableMesh:RemoveBone

Removes a bone using its bone ID.

Removes a bone from the mesh using its bone ID. Any vertex skinning
weights that referenced the removed bone are also cleared.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID of the bone to remove.

**Returns**

- `()`

### EditableMesh:RemoveFace

Removes a face using its face ID.

Removes a face from the mesh using its face ID. The vertices and
attributes that were used by the face are **not** automatically deleted;
call [`RemoveUnused()`](EditableMesh.md) afterward if you
want to clean up unused vertices and attributes.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID of the face to remove.

**Returns**

- `()`

### EditableMesh:RemoveUnused

Removes all unused vertices, normals, UVs, and colors, and returns the
removed IDs.

Removes all vertices, normals, UVs, and colors which are not used in any
face, and returns the removed IDs.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Returns**

- `Array` — All of the removed IDs.

### EditableMesh:ResetNormal

Reset this normal ID to be automatically calculated.

Reset this normal ID to be automatically calculated based on the shape of
the mesh, instead of manually set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `normalId` (`int64`) — Normal ID to reset.

**Returns**

- `()`

### EditableMesh:SetBoneCFrame

Set the initial [`Datatype.CFrame`](../datatypes/CFrame.md) for a bone in the mesh's bind pose.

Set the initial [`Datatype.CFrame`](../datatypes/CFrame.md) for a bone in the mesh's bind pose, in
the mesh's local space.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to set the initial [`Datatype.CFrame`](../datatypes/CFrame.md).
- `cframe` (`CFrame`) — Initial [`Datatype.CFrame`](../datatypes/CFrame.md) for the bone in the mesh's bind pose, in the mesh's local space.

**Returns**

- `()`

### EditableMesh:SetBoneIsVirtual

Set whether a bone is virtual.

Set whether a bone is virtual. Virtual bones can only be bound to a
[`Class.FaceControls`](FaceControls.md) instance.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to set whether the bone is virtual.
- `virtual` (`boolean`) — Whether the bone should be virtual.

**Returns**

- `()`

### EditableMesh:SetBoneName

Sets the name for a bone.

Sets the name for a bone. Bone names can be 100 characters long and must
be unique in the mesh.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to set the name.
- `name` (`string`) — Bone name to set.

**Returns**

- `()`

### EditableMesh:SetBoneParent

Set a parent for a bone.

Sets the parent of a bone in the bone hierarchy. Pass a valid bone ID to
parent the bone, or `0` to make it a root bone. The engine validates that
the new parent does not create a cycle in the bone hierarchy and throws an
error if the parent ID is invalid or would produce a circular dependency.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `boneId` (`int64`) — Bone ID for which to set the parent.
- `parentBoneId` (`int64`) — Parent bone ID.

**Returns**

- `()`

### EditableMesh:SetColor

Sets the color for a color ID.

Sets the [`Datatype.Color3`](../datatypes/Color3.md) value for a color ID. This changes the vertex
color for every face corner that references this color ID. Use
[`SetColorAlpha()`](EditableMesh.md) to change the alpha
component separately.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID for which to set the color.
- `color` (`Color3`) — Color to set.

**Returns**

- `()`

### EditableMesh:SetColorAlpha

Sets the color alpha (transparency) for a color ID.

Sets the alpha (transparency) component of the vertex color at the given
color ID. The value is a number between `0` (fully transparent) and `1`
(fully opaque). This changes the alpha for every face corner that
references this color ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `colorId` (`int64`) — Color ID for which to set the color alpha.
- `alpha` (`float`) — Alpha to set.

**Returns**

- `()`

### EditableMesh:SetFaceColors

Sets the face's vertex colors to new color IDs.

Assigns new color IDs to the corners of a face, replacing whatever color
IDs were previously set. The array must contain one color ID per vertex of
the face, in the same winding order as
[`GetFaceVertices()`](EditableMesh.md). Use this to
create a color seam at a vertex shared by multiple faces.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to update the vertex colors.
- `ids` (`Array`) — List of new color IDs to use for the given face's vertices.

**Returns**

- `()`

### EditableMesh:SetFaceNormals

Sets the face's vertex normals to new normal IDs.

Assigns new normal IDs to the corners of a face, replacing whatever normal
IDs were previously set. The array must contain one normal ID per vertex
of the face, in the same winding order as
[`GetFaceVertices()`](EditableMesh.md). Use this to
create a hard/sharp edge by giving adjacent faces different normals at the
same vertex.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to update the vertex normals.
- `ids` (`Array`) — List of new normal IDs to use for the given face's vertices.

**Returns**

- `()`

### EditableMesh:SetFaceUVs

Sets the face's vertex UVs to new UV IDs.

Assigns new UV IDs to the corners of a face, replacing whatever UV IDs
were previously set. The array must contain one UV ID per vertex of the
face, in the same winding order as
[`GetFaceVertices()`](EditableMesh.md). Use this to
create a UV seam at a vertex shared by multiple faces.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to update the vertex UVs.
- `ids` (`Array`) — List of new UV IDs to use for the given face's vertices.

**Returns**

- `()`

### EditableMesh:SetFaceVertices

Sets the face's vertices to new vertex IDs.

Replaces the vertex IDs at each corner of the given face, in winding
order. Passing 3 vertex IDs makes the face a triangle and 4 makes it a
quad, so this can convert a face between a triangle and a quad while
keeping the same face ID.

The normal, UV, and color attributes on each of the existing corners are
preserved. If a new corner is added, it follows the same automatic
attribute assignment described in
[`AddFace()`](EditableMesh.md).

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `faceId` (`int64`) — Face ID for which to update the vertices.
- `ids` (`Array`) — List of new vertex IDs to use for the given face.

**Returns**

- `()`

### EditableMesh:SetFacsBonePose

Set [`Datatype.CFrame`](../datatypes/CFrame.md) for an individual bone in a specific FACS action
unit.

Sets the [`Datatype.CFrame`](../datatypes/CFrame.md) for a single bone within a specific FACS action
unit pose, without modifying the other bones in that pose. The bone must
be virtual. The [`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone from its initial
bind-pose position to the target pose position, in the mesh's local space.
Use this for incremental edits to a FACS pose; use
[`SetFacsPose()`](EditableMesh.md) to set all bones in a
pose at once.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `action` (`FacsActionUnit`) — FACS action unit for which to set the pose.
- `boneId` (`int64`) — Bone to set a [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose.
- `cframe` (`CFrame`) — [`Datatype.CFrame`](../datatypes/CFrame.md) which transforms the bone from the initial bone [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh to the combined bone [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose. All [`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

**Returns**

- `()`

### EditableMesh:SetFacsCorrectivePose

Set pose for all bones in a specific FACS corrective pose.

Sets all bone transforms for a FACS corrective pose, which overrides the
blended result of 2 or 3 base poses when they are active simultaneously.
The `actions` array must contain exactly 2 or 3 [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md)
values that identify the combination. All referenced bones must be
virtual. The `boneIds` and `cframes` arrays must be the same length; each
[`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone from the bind pose to the corrective
target, in the mesh's local space. Throws if the action combination is not
a valid corrective.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `actions` (`Array`) — Array or 2 or 3 [`Enum.FacsActionUnit`](../enums/FacsActionUnit.md) values to apply as a corrective pose.
- `boneIds` (`Array`) — Bones to set a [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose.
- `cframes` (`Array`) — [`Datatype.CFrame`](../datatypes/CFrame.md) transforms for the bones in this corrective pose. Each bone [`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone from the initial bone [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh to the combined bone [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose. All [`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

**Returns**

- `()`

### EditableMesh:SetFacsPose

Set pose for all bones in a specific FACS action unit.

Sets all bone transforms for a FACS base pose (a single action unit). The
`boneIds` and `cframes` arrays must be the same length; each
[`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone from the bind pose to the target
pose, in the mesh's local space. All referenced bones must be virtual
(non-virtual bones throw an error). This replaces any previously defined
pose for the given action unit.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `action` (`FacsActionUnit`) — FACS action unit to set the pose for.
- `boneIds` (`Array`) — Bones for which to set a [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose.
- `cframes` (`Array`) — [`Datatype.CFrame`](../datatypes/CFrame.md) transforms for the bones in this pose. Each bone [`Datatype.CFrame`](../datatypes/CFrame.md) transforms the bone from the initial bone [`Datatype.CFrame`](../datatypes/CFrame.md) in the bind pose of the mesh to the combined bone [`Datatype.CFrame`](../datatypes/CFrame.md) for this pose. All [`CFrames`](../datatypes/CFrame.md) are in the mesh's local space.

**Returns**

- `()`

### EditableMesh:SetNormal

Set the normal for a normal ID.

Set the normal for a normal ID. This will change the normal value for
every face vertex which is using the normal ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `normalId` (`int64`) — Normal ID for which to set the normal vector.
- `normal` (`Vector3`) — Normal vector to set.

**Returns**

- `()`

### EditableMesh:SetPosition

Sets a vertex position in the mesh's local object space.

Sets a vertex position in the mesh's local object space. Please note that
collision and other physics data on linked [`MeshParts`](MeshPart.md) is
not updated until you call [`Class.AssetService:CreateMeshPartAsync()`](AssetService.md) and
[`Class.MeshPart:ApplyMesh()`](MeshPart.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID of the vertex to position.
- `p` (`Vector3`) — Position in the mesh's local object space.

**Returns**

- `()`

### EditableMesh:SetUV

Sets UV coordinates for a UV ID.

Sets the [`Datatype.Vector2`](../datatypes/Vector2.md) texture coordinate for a UV ID. This changes
the UV mapping for every face corner that references this UV ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `uvId` (`int64`) — UV ID for which to set the UV coordinates.
- `uv` (`Vector2`) — UV coordinates.

**Returns**

- `()`

### EditableMesh:SetVertexBones

Assign a list of bones with the vertex for skinning.

Assign a list of bones with the vertex for skinning.

Corresponds with the skinning blend weights used in
[`SetVertexBoneWeights()`](EditableMesh.md). In
other words,
[`GetVertexBoneWeights(vertexId)[i]`](EditableMesh.md)
is the weight on this vertex for
[`GetVertexBones(vertexId)[i]`](EditableMesh.md).

This method should be called before calling
[`SetVertexBoneWeights()`](EditableMesh.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID to set vertex skinning bones.
- `boneIDs` (`Array`) — Bone IDs to use with this vertex for skinning.

**Returns**

- `()`

### EditableMesh:SetVertexBoneWeights

Sets skinning blend weights for each bone associated with the vertex.

Sets skinning blend weights for each bone associated with the vertex.

Corresponds with the bone IDs used in
[`SetVertexBones()`](EditableMesh.md). In other words,
[`GetVertexBoneWeights(vertexId)[i]`](EditableMesh.md)
is the weight on this vertex for
[`GetVertexBones(vertexId)[i]`](EditableMesh.md).

This method should be called after calling
[`SetVertexBones()`](EditableMesh.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID on which to set skinning blend weights.
- `boneWeights` (`Array`) — Skinning blend weights to set on the vertex.

**Returns**

- `()`

### EditableMesh:SetVertexFaceColor

Sets the color ID of a vertex/face pair.

Sets the color ID for a specific corner of a face, identified by the
vertex/face pair. This is equivalent to changing just one element of the
array set by [`SetFaceColors()`](EditableMesh.md), and is
useful for creating or removing a color seam at a single vertex without
affecting the other corners of the face.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.
- `colorId` (`int64`) — Color ID to set for the vertex/face pair.

**Returns**

- `()`

### EditableMesh:SetVertexFaceNormal

Sets the normal ID of a vertex/face pair.

Sets the normal ID for a specific corner of a face, identified by the
vertex/face pair. This is equivalent to changing just one element of the
array set by [`SetFaceNormals()`](EditableMesh.md), and
is useful for creating or removing a hard edge at a single vertex without
affecting the other corners of the face.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.
- `normalId` (`int64`) — Normal ID to set for the vertex/face pair.

**Returns**

- `()`

### EditableMesh:SetVertexFaceUV

Sets the UV ID of a vertex/face pair.

Sets the UV ID for a specific corner of a face, identified by the
vertex/face pair. This is equivalent to changing just one element of the
array set by [`SetFaceUVs()`](EditableMesh.md), and is useful
for creating or removing a UV seam at a single vertex without affecting
the other corners of the face.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `vertexId` (`int64`) — Vertex ID.
- `faceId` (`int64`) — Face ID.
- `uvId` (`int64`) — UV ID to set for the vertex/face pair.

**Returns**

- `()`

### EditableMesh:Triangulate

Splits all faces on the mesh to be triangles.

Splits every quad face on the mesh into two triangle faces each. A
heuristic is used to determine which diagonal each quad should be split
along to produce better-shaped triangles. If your code relies on faces
being triangles, call this method after
[`Class.AssetService:CreateEditableMeshAsync()`](AssetService.md), which may produce quad
faces.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Returns**

- `()`
