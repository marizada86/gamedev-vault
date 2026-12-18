---
title: "NegateOperation"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NegateOperation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NegateOperation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NegateOperation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 52a6ed2c48e4a968aac5d84c6cc9fa965866cfb65942a18efbc3d616feea11c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NegateOperation

Result of a part that has been negated for use in solid modeling.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PartOperation

## Description

A **NegateOperation** is the result of a part that has been negated through
Studio's solid modeling **Negate** tool.

A negated part turns pink and translucent as an indicator of its state. If the
negated part is then unioned with a normal part using the **Union** tool,
sections where the negated part overlaps the normal part will be cut out.

Note that you can undo part negation by selecting the negated part and
clicking **Negate** again.

See [Solid Modeling](../../../parts/solid-modeling.md) to learn more about
Studio's solid modeling tools and methods.
