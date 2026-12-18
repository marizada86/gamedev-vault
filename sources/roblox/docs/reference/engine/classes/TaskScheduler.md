---
title: "TaskScheduler"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TaskScheduler.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TaskScheduler.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TaskScheduler
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1bcab9570db2f5daa46ffa306111e2502ad3799f798dce8ccac951f5b3822a6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TaskScheduler

Collection of settings for the _Task Scheduler_ feature.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

TaskScheduler is a read-only settings class responsible for the Task Scheduler
feature. Can be found in Roblox Studio's settings with the name _Task
Scheduler_.

## Properties

### TaskScheduler.SchedulerDutyCycle

The average time divided by the average interval of the duty cycle.

The average time divided by the average interval of the duty cycle.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### TaskScheduler.SchedulerRate

The current average rate of the task scheduler.

The current average rate of the task scheduler.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### TaskScheduler.ThreadPoolConfig

The specified thread pooling configuration for the task scheduler.

The specified thread pooling configuration for the task scheduler.

- **Type:** `ThreadPoolConfig`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Configuration
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### TaskScheduler.ThreadPoolSize

The current size of the thread pool.

The current size of the thread pool.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
