---
title: "ServiceProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ServiceProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ServiceProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ServiceProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d69cf395ce1a1921d0983b3a856d084a5280d675fd8de146cfb0b72bf25e6b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ServiceProvider

A ServiceProvider is an abstract class, which stores, and provides certain
singleton classes, depending on what inherited class you are using its members
with.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** DataModel, GenericSettings

## Description

A ServiceProvider is an abstract base class that manages a registry of
singleton service instances. The [`Class.DataModel`](DataModel.md) (accessible in Lua as
`game`) is the primary ServiceProvider in an experience. Services are created
lazily the first time they are requested via
[`Class.ServiceProvider:GetService()`](ServiceProvider.md) and remain available for the lifetime of
the DataModel.

You do not create ServiceProvider instances directly; instead you interact
with its members through the DataModel.

## Methods

### ServiceProvider:FindService

Returns the service specified by the given className if it's already
created, errors for an invalid name.

Returns the service with the given class name only if it has already been
created. Unlike [`Class.ServiceProvider:GetService()`](ServiceProvider.md), this method does not
create the service when it does not yet exist; it returns `nil` instead.
If `className` is not a valid service name, the method throws an error.

This method is thread-safe and can be called from any thread context. It
is useful when you need to check whether a service is present without
triggering its initialization, for example during cleanup or conditional
logic that should not force service creation.

- **Code samples:** ServiceProvider-FindService1
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `className` (`string`) — The class name of the service to find.

**Returns**

- `Instance` — The service instance if it has already been created, or nil if the service does not yet exist.

### ServiceProvider:GetService

Returns the service with the requested class name, creating it if it does
not exist.

Returns a service with the class name requested. When called with the name
of a service (such as [`Class.Debris`](Debris.md)) it will return the instance of that
service. If the service does not yet exist it will be created and the new
service is returned. This is the only way to create some services, and can
also be used for services that have unusual names, e.g. RunService's name
is "Run Service".

Note:

- This function will return `nil` if the className parameter is an
  existing class, but the class is not a service.
- If you attempt to fetch a service that is present under another Object,
  an error will be thrown stating that the "singleton serviceName already
  exists".

- **Code samples:** ServiceProvider-GetService1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `className` (`string`) — The class name of the requested service.

**Returns**

- `Instance` — An instance of the requested service.

### ServiceProvider:getService

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of
[`Class.ServiceProvider:GetService()`](ServiceProvider.md) which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `className` (`string`)

**Returns**

- `Instance`

### ServiceProvider:service

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.ServiceProvider:GetService()`](ServiceProvider.md)
which should be used in all new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `className` (`string`)

**Returns**

- `Instance`

## Events

### ServiceProvider.Close

Fires when the current place is exited.

Fires when the game instance is shutting down, immediately before services
and instances are torn down. On the server this occurs when the last
player leaves or the server is closed; on the client it fires when the
player leaves the experience.

Connect to this event to perform final cleanup such as saving player data
with [`Class.DataStoreService`](DataStoreService.md). Handlers run synchronously — the engine
waits for all connected callbacks to return before proceeding with
shutdown.

- **Code samples:** ServiceProvider-Close1
- **security:** None

### ServiceProvider.ServiceAdded

Fired when a service is created.

Fires after a service is added to the DataModel. The `service` parameter
is the [`Class.Instance`](Instance.md) of the newly added service. Because services are
created lazily (the first time [`Class.ServiceProvider:GetService()`](ServiceProvider.md) is
called for them), this event lets you react to a service becoming
available without polling for it.

- **security:** None

**Parameters**

- `service` (`Instance`) — The instance of the service that was added.

### ServiceProvider.ServiceRemoving

Fired when a service is about to be removed.

Fires just before a service is removed from the DataModel. The `service`
parameter is the [`Class.Instance`](Instance.md) that is about to be removed. This event
fires during DataModel teardown, giving listeners a chance to disconnect
from the service or release references before the service is destroyed.

- **security:** None

**Parameters**

- `service` (`Instance`) — The Instance of the service that is about to be removed.
