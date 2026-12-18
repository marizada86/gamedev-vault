---
title: "Rect"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Rect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Rect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Rect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8037fe22a08402e6af4b43063505093530bac3e87167944905ffc270acc208cc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Rect

A value that represents a two-dimensional rectangle.

- **Kind:** datatype

## Description

**Rect** describes a rectangle on a 2D plane. It is constructed using two
corners, either two [`Datatype.Vector2`](Vector2.md) positions or four numbers.

This data type is used in the [`Class.ImageLabel.SliceCenter`](../classes/ImageLabel.md) property which
determines the center area of a scaled image.

## Constructors

### Rect.new

Returns a new **Rect** with zero [`Datatype.Vector2`](Vector2.md) positions.

Constructs a new **Rect** with two zero [`Datatype.Vector2`](Vector2.md) positions.

- **Code samples:** datatype-Rect-new-Empty

### Rect.new

Returns a new **Rect** from the given [`Datatype.Vector2`](Vector2.md) positions.

Constructs a new **Rect** given two [`Datatype.Vector2`](Vector2.md) positions: `min` as
the top-left corner and `max` as the bottom-right corner.

- **Code samples:** datatype-Rect-new-Corners

**Parameters**

- `min` (`Vector2`) — One corner of the rectangle as a [`Datatype.Vector2`](Vector2.md). The constructor computes the component-wise minimum of `min` and `max` to determine the top-left corner.
- `max` (`Vector2`) — The other corner of the rectangle as a [`Datatype.Vector2`](Vector2.md). The constructor computes the component-wise maximum of `min` and `max` to determine the bottom-right corner.

### Rect.new

Returns a new **Rect** using the first and last two arguments as
coordinates for corners.

Constructs a new **Rect** using `minX` and `minY` as coordinates for the
top-left corner, and `maxX` and `maxY` as coordinates for the bottom-right
corner.

- **Code samples:** datatype-Rect-new-Numbers

**Parameters**

- `minX` (`number`) — The X coordinate of the top-left corner of the rectangle.
- `minY` (`number`) — The Y coordinate of the top-left corner of the rectangle.
- `maxX` (`number`) — The X coordinate of the bottom-right corner of the rectangle.
- `maxY` (`number`) — The Y coordinate of the bottom-right corner of the rectangle.

## Properties

### Rect.Width

The width of the **Rect**.

The horizontal span of the rectangle, equal to `Max.X - Min.X`. This value
is always non-negative because the constructor normalizes the input
coordinates so that [`Min`](Rect.md) is component-wise less than or
equal to [`Max`](Rect.md). Defaults to `0` for a [`Datatype.Rect`](Rect.md)
created with no arguments.

- **Type:** `number`
- **Code samples:** datatype-Rect-Width

### Rect.Height

The height of the **Rect**.

The vertical span of the rectangle, equal to `Max.Y - Min.Y`. This value
is always non-negative because the constructor normalizes the input
coordinates so that [`Min`](Rect.md) is component-wise less than or
equal to [`Max`](Rect.md). Defaults to `0` for a [`Datatype.Rect`](Rect.md)
created with no arguments.

- **Type:** `number`
- **Code samples:** datatype-Rect-Height

### Rect.Min

The coordinates of the top-left corner.

The top-left corner of the rectangle as a [`Datatype.Vector2`](Vector2.md). When you
construct a [`Datatype.Rect`](Rect.md) with two positions, this property returns the
component-wise minimum of those positions regardless of the order they
were passed in. Defaults to `(0, 0)` for a [`Datatype.Rect`](Rect.md) created with no
arguments.

- **Type:** `Vector2`
- **Code samples:** datatype-Rect-Min

### Rect.Max

The coordinates of the bottom-right corner.

The bottom-right corner of the rectangle as a [`Datatype.Vector2`](Vector2.md). When you
construct a [`Datatype.Rect`](Rect.md) with two positions, this property returns the
component-wise maximum of those positions regardless of the order they
were passed in. Defaults to `(0, 0)` for a [`Datatype.Rect`](Rect.md) created with no
arguments.

- **Type:** `Vector2`
- **Code samples:** datatype-Rect-Max
