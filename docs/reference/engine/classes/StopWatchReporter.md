---
title: "StopWatchReporter"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StopWatchReporter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StopWatchReporter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StopWatchReporter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8ce6adcf3be1b860fb0727ffdf1c347e212434cb109fb6c8b2f51e96ec8b6cf5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StopWatchReporter

A service that times named tasks and reports their durations, classified by
device platform and country code. Not available to creator scripts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Not available to creator scripts. [`Class.StopWatchReporter`](StopWatchReporter.md) is used by the
Roblox app to measure the duration of logic flows. Each measurement is
classified by device platform and country code.

The service groups timing measurements into named reports. Starting a task
begins timing a named task within a report and returns an integer task ID;
finishing a task stops that task's timer; and sending a report finalizes it,
submitting the elapsed time of each finished task and preventing any further
tasks from being added to that report.

Timing is only collected on the Android and iOS clients; on other platforms
these methods do nothing and starting a task returns `-1`.
