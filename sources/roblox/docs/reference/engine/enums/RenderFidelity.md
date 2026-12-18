---
title: "RenderFidelity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RenderFidelity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RenderFidelity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RenderFidelity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7ac1d200ff30e2ae4c0715418bd1783cbc06f64588ad55d959490dc50f6553ed
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RenderFidelity

Determines the level of detail that solid modeled and mesh parts will be shown
in.

- **Kind:** enum

## Description

This enum determines the level of detail that
[meshes](../../../parts/meshes.md) and
[solid modeled](../../../parts/solid-modeling.md) parts will be shown in. The
default is **Automatic**, meaning the object's detail is based on its distance
from the camera as outlined in the following table.

<table>
    <thead>
        <tr>
            <th>Distance From Camera</th>
            <th>Render Fidelity</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Less than 250 studs</td>
            <td>Highest</td>
        </tr>
        <tr>
            <td>250 to 500 studs</td>
            <td>Medium</td>
        </tr>
        <tr>
            <td>500 or more studs</td>
            <td>Lowest</td>
        </tr>
    </tbody>
</table>

## Items

- **Automatic** (value 0) — Object's level of detail is dynamically controlled by its distance from the camera (see table above).
- **Precise** (value 1) — Object is rendered in the highest fidelity regardless of its distance from the camera.
- **Performance** (value 2) — Push performance as much as possible, trying to maintain quality if possible, and discarding appearance if that's necessary to reach performance. This means that the performance will always be excellent, but mesh visuals may be affected negatively.
