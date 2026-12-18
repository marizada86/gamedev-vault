---
title: "GLTFObjectModelProperty"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfobjectmodelproperty.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfobjectmodelproperty.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfobjectmodelproperty.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02fd697ab80a818ec69a70b0acb74bb8cf66246436bdcbd82445d3fa1b2685cb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFObjectModelProperty

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes how to access a property as defined in the glTF object model.

## Description

GLTFObjectModelProperty defines a mapping between a property in the glTF object model and a NodePath in the Godot scene tree. This can be used to animate properties in a glTF file using the `KHR_animation_pointer` extension, or to access them through an engine-agnostic script such as a behavior graph as defined by the `KHR_interactivity` extension.

The glTF property is identified by JSON pointer(s) stored in [json_pointers](class_gltfobjectmodelproperty.md), while the Godot property it maps to is defined by [node_paths](class_gltfobjectmodelproperty.md). In most cases [json_pointers](class_gltfobjectmodelproperty.md) and [node_paths](class_gltfobjectmodelproperty.md) will each only have one item, but in some cases a single glTF JSON pointer will map to multiple Godot properties, or a single Godot property will be mapped to multiple glTF JSON pointers, or it might be a many-to-many relationship.

[Expression](class_expression.md) objects can be used to define conversions between the data, such as when glTF defines an angle in radians and Godot uses degrees. The [object_model_type](class_gltfobjectmodelproperty.md) property defines the type of data stored in the glTF file as defined by the object model, see [GLTFObjectModelType](class_gltfobjectmodelproperty.md) for possible values.

## Tutorials

