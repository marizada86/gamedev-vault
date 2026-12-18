---
title: "GLTFLight"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltflight.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltflight.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltflight.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0f956becb68b6fc1b099572a95660cb373b44cd0b2038e1b126993e4194be0e9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFLight

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF light.

## Description

Represents a light as defined by the `KHR_lights_punctual` glTF extension.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [KHR_lights_punctual glTF extension spec](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_lights_punctual)

## Properties

| [Color](class_color.md) | [color](class_gltflight.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [inner_cone_angle](class_gltflight.md) | `0.0` |
| [float](class_float.md) | [intensity](class_gltflight.md) | `1.0` |
| [String](class_string.md) | [light_type](class_gltflight.md) | `""` |
| [float](class_float.md) | [outer_cone_angle](class_gltflight.md) | `0.7853982` |
| [float](class_float.md) | [range](class_gltflight.md) | `inf` |

## Methods

| [GLTFLight](class_gltflight.md) | [from_dictionary](class_gltflight.md)(dictionary\: [Dictionary](class_dictionary.md)) \|static\| |
| --- | --- |
| [GLTFLight](class_gltflight.md) | [from_node](class_gltflight.md)(light_node\: [Light3D](class_light3d.md)) \|static\| |
| [Variant](class_variant.md) | [get_additional_data](class_gltflight.md)(extension_name\: [StringName](class_stringname.md)) |
| \|void\| | [set_additional_data](class_gltflight.md)(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) |
| [Dictionary](class_dictionary.md) | [to_dictionary](class_gltflight.md)() \|const\| |
| [Light3D](class_light3d.md) | [to_node](class_gltflight.md)() \|const\| |

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_gltflight.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The [Color](class_color.md) of the light in linear space. Defaults to white. A black color causes the light to have no effect.

This value is linear to match glTF, but will be converted to nonlinear sRGB when creating a Godot [Light3D](class_light3d.md) node upon import, or converted to linear when exporting a Godot [Light3D](class_light3d.md) to glTF.

----

[float](class_float.md) **inner_cone_angle** = `0.0` [🔗](class_gltflight.md)

- |void| **set_inner_cone_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_inner_cone_angle**()

The inner angle of the cone in a spotlight. Must be less than or equal to the outer cone angle.

Within this angle, the light is at full brightness. Between the inner and outer cone angles, there is a transition from full brightness to zero brightness. When creating a Godot [SpotLight3D](class_spotlight3d.md), the ratio between the inner and outer cone angles is used to calculate the attenuation of the light.

----

[float](class_float.md) **intensity** = `1.0` [🔗](class_gltflight.md)

- |void| **set_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_intensity**()

The intensity of the light. This is expressed in candelas (lumens per steradian) for point and spot lights, and lux (lumens per m²) for directional lights. When creating a Godot light, this value is converted to a unitless multiplier.

----

[String](class_string.md) **light_type** = `""` [🔗](class_gltflight.md)

- |void| **set_light_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_light_type**()

The type of the light. The values accepted by Godot are "point", "spot", and "directional", which correspond to Godot's [OmniLight3D](class_omnilight3d.md), [SpotLight3D](class_spotlight3d.md), and [DirectionalLight3D](class_directionallight3d.md) respectively.

----

[float](class_float.md) **outer_cone_angle** = `0.7853982` [🔗](class_gltflight.md)

- |void| **set_outer_cone_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_outer_cone_angle**()

The outer angle of the cone in a spotlight. Must be greater than or equal to the inner angle.

At this angle, the light drops off to zero brightness. Between the inner and outer cone angles, there is a transition from full brightness to zero brightness. If this angle is a half turn, then the spotlight emits in all directions. When creating a Godot [SpotLight3D](class_spotlight3d.md), the outer cone angle is used as the angle of the spotlight.

----

[float](class_float.md) **range** = `inf` [🔗](class_gltflight.md)

- |void| **set_range**(value\: [float](class_float.md))
- [float](class_float.md) **get_range**()

The range of the light, beyond which the light has no effect. glTF lights with no range defined behave like physical lights (which have infinite range). When creating a Godot light, the range is clamped to `4096.0`.

----

## Method Descriptions

[GLTFLight](class_gltflight.md) **from_dictionary**(dictionary\: [Dictionary](class_dictionary.md)) |static| [🔗](class_gltflight.md)

Creates a new GLTFLight instance by parsing the given [Dictionary](class_dictionary.md).

----

[GLTFLight](class_gltflight.md) **from_node**(light_node\: [Light3D](class_light3d.md)) |static| [🔗](class_gltflight.md)

Create a new GLTFLight instance from the given Godot [Light3D](class_light3d.md) node.

----

[Variant](class_variant.md) **get_additional_data**(extension_name\: [StringName](class_stringname.md)) [🔗](class_gltflight.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_additional_data**(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) [🔗](class_gltflight.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **to_dictionary**() |const| [🔗](class_gltflight.md)

Serializes this GLTFLight instance into a [Dictionary](class_dictionary.md).

----

[Light3D](class_light3d.md) **to_node**() |const| [🔗](class_gltflight.md)

Converts this GLTFLight instance into a Godot [Light3D](class_light3d.md) node.
