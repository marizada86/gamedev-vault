---
title: "FormFactorPart"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FormFactorPart.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FormFactorPart.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FormFactorPart
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5f5e0ee32899e4c893aa5e7057db2a747b897af9cecaab8e0a54fb251388f0fe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FormFactorPart

The FormFactorPart class is an abstract class. It inherits from the BasePart
class and adds the FormFactor property to classes that inherit from it.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePart
- **Tags:** NotCreatable
- **Deprecated:** This class has been deprecated along with the
[`Class.FormFactorPart.FormFactor`](FormFactorPart.md) property.
- **Descendants:** Part, WedgePart

## Description

The FormFactorPart class is an abstract class. It inherits from the
[`Class.BasePart`](BasePart.md) class and adds the [`Class.FormFactorPart.FormFactor`](FormFactorPart.md) property
to classes that inherit from it.

## Properties

### FormFactorPart.FormFactor

This used to specify a grid constraint of the part's size. No longer does
anything.

- **Type:** `FormFactor`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property has been deprecated and should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`

### FormFactorPart.formFactor

Determines how a part acts when resized and the values that which its size
can take.

- **Type:** `FormFactor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property has been deprecated and should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`