- [GLTF Object Model](https://github.com/KhronosGroup/glTF/blob/main/specification/2.0/ObjectModel.adoc)

- [KHR_animation_pointer GLTF extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_animation_pointer)

## Properties

| [Expression](class_expression.md) | [gltf_to_godot_expression](class_gltfobjectmodelproperty.md) |  |
| --- | --- | --- |
| [Expression](class_expression.md) | [godot_to_gltf_expression](class_gltfobjectmodelproperty.md) |  |
| [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] | [json_pointers](class_gltfobjectmodelproperty.md) | `[]` |
| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [node_paths](class_gltfobjectmodelproperty.md) | `[]` |
| [GLTFObjectModelType](class_gltfobjectmodelproperty.md) | [object_model_type](class_gltfobjectmodelproperty.md) | `0` |
| [Variant.Type](class_@globalscope.md) | [variant_type](class_gltfobjectmodelproperty.md) | `0` |

## Methods

| \|void\| | [append_node_path](class_gltfobjectmodelproperty.md)(node_path\: [NodePath](class_nodepath.md)) |
| --- | --- |
| \|void\| | [append_path_to_property](class_gltfobjectmodelproperty.md)(node_path\: [NodePath](class_nodepath.md), prop_name\: [StringName](class_stringname.md)) |
| [GLTFAccessorType](class_gltfaccessor.md) | [get_accessor_type](class_gltfobjectmodelproperty.md)() \|const\| |
| [bool](class_bool.md) | [has_json_pointers](class_gltfobjectmodelproperty.md)() \|const\| |
| [bool](class_bool.md) | [has_node_paths](class_gltfobjectmodelproperty.md)() \|const\| |
| \|void\| | [set_types](class_gltfobjectmodelproperty.md)(variant_type\: [Variant.Type](class_@globalscope.md), obj_model_type\: [GLTFObjectModelType](class_gltfobjectmodelproperty.md)) |

----

## Enumerations

enum **GLTFObjectModelType**: [🔗](class_gltfobjectmodelproperty.md)

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_UNKNOWN** = `0`

Unknown or not set object model type. If the object model type is set to this value, the real type still needs to be determined.

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_BOOL** = `1`

Object model type "bool". Represented in the glTF JSON as a boolean, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "SCALAR". When encoded in an accessor, a value of `0` is `false`, and any other value is `true`.

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT** = `2`

Object model type "float". Represented in the glTF JSON as a number, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "SCALAR".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT_ARRAY** = `3`

Object model type "float\[\]". Represented in the glTF JSON as an array of numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "SCALAR".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT2** = `4`

Object model type "float2". Represented in the glTF JSON as an array of two numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "VEC2".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT3** = `5`

Object model type "float3". Represented in the glTF JSON as an array of three numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "VEC3".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT4** = `6`

Object model type "float4". Represented in the glTF JSON as an array of four numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "VEC4".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT2X2** = `7`

Object model type "float2x2". Represented in the glTF JSON as an array of four numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "MAT2".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT3X3** = `8`

Object model type "float3x3". Represented in the glTF JSON as an array of nine numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "MAT3".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_FLOAT4X4** = `9`

Object model type "float4x4". Represented in the glTF JSON as an array of sixteen numbers, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "MAT4".

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **GLTF_OBJECT_MODEL_TYPE_INT** = `10`

Object model type "int". Represented in the glTF JSON as a number, and encoded in a [GLTFAccessor](class_gltfaccessor.md) as "SCALAR". The range of values is limited to signed integers. For `KHR_interactivity`, only 32-bit integers are supported.

----

## Property Descriptions

[Expression](class_expression.md) **gltf_to_godot_expression** [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_gltf_to_godot_expression**(value\: [Expression](class_expression.md))
- [Expression](class_expression.md) **get_gltf_to_godot_expression**()

If set, this [Expression](class_expression.md) will be used to convert the property value from the glTF object model to the value expected by the Godot property. This is useful when the glTF object model uses a different unit system, or when the data needs to be transformed in some way. If `null`, the value will be copied as-is.

----

[Expression](class_expression.md) **godot_to_gltf_expression** [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_godot_to_gltf_expression**(value\: [Expression](class_expression.md))
- [Expression](class_expression.md) **get_godot_to_gltf_expression**()

If set, this [Expression](class_expression.md) will be used to convert the property value from the Godot property to the value expected by the glTF object model. This is useful when the glTF object model uses a different unit system, or when the data needs to be transformed in some way. If `null`, the value will be copied as-is.

----

[Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] **json_pointers** = `[]` [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_json_pointers**(value\: [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\])
- [Array](class_array.md)\[[PackedStringArray](class_packedstringarray.md)\] **get_json_pointers**()

The glTF object model JSON pointers used to identify the property in the glTF object model. In most cases, there will be only one item in this array, but specific cases may require multiple pointers. The items are themselves arrays which represent the JSON pointer split into its components.

----

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **node_paths** = `[]` [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_node_paths**(value\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\])
- [Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_node_paths**()

An array of [NodePath](class_nodepath.md)s that point to a property, or multiple properties, in the Godot scene tree. On import, this will either be set by [GLTFDocument](class_gltfdocument.md), or by a [GLTFDocumentExtension](class_gltfdocumentextension.md) class. For simple cases, use [append_path_to_property()](class_gltfobjectmodelproperty.md) to add properties to this array.

In most cases [node_paths](class_gltfobjectmodelproperty.md) will only have one item, but in some cases a single glTF JSON pointer will map to multiple Godot properties. For example, a [GLTFCamera](class_gltfcamera.md) or [GLTFLight](class_gltflight.md) used on multiple glTF nodes will be represented by multiple Godot nodes.

----

[GLTFObjectModelType](class_gltfobjectmodelproperty.md) **object_model_type** = `0` [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_object_model_type**(value\: [GLTFObjectModelType](class_gltfobjectmodelproperty.md))
- [GLTFObjectModelType](class_gltfobjectmodelproperty.md) **get_object_model_type**()

The type of data stored in the glTF file as defined by the object model. This is a superset of the available accessor types, and determines the accessor type.

----

[Variant.Type](class_@globalscope.md) **variant_type** = `0` [🔗](class_gltfobjectmodelproperty.md)

- |void| **set_variant_type**(value\: [Variant.Type](class_@globalscope.md))
- [Variant.Type](class_@globalscope.md) **get_variant_type**()

The type of data stored in the Godot property. This is the type of the property that the [node_paths](class_gltfobjectmodelproperty.md) point to.

----

## Method Descriptions

|void| **append_node_path**(node_path\: [NodePath](class_nodepath.md)) [🔗](class_gltfobjectmodelproperty.md)

Appends a [NodePath](class_nodepath.md) to [node_paths](class_gltfobjectmodelproperty.md). This can be used by [GLTFDocumentExtension](class_gltfdocumentextension.md) classes to define how a glTF object model property maps to a Godot property, or multiple Godot properties. Prefer using [append_path_to_property()](class_gltfobjectmodelproperty.md) for simple cases. Be sure to also call [set_types()](class_gltfobjectmodelproperty.md) once (the order does not matter).

----

|void| **append_path_to_property**(node_path\: [NodePath](class_nodepath.md), prop_name\: [StringName](class_stringname.md)) [🔗](class_gltfobjectmodelproperty.md)

High-level wrapper over [append_node_path()](class_gltfobjectmodelproperty.md) that handles the most common cases. It constructs a new [NodePath](class_nodepath.md) using `node_path` as a base and appends `prop_name` to the subpath. Be sure to also call [set_types()](class_gltfobjectmodelproperty.md) once (the order does not matter).

----

[GLTFAccessorType](class_gltfaccessor.md) **get_accessor_type**() |const| [🔗](class_gltfobjectmodelproperty.md)

The GLTF accessor type associated with this property's [object_model_type](class_gltfobjectmodelproperty.md). See [GLTFAccessor.accessor_type](class_gltfaccessor.md) for possible values, and see [GLTFObjectModelType](class_gltfobjectmodelproperty.md) for how the object model type maps to accessor types.

----

[bool](class_bool.md) **has_json_pointers**() |const| [🔗](class_gltfobjectmodelproperty.md)

Returns `true` if [json_pointers](class_gltfobjectmodelproperty.md) is not empty. This is used during export to determine if a **GLTFObjectModelProperty** can handle converting a Godot property to a glTF object model property.

----

[bool](class_bool.md) **has_node_paths**() |const| [🔗](class_gltfobjectmodelproperty.md)

Returns `true` if [node_paths](class_gltfobjectmodelproperty.md) is not empty. This is used during import to determine if a **GLTFObjectModelProperty** can handle converting a glTF object model property to a Godot property.

----

|void| **set_types**(variant_type\: [Variant.Type](class_@globalscope.md), obj_model_type\: [GLTFObjectModelType](class_gltfobjectmodelproperty.md)) [🔗](class_gltfobjectmodelproperty.md)

Sets the [variant_type](class_gltfobjectmodelproperty.md) and [object_model_type](class_gltfobjectmodelproperty.md) properties. This is a convenience method to set both properties at once, since they are almost always known at the same time. This method should be called once. Calling it again with the same values will have no effect.
