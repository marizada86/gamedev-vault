---
title: "Debris"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Debris.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Debris.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Debris
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bca16536dd332f2b93cb6c887b40e428d1038d2058673ebfdf75118ae22a91c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Debris

Allows scheduling the guaranteed destruction of an object without yielding.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Debris-AddItem

## Description

The **Debris** service allows scheduling guaranteed destruction of an object
without yielding.

###### Advantages

Besides creating a bit of a mess, objects that are no longer required can use
up system memory and cause an experience to run slower over time. For this
reason, it's always advised to call [`Class.Instance:Destroy()`](Instance.md) on objects you
no longer need. In some cases, however, an object may have a specific period
of utility before it can be destroyed.

Consider a wall being smashed into individual bricks. If you want a brick to
linger for 3 seconds before being destroyed, you can use the following code:

```lua
task.wait(3)
brick:Destroy()
```

However, waiting causes the thread to yield which may be undesired. To avoid
yielding, a callback function can be scheduled to run on a new thread after 3
seconds:

```lua
task.delay(3, function()
	brick:Destroy()
end)
```

Or in one line:

```lua
task.delay(3, brick.Destroy, brick)
```

While this now avoids yielding, it has a potential drawback in that the
scheduled callback will never run if the script is disabled or destroyed
before the callback runs.

This is where [`Class.Debris`](Debris.md) has a specific advantage, as it does not yield
the current thread and runs outside the context of the script, guaranteeing
the instance is eventually destroyed even if the script is disabled or
destroyed. The following code does not yield and guarantees the instance will
be destroyed:

```lua
Debris:AddItem(brick, 3)
```

Note that [`Class.Debris`](Debris.md) has a hardcoded maximum of 1,000 objects, so if more
than 1,000 items are added, the oldest debris will be destroyed instantly to
make room for new debris.

## Properties

### Debris.MaxItems

The maximum number of items that can be assigned to the [`Class.Debris`](Debris.md)
service at one time.

The maximum number of items that can be assigned to the Debris service at
one time.

If this number is exceeded, objects are automatically destroyed in order
from oldest to newest until the amount is less than or equal to MaxItems.

This property is currently restricted and will error if set. The value is
hardcoded to 1,000 items.

- **Type:** `int`
- **Tags:** Deprecated
- **Deprecated:** This property is deprecated and should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### Debris:AddItem

Schedules a given [`Class.Instance`](Instance.md) for destruction within the specified
lifetime.

Schedules a given [`Class.Instance`](Instance.md) for destruction within the specified
lifetime. After the `lifetime` argument has elapsed, the object is
destroyed in the same manner as [`Class.Instance:Destroy()`](Instance.md). Note that the
`lifetime` argument is optional and defaults to 10 seconds.

Note that [`Class.Debris`](Debris.md) has a hardcoded maximum of 1,000 objects, so if
more than 1,000 items are added, the oldest debris will be destroyed
instantly to make room for new debris. This means you should treat the
`lifetime` parameter as a **maximum** lifetime, not an exact lifetime.

- **Code samples:** Debris-AddItem
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `item` (`Instance`) — The [`Class.Instance`](Instance.md) to add to [`Class.Debris`](Debris.md).
- `lifetime` (`double`, default `10`) — Number of seconds before the [`Class.Instance`](Instance.md) should be destroyed.

**Returns**

- `()`

### Debris:addItem

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Debris:AddItem()`](Debris.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `item` (`Instance`)
- `lifetime` (`double`, default `10`)

**Returns**

- `()`
