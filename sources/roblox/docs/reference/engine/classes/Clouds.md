---
title: "Clouds"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Clouds.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Clouds.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Clouds
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 774732925f8788aad6fa56e46b78e456a2846ade1d229aac1b3b47776c825dbf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Clouds

Renders realistic clouds that drift slowly across the sky.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The **Clouds** object renders realistic clouds that drift slowly across the
sky. Both cloud cover and density can be adjusted, as well as cloud color to
achieve atmospheres like stormy skies, moody sunsets, alien worlds, etc.

See the <a href="../../../environment/clouds.md">Dynamic Clouds</a> article
for a summary of properties and expected results.

## Properties

### Clouds.Color

Controls the material color of cloud particles.

This property controls the material color of cloud particles. However,
cloud color is influenced by several [`Class.Lighting`](Lighting.md) and
[`Class.Atmosphere`](Atmosphere.md) properties, so it is not intended as a dedicated
property to simulate colored sunsets, sunrises, etc.

See the <a href="../../../environment/clouds.md">Dynamic Clouds</a>
article for a summary of properties and expected results.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Clouds.Cover

Defines the cloud cover within the overall skyscape layer.

This property defines the cloud cover within the overall skyscape layer.
Valid range is from 0 to 1 (sparse cloud cover to full cloud cover).

See the <a href="../../../environment/clouds.md">Dynamic Clouds</a>
article for a summary of properties and expected results.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Clouds.Density

Controls the particulate density of clouds.

This property controls the particulate density of clouds (the proportion
of airborne water vapor particles at full cloud cover).

See the <a href="../../../environment/clouds.md">Dynamic Clouds</a>
article for a summary of properties and expected results.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Clouds.Enabled

Toggles rendering of the [`Class.Clouds`](Clouds.md) object.

This property toggles rendering of the [`Class.Clouds`](Clouds.md) object. Useful for
toggling on/off different [`Class.Clouds`](Clouds.md) objects that exist in the same
place.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
