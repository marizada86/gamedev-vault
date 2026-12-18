---
title: "MLSession"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MLSession.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MLSession.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MLSession
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 944e68cc04872752a5d519c43dcab92e2eeb45532eb509c5cd98697b51cb60f9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MLSession

A machine-learning inference session that wraps a single loaded model and runs
it through [`Class.MLSession:ForwardAsync()`](MLSession.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

An `MLSession` wraps a single loaded neural-network model and runs inference
on it. You don't construct a session directly; instead,
[`Class.MLService:CreateSessionAsync()`](MLService.md) loads a model bundle for a given asset
and returns a ready-to-use session. Call
[`ForwardAsync()`](MLSession.md) on that session to run the
model's forward pass on your input data and receive its output.

## Methods

### MLSession:ForwardAsync

Runs the session's model on the given input and asynchronously returns the
model's output.

Runs inference for the session's loaded model.

If the model declares a dynamic output dimension, the call errors. Calling
this method on a session with no valid loaded model also errors.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `data` (`Dictionary`) — A dictionary mapping each of the model's input names to that input's tensor, given as a nested array of numbers matching the input's shape.

**Returns**

- `Dictionary` — A dictionary mapping each of the model's output names to that output's tensor, given as a nested array of numbers matching the output's shape.
