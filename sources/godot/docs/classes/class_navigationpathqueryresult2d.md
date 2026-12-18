---
title: "NavigationPathQueryResult2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationpathqueryresult2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationpathqueryresult2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationpathqueryresult2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1dd4556f8f8379c5e02cfbdc859348dfcb55ab52e888670f5e844736a2316da
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationPathQueryResult2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents the result of a 2D pathfinding query.

## Description

This class stores the result of a 2D navigation path query from the [NavigationServer2D](class_navigationserver2d.md).

## Tutorials

- [Using NavigationPathQueryObjects](../tutorials/navigation/navigation_using_navigationpathqueryobjects.md)

## Properties

| [PackedVector2Array](class_packedvector2array.md) | [path](class_navigationpathqueryresult2d.md) | `PackedVector2Array()` |
| --- | --- | --- |
| [float](class_float.md) | [path_length](class_navigationpathqueryresult2d.md) | `0.0` |
| [PackedInt64Array](class_packedint64array.md) | [path_owner_ids](class_navigationpathqueryresult2d.md) | `PackedInt64Array()` |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [path_rids](class_navigationpathqueryresult2d.md) | `[]` |
| [PackedInt32Array](class_packedint32array.md) | [path_types](class_navigationpathqueryresult2d.md) | `PackedInt32Array()` |

## Methods

| \|void\| | [reset](class_navigationpathqueryresult2d.md)() |
| --- | --- |

----

## Enumerations

enum **PathSegmentType**: [🔗](class_navigationpathqueryresult2d.md)

[PathSegmentType](class_navigationpathqueryresult2d.md) **PATH_SEGMENT_TYPE_REGION** = `0`

This segment of the path goes through a region.

[PathSegmentType](class_navigationpathqueryresult2d.md) **PATH_SEGMENT_TYPE_LINK** = `1`

This segment of the path goes through a link.

----

## Property Descriptions

[PackedVector2Array](class_packedvector2array.md) **path** = `PackedVector2Array()` [🔗](class_navigationpathqueryresult2d.md)

- |void| **set_path**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_path**()

The resulting path array from the navigation query. All path array positions are in global coordinates. Without customized query parameters this is the same path as returned by [NavigationServer2D.map_get_path()](class_navigationserver2d.md).

----

[float](class_float.md) **path_length** = `0.0` [🔗](class_navigationpathqueryresult2d.md)

- |void| **set_path_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_length**()

Returns the length of the path.

----

[PackedInt64Array](class_packedint64array.md) **path_owner_ids** = `PackedInt64Array()` [🔗](class_navigationpathqueryresult2d.md)

- |void| **set_path_owner_ids**(value\: [PackedInt64Array](class_packedint64array.md))
- [PackedInt64Array](class_packedint64array.md) **get_path_owner_ids**()

The `ObjectID`s of the [Object](class_object.md)s which manage the regions and links each point of the path goes through.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **path_rids** = `[]` [🔗](class_navigationpathqueryresult2d.md)

- |void| **set_path_rids**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_path_rids**()

The [RID](class_rid.md)s of the regions and links that each point of the path goes through.

----

[PackedInt32Array](class_packedint32array.md) **path_types** = `PackedInt32Array()` [🔗](class_navigationpathqueryresult2d.md)

- |void| **set_path_types**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_path_types**()

The type of navigation primitive (region or link) that each point of the path goes through.

----

## Method Descriptions

|void| **reset**() [🔗](class_navigationpathqueryresult2d.md)

Reset the result object to its initial state. This is useful to reuse the object across multiple queries.
