---
title: "ControllerSensor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ControllerSensor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ControllerSensor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ControllerSensor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7581eb9c0533e5bd86ee71484a299db11bc3cfc702e5bd81807a38f2ef0aab3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ControllerSensor

An abstract base class for [`Class.SensorBase`](SensorBase.md) types that supply sensory data
to a character controller.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SensorBase
- **Tags:** NotCreatable
- **Descendants:** ControllerPartSensor

## Description

[`Class.ControllerSensor`](ControllerSensor.md) is an abstract base class for [`Class.SensorBase`](SensorBase.md)
types whose output is intended to be consumed by a physics-based character
controller such as a [`Class.ControllerManager`](ControllerManager.md). A [`Class.ControllerManager`](ControllerManager.md)
reads its [`Class.ControllerManager.GroundSensor`](ControllerManager.md) and
[`Class.ControllerManager.ClimbSensor`](ControllerManager.md), both of which are
[`ControllerSensors`](ControllerSensor.md), to determine how its
[`Class.ControllerManager.RootPart`](ControllerManager.md) interacts with the world.

[`Class.ControllerSensor`](ControllerSensor.md) adds no members of its own; it groups the concrete
sensor types that provide controller-relevant data, such as
[`Class.ControllerPartSensor`](ControllerPartSensor.md), which detects floors and ladders using the same
logic as a [`Class.Humanoid`](Humanoid.md). Because it is abstract, you don't create a
[`Class.ControllerSensor`](ControllerSensor.md) directly; use one of its subclasses instead.
