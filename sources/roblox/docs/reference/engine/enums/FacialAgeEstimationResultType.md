---
title: "FacialAgeEstimationResultType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FacialAgeEstimationResultType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FacialAgeEstimationResultType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FacialAgeEstimationResultType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd15c0a885d7e351cc2672ff37cf586eae48842de65877289db68cc8ecc9449e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FacialAgeEstimationResultType

Describes the outcome of a facial age estimation inquiry initiated by
`Class.FacialAgeEstimationService`.

- **Kind:** enum

## Description

Describes the outcome of a facial age estimation inquiry initiated by
`Class.FacialAgeEstimationService`. The result type is reported as the `type`
field of the dictionary returned by
`Class.FacialAgeEstimationService:InquiryAsync()`.

## Items

- **Complete** (value 0) — The facial age estimation inquiry finished successfully.
- **Cancel** (value 1) — The facial age estimation inquiry was cancelled before it could complete.
- **Error** (value 2) — The facial age estimation inquiry failed due to an error.
