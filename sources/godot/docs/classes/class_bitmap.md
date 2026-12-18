---
title: "BitMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bitmap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bitmap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bitmap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dd46732c14f14c3da4420a0d887e6df210179afe7a906ab1530151455fc4cd17
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BitMap

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Boolean matrix.

## Description

A two-dimensional array of boolean values, can be used to efficiently store a binary matrix (every matrix element takes only one bit) and query the values using natural cartesian coordinates.

## Methods

| [Image](class_image.md) | [convert_to_image](class_bitmap.md)() \|const\| |
| --- | --- |
| \|void\| | [create](class_bitmap.md)(size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [create_from_image_alpha](class_bitmap.md)(image\: [Image](class_image.md), threshold\: [float](class_float.md) = 0.1) |
| [bool](class_bool.md) | [get_bit](class_bitmap.md)(x\: [int](class_int.md), y\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_bitv](class_bitmap.md)(position\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_size](class_bitmap.md)() \|const\| |
| [int](class_int.md) | [get_true_bit_count](class_bitmap.md)() \|const\| |
| \|void\| | [grow_mask](class_bitmap.md)(pixels\: [int](class_int.md), rect\: [Rect2i](class_rect2i.md)) |
| [Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] | [opaque_to_polygons](class_bitmap.md)(rect\: [Rect2i](class_rect2i.md), epsilon\: [float](class_float.md) = 2.0) \|const\| |
| \|void\| | [resize](class_bitmap.md)(new_size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_bit](class_bitmap.md)(x\: [int](class_int.md), y\: [int](class_int.md), bit\: [bool](class_bool.md)) |
| \|void\| | [set_bit_rect](class_bitmap.md)(rect\: [Rect2i](class_rect2i.md), bit\: [bool](class_bool.md)) |
| \|void\| | [set_bitv](class_bitmap.md)(position\: [Vector2i](class_vector2i.md), bit\: [bool](class_bool.md)) |

----

## Method Descriptions

[Image](class_image.md) **convert_to_image**() |const| [🔗](class_bitmap.md)

Returns an image of the same size as the bitmap and with an [Format](class_image.md) of type [Image.FORMAT_L8](class_image.md). `true` bits of the bitmap are being converted into white pixels, and `false` bits into black.

----

|void| **create**(size\: [Vector2i](class_vector2i.md)) [🔗](class_bitmap.md)

Creates a bitmap with the specified size, filled with `false`.

----

|void| **create_from_image_alpha**(image\: [Image](class_image.md), threshold\: [float](class_float.md) = 0.1) [🔗](class_bitmap.md)

Creates a bitmap that matches the given image dimensions, every element of the bitmap is set to `false` if the alpha value of the image at that position is equal to `threshold` or less, and `true` in other case.

----

[bool](class_bool.md) **get_bit**(x\: [int](class_int.md), y\: [int](class_int.md)) |const| [🔗](class_bitmap.md)

Returns bitmap's value at the specified position.

----

[bool](class_bool.md) **get_bitv**(position\: [Vector2i](class_vector2i.md)) |const| [🔗](class_bitmap.md)

Returns bitmap's value at the specified position.

----

[Vector2i](class_vector2i.md) **get_size**() |const| [🔗](class_bitmap.md)

Returns bitmap's dimensions.

----

[int](class_int.md) **get_true_bit_count**() |const| [🔗](class_bitmap.md)

Returns the number of bitmap elements that are set to `true`.

----

|void| **grow_mask**(pixels\: [int](class_int.md), rect\: [Rect2i](class_rect2i.md)) [🔗](class_bitmap.md)

Applies morphological dilation or erosion to the bitmap. If `pixels` is positive, dilation is applied to the bitmap. If `pixels` is negative, erosion is applied to the bitmap. `rect` defines the area where the morphological operation is applied. Pixels located outside the `rect` are unaffected by [grow_mask()](class_bitmap.md).

----

[Array](class_array.md)\[[PackedVector2Array](class_packedvector2array.md)\] **opaque_to_polygons**(rect\: [Rect2i](class_rect2i.md), epsilon\: [float](class_float.md) = 2.0) |const| [🔗](class_bitmap.md)

Creates an [Array](class_array.md) of polygons covering a rectangular portion of the bitmap. It uses a marching squares algorithm, followed by Ramer-Douglas-Peucker (RDP) reduction of the number of vertices. Each polygon is described as a [PackedVector2Array](class_packedvector2array.md) of its vertices.

To get polygons covering the whole bitmap, pass:

```
Rect2(Vector2(), get_size())
```

`epsilon` is passed to RDP to control how accurately the polygons cover the bitmap: a lower `epsilon` corresponds to more points in the polygons.

----

|void| **resize**(new_size\: [Vector2i](class_vector2i.md)) [🔗](class_bitmap.md)

Resizes the image to `new_size`.

----

|void| **set_bit**(x\: [int](class_int.md), y\: [int](class_int.md), bit\: [bool](class_bool.md)) [🔗](class_bitmap.md)

Sets the bitmap's element at the specified position, to the specified value.

----

|void| **set_bit_rect**(rect\: [Rect2i](class_rect2i.md), bit\: [bool](class_bool.md)) [🔗](class_bitmap.md)

Sets a rectangular portion of the bitmap to the specified value.

----

|void| **set_bitv**(position\: [Vector2i](class_vector2i.md), bit\: [bool](class_bool.md)) [🔗](class_bitmap.md)

Sets the bitmap's element at the specified position, to the specified value.
