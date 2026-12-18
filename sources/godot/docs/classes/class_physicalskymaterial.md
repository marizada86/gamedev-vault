---
title: "PhysicalSkyMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicalskymaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicalskymaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicalskymaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 269bb54a10ee6b785f9dfd8cef1d234411b2655d5760f42ecc6780fa35eff539
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicalSkyMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material that defines a sky for a [Sky](class_sky.md) resource by a set of physical properties.

## Description

The **PhysicalSkyMaterial** uses the Preetham analytic daylight model to draw a sky based on physical properties. This results in a substantially more realistic sky than the [ProceduralSkyMaterial](class_proceduralskymaterial.md), but it is slightly slower and less flexible.

The **PhysicalSkyMaterial** only supports one sun. The color, energy, and direction of the sun are taken from the first [DirectionalLight3D](class_directionallight3d.md) in the scene tree.

## Properties

| [float](class_float.md) | [energy_multiplier](class_physicalskymaterial.md) | `1.0` |
| --- | --- | --- |
| [Color](class_color.md) | [ground_color](class_physicalskymaterial.md) | `Color(0.1, 0.07, 0.034, 1)` |
| [float](class_float.md) | [mie_coefficient](class_physicalskymaterial.md) | `0.005` |
| [Color](class_color.md) | [mie_color](class_physicalskymaterial.md) | `Color(0.69, 0.729, 0.812, 1)` |
| [float](class_float.md) | [mie_eccentricity](class_physicalskymaterial.md) | `0.8` |
| [Texture2D](class_texture2d.md) | [night_sky](class_physicalskymaterial.md) |  |
| [float](class_float.md) | [rayleigh_coefficient](class_physicalskymaterial.md) | `2.0` |
| [Color](class_color.md) | [rayleigh_color](class_physicalskymaterial.md) | `Color(0.3, 0.405, 0.6, 1)` |
| [float](class_float.md) | [sun_disk_scale](class_physicalskymaterial.md) | `1.0` |
| [float](class_float.md) | [turbidity](class_physicalskymaterial.md) | `10.0` |
| [bool](class_bool.md) | [use_debanding](class_physicalskymaterial.md) | `true` |

----

## Property Descriptions

[float](class_float.md) **energy_multiplier** = `1.0` [🔗](class_physicalskymaterial.md)

- |void| **set_energy_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_energy_multiplier**()

The sky's overall brightness multiplier. Higher values result in a brighter sky.

----

[Color](class_color.md) **ground_color** = `Color(0.1, 0.07, 0.034, 1)` [🔗](class_physicalskymaterial.md)

- |void| **set_ground_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_ground_color**()

Modulates the [Color](class_color.md) on the bottom half of the sky to represent the ground.

----

[float](class_float.md) **mie_coefficient** = `0.005` [🔗](class_physicalskymaterial.md)

- |void| **set_mie_coefficient**(value\: [float](class_float.md))
- [float](class_float.md) **get_mie_coefficient**()

Controls the strength of [Mie scattering](https://en.wikipedia.org/wiki/Mie_scattering) for the sky. Mie scattering results from light colliding with larger particles (like water). On earth, Mie scattering results in a whitish color around the sun and horizon.

----

[Color](class_color.md) **mie_color** = `Color(0.69, 0.729, 0.812, 1)` [🔗](class_physicalskymaterial.md)

- |void| **set_mie_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_mie_color**()

Controls the [Color](class_color.md) of the [Mie scattering](https://en.wikipedia.org/wiki/Mie_scattering) effect. While not physically accurate, this allows for the creation of alien-looking planets.

----

[float](class_float.md) **mie_eccentricity** = `0.8` [🔗](class_physicalskymaterial.md)

- |void| **set_mie_eccentricity**(value\: [float](class_float.md))
- [float](class_float.md) **get_mie_eccentricity**()

Controls the direction of the [Mie scattering](https://en.wikipedia.org/wiki/Mie_scattering). A value of `1` means that when light hits a particle it's passing through straight forward. A value of `-1` means that all light is scatter backwards.

----

[Texture2D](class_texture2d.md) **night_sky** [🔗](class_physicalskymaterial.md)

- |void| **set_night_sky**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_night_sky**()

[Texture2D](class_texture2d.md) for the night sky. This is added to the sky, so if it is bright enough, it may be visible during the day.

----

[float](class_float.md) **rayleigh_coefficient** = `2.0` [🔗](class_physicalskymaterial.md)

- |void| **set_rayleigh_coefficient**(value\: [float](class_float.md))
- [float](class_float.md) **get_rayleigh_coefficient**()

Controls the strength of the [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering). Rayleigh scattering results from light colliding with small particles. It is responsible for the blue color of the sky.

----

[Color](class_color.md) **rayleigh_color** = `Color(0.3, 0.405, 0.6, 1)` [🔗](class_physicalskymaterial.md)

- |void| **set_rayleigh_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_rayleigh_color**()

Controls the [Color](class_color.md) of the [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering). While not physically accurate, this allows for the creation of alien-looking planets. For example, setting this to a red [Color](class_color.md) results in a Mars-looking atmosphere with a corresponding blue sunset.

----

[float](class_float.md) **sun_disk_scale** = `1.0` [🔗](class_physicalskymaterial.md)

- |void| **set_sun_disk_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_sun_disk_scale**()

Sets the size of the sun disk. Default value is based on Sol's perceived size from Earth.

----

[float](class_float.md) **turbidity** = `10.0` [🔗](class_physicalskymaterial.md)

- |void| **set_turbidity**(value\: [float](class_float.md))
- [float](class_float.md) **get_turbidity**()

Sets the thickness of the atmosphere. High turbidity creates a foggy-looking atmosphere, while a low turbidity results in a clearer atmosphere.

----

[bool](class_bool.md) **use_debanding** = `true` [🔗](class_physicalskymaterial.md)

- |void| **set_use_debanding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_debanding**()

If `true`, enables debanding. Debanding adds a small amount of noise which helps reduce banding that appears from the smooth changes in color in the sky.
