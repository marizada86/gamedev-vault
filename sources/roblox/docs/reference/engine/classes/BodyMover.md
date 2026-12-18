---
title: "BodyMover"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyMover.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyMover.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyMover
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 569dbb9ced68adbda97fed238e59439a1e0e875ad0ae4f8aaa8d3ca67c655465
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyMover

Base class for objects that continually exert forces to assemblies.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Deprecated
- **Deprecated:** This class has been deprecated. See the
[mover constraints](../../../physics/mover-constraints.md) article for an
overview of [`Class.BodyMover`](BodyMover.md) replacements, as well as the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).
- **Descendants:** BodyAngularVelocity, BodyForce, BodyGyro, BodyPosition, BodyThrust, BodyVelocity, RocketPropulsion

## Description

`BodyMover` is the abstract base class for the set of legacy objects that
exert forces to assemblies in different ways. In general, the subclasses of
`BodyMover` are:

- [`Class.BodyForce`](BodyForce.md) exerts a force relative to world coordinates.
- [`Class.BodyPosition`](BodyPosition.md) exerts force to maintain a certain world position.
- [`Class.BodyVelocity`](BodyVelocity.md) exerts force to maintain a certain velocity.
- [`Class.BodyThrust`](BodyThrust.md) exerts a force relative to object coordinates which
  applies torque if positioned in a certain way.
- [`Class.BodyGyro`](BodyGyro.md) exerts torque to maintain a certain orientation.
- [`Class.BodyAngularVelocity`](BodyAngularVelocity.md) exerts torque to maintain a certain angular
  velocity.
- [`Class.RocketPropulsion`](RocketPropulsion.md) exerts both translational and rotational forces to
  cause an assembly to track down another.
