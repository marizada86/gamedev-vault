---
title: "FileSystemWalkMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FileSystemWalkMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FileSystemWalkMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FileSystemWalkMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e11a646fcfa3823fc0295fd220a976ca1519749bcec6eaabfe286fb153b59ea
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FileSystemWalkMode

Controls whether `Class.FileSystemService:Walk()` descends into
subdirectories.

- **Kind:** enum

## Description

Controls whether `Class.FileSystemService:Walk()` traverses only the immediate
entries of the target directory or also descends recursively into
subdirectories. Pass one of these values as the `mode` argument to `Walk`;
when `mode` is omitted the method defaults to
[`Enum.FileSystemWalkMode.NonRecursive`](FileSystemWalkMode.md).

## Items

- **NonRecursive** (value 0) — Visits only the immediate entries of the specified directory, without descending into subdirectories.
- **Recursive** (value 1) — Visits all entries in the specified directory and all of its subdirectories, incrementing the iterator's `Depth` field for each level descended.
