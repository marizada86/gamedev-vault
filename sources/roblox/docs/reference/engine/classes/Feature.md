---
title: "Feature"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Feature.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Feature.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Feature
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df4889cc79b2778a8f706718c2144042f86bba91d3e9e2d11101a011d942b826
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Feature

The base class for the legacy motor system.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** Hole, MotorFeature

## Description

The base class for the legacy motor system.

## Properties

### Feature.FaceId

Sets what side of the Parent the object is on.

Sets what side of the Parent the object is on.

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Feature.InOut

Controls how the Feature is positioned on it's parent's surface, in
correspondence to the Feature's [`Class.Feature.LeftRight`](Feature.md) and
[`Class.Feature.TopBottom`](Feature.md) properties.

Controls how the Feature is positioned on it's parent's surface, in
correspondence to the Feature's [`Class.Feature.LeftRight`](Feature.md) and
[`Class.Feature.TopBottom`](Feature.md) properties.

- **Type:** `InOut`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Feature.LeftRight

Controls whether the feature is shifted to the left, center, or right on
the surface.

Controls whether the feature is shifted to the left, center, or right on
the surface.

- **Type:** `LeftRight`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Feature.TopBottom

Controls whether the feature is shifted to the top, center, or bottom on
the surface.

Controls whether the feature is shifted to the top, center, or bottom on
the surface.

- **Type:** `TopBottom`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
