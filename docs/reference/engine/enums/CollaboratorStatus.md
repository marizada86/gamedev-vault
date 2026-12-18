---
title: "CollaboratorStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CollaboratorStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CollaboratorStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CollaboratorStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f666a4489bbe2ee0ffbd0640f7350775da7a6d089566b31be74cdc3ab8b92dc2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CollaboratorStatus

Describes the current editing activity of a collaborator in a Team Create
session.

- **Kind:** enum

## Description

Describes the current editing activity of a collaborator in a Team Create
session. Stored on `Collaborator.Status` (defaults to
[`Enum.CollaboratorStatus.None`](CollaboratorStatus.md)) and updated server-side via
`CollaboratorsService`. Do not set `Collaborator.Status` from client code;
call through `CollaboratorsService` so server-side access checks apply.

## Items

- **None** (value 0) — The collaborator has no active editing context; this is the default status.
- **Editing3D** (value 1) — The collaborator is actively working in the 3D viewport.
- **Scripting** (value 2) — The collaborator is editing a script that is replicated to the server.
- **PrivateScripting** (value 3) — The collaborator is editing a script that is not replicated to the server (a local or module script not visible server-side).
