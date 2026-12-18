---
title: "CollectionService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CollectionService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CollectionService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CollectionService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d9ad6baeaeea109a4ea9384b14a504ce8e0e34eea7e52820f2c9a83ee3eb9f80
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CollectionService

A service which manages instance collections using assigned tags.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`CollectionService` manages groups (collections) of instances with **tags**.
Tags are sets of strings applied to instances that replicate from the server
to the client. They are also serialized when places are saved.

The primary use of `CollectionService` is to register instances with specific
tags that you can use to extend their behavior. If you find yourself adding
the same script to many different instances, a script that uses
`CollectionService` may be better.

Tags can be added or removed through this class' methods such as
[`AddTag()`](CollectionService.md) or
[`RemoveTag()`](CollectionService.md). They can also be managed
directly in Studio through the
[Tags](../../../studio/properties.md#instance-tags) section of an instance's
properties.

###### Replication

When tags replicate, **all tags on an instance replicate at the same time**.
Therefore, if you set a tag on an instance from the client then add/remove a
**different** tag on the same instance from the server, the client's local
tags on the instance are overwritten. In
[`StreamingEnabled`](Workspace.md) places, instances can be
unloaded as they leave the client's streamed area. If such an instance
re-enters the streamed area, properties and tags will be re-synchronized from
the server. This can cause changes made by [`LocalScripts`](LocalScript.md) to
be overwritten/removed.

## Methods

### CollectionService:AddTag

Applies a tag to an [`Class.Instance`](Instance.md).

This method applies a tag to an [`Class.Instance`](Instance.md), doing nothing if the tag
is already applied to that instance. Successfully adding a tag will fire a
signal created by
[`GetInstanceAddedSignal()`](CollectionService.md)
with the given tag.

###### Warnings

- An instance's tags that were added client-side will be dropped if the
  server later adds or removes a tag on that instance because the server
  replicates all tags together and overwrites previous tags.

- When tagging an instance, it is common that some resources are used to
  give the tag its functionality, for example event connections or tables.
  To prevent memory leaks, it's a good idea to clean these up (disconnect,
  set to `nil`, etc.) when no longer needed for a tag. Do this when
  calling [`RemoveTag()`](CollectionService.md), calling
  [`Class.Instance:Destroy()`](Instance.md) or in a function connected to a signal
  returned by
  [`GetInstanceRemovedSignal()`](CollectionService.md).

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The [`Class.Instance`](Instance.md) to apply the tag to.
- `tag` (`string`) — The tag string to apply to the instance.

**Returns**

- `()`

### CollectionService:CreateCollection

Creates a [`Datatype.Collection`](../datatypes/Collection.md) that tracks every instance matching a
query.

Creates a [`Datatype.Collection`](../datatypes/Collection.md), a live group of instances defined by a
query. Unlike [`GetTagged()`](CollectionService.md), which
returns a fixed array, a collection keeps tracking which instances match
and runs your callbacks as instances join and leave.

See [`Datatype.Collection`](../datatypes/Collection.md) for query syntax, callbacks, and lifetime.

```lua
local CollectionService = game:GetService("CollectionService")

-- Every Part tagged KillBrick under Workspace
local killBricks = CollectionService:CreateCollection("Part.KillBrick")

function killBricks.OnTouched(brick: Part, otherPart: BasePart)
	local character = otherPart.Parent
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = 0
	end
end
```

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `query` (`string`) — The selector that defines which instances belong to the collection. See [`Datatype.Collection`](../datatypes/Collection.md) for the syntax.
- `root` (`Instance`, default `nil`) — The collection only tracks descendants of this instance. Defaults to [`Class.Workspace`](Workspace.md).

**Returns**

- `Collection` — A [`Datatype.Collection`](../datatypes/Collection.md) that tracks instances matching `query`.

### CollectionService:GetAllTags

Returns an array of all tags in the experience.

Returns an array of all tags that currently have at least one tagged
instance inside the [`Class.DataModel`](DataModel.md). The returned array does not
guarantee any particular ordering.

A tag appears in the result as soon as any instance bearing it enters the
[`Class.DataModel`](DataModel.md) (for example by being parented to [`Class.Workspace`](Workspace.md)),
and it is removed from the result once the last instance with that tag
leaves the [`Class.DataModel`](DataModel.md) or has the tag removed. This means calling
`GetAllTags()` immediately after removing the last instance with a given
tag will no longer include that tag.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `Array` — An array of all tags that currently have at least one tagged instance in the [`Class.DataModel`](DataModel.md).

### CollectionService:GetCollection

Returns all instances of a given class which are in the [`Class.DataModel`](DataModel.md).

This function returns all instances of a given class which are in the
[`Class.DataModel`](DataModel.md). Only works for [`Class.Configuration`](Configuration.md),
[`Class.CustomEvent`](CustomEvent.md), [`Class.CustomEventReceiver`](CustomEventReceiver.md), [`Class.Dialog`](Dialog.md), and
[`Class.VehicleSeat`](VehicleSeat.md).

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by a [`Class.CollectionService`](CollectionService.md) tagging
method. The equivalent function using the new method is
[`Class.CollectionService:GetTagged()`](CollectionService.md) which should be used in new work.
- **Code samples:** CollectionService-GetCollection1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `class` (`string`) — The class type to retrieve instances of.

**Returns**

- `Instances` — An array of all instances of the specified class in the [`Class.DataModel`](DataModel.md).

### CollectionService:GetCollections

Gets an array of every [`Datatype.Collection`](../datatypes/Collection.md) the given instance is
currently a member of.

This method is the [`Datatype.Collection`](../datatypes/Collection.md) equivalent of
[`Class.CollectionService.GetTags()`](CollectionService.md). It performs a reverse lookup on the
instance and returns the collections it's a member of. Collections are not
cached on [`Class.Instance`](Instance.md) like tags, so this call scans all active
collections looking for membership.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance to look up [`Datatype.Collection`](../datatypes/Collection.md) membership for.

**Returns**

- `Array` — An array of the [`Datatype.Collection`](../datatypes/Collection.md) values the instance is currently a member of. Empty if the instance matches no active query.

### CollectionService:GetInstanceAddedSignal

Returns a signal that fires when a given tag is added to an instance.

Given a tag (string), this method returns a signal which fires under two
conditions:

- The tag is assigned to an instance within the [`Class.DataModel`](DataModel.md) using
  [`Class.CollectionService:AddTag()`](CollectionService.md) or [`Class.Instance:AddTag()`](Instance.md).

- An instance with the given tag is added as a descendant of the
  [`Class.DataModel`](DataModel.md), for example by setting [`Class.Instance.Parent`](Instance.md) or
  similar.

Subsequent calls to this method with the same tag return the same signal
object. Consider also calling
[`GetTagged()`](CollectionService.md) to get a list of
instances that already have a tag (and thus won't fire the event if they
already are in the [`Class.DataModel`](DataModel.md)).

See also
[`GetInstanceRemovedSignal()`](CollectionService.md)
which returns an event that fires under similar conditions.

- **Code samples:** Deadly-Bricks-using-CollectionService
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `tag` (`string`) — The tag to watch for.

**Returns**

- `RBXScriptSignal` — An event that fires when you add the tag to an instance.

### CollectionService:GetInstanceRemovedSignal

Returns a signal that fires when a given tag is removed from an instance.

Given a tag (string), this method returns a signal which fires under two
conditions:

- The tag is removed from an instance within the [`Class.DataModel`](DataModel.md) using
  [`Class.CollectionService:RemoveTag()`](CollectionService.md) or [`Class.Instance:RemoveTag()`](Instance.md).

- An instance with the given tag is removed as a descendant of the
  [`Class.DataModel`](DataModel.md), for example by un‑setting [`Class.Instance.Parent`](Instance.md) or
  similar.

Subsequent calls to this method with the same tag return the same signal
object. The signal is useful for cleaning up resources used by instances
that once had tags, such as disconnecting connections.

See also
[`GetInstanceAddedSignal()`](CollectionService.md)
which returns an event that fires under similar conditions.

- **Code samples:** Deadly-Bricks-using-CollectionService
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `tag` (`string`) — The tag to watch for.

**Returns**

- `RBXScriptSignal` — An event that fires when you remove the tag from an instance.

### CollectionService:GetTagged

Returns an array of instances in the game with a given tag.

This method returns an array of instances with a given tag which are
descendants of the [`Class.DataModel`](DataModel.md). Removing a tag using
[`Class.CollectionService:RemoveTag()`](CollectionService.md) or [`Class.Instance:RemoveTag()`](Instance.md)
ensures this method does not return them.

If you want to detect all instances with a tag, both present **and**
future, use this method to iterate over instances while also making a
connection to a signal returned by
[`GetInstanceAddedSignal()`](CollectionService.md).

This method does not guarantee any ordering of the returned instances.
Additionally, it's possible that instances can have the given tag assigned
to them but not be a descendant of the [`Class.DataModel`](DataModel.md), for example its
parent is `nil`; this method will not return such instances.

- **Code samples:** Deadly-Bricks-using-CollectionService
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `tag` (`string`) — The tag to search for.

**Returns**

- `Instances` — An array of all instances with the tag.

### CollectionService:GetTags

Gets an array of all tags applied to a given instance.

Given an [`Class.Instance`](Instance.md), this method returns an array of strings which
are the tags applied to the instance.

This method is useful when you want to do something with multiple instance
tags at once, but it's inefficient to check for the existence of a single
tag. For this, use [`HasTag()`](CollectionService.md) to check
for a single tag.

- **Tags:** CustomLuaState
- **Code samples:** Using-Tags-and-CollectionService
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance whose tags should be returned.

**Returns**

- `Array` — An array of strings which are the tags applied to the given instance.

### CollectionService:HasTag

Check whether an instance has a given tag.

This method returns whether a given [`Class.Instance`](Instance.md) has a tag.

By extension, any tags returned by a call to
[`GetTags()`](CollectionService.md) on an instance will return
`true` when used with this method.

- **Tags:** CustomLuaState
- **Code samples:** Using-Tags-and-CollectionService
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance to check for the presence of a tag.
- `tag` (`string`) — The tag to check for.

**Returns**

- `boolean` — Whether the instance has the tag.

### CollectionService:RemoveTag

Removes a tag from an instance.

This method removes a tag from an instance. Successfully removing a tag
will fire a signal created by
[`GetInstanceRemovedSignal()`](CollectionService.md)
with the given tag.

When removing a tag, it's common that some resources are used to give the
tag its functionality, for example event connections or tables. To prevent
memory leaks, it's a good idea to clean these up (disconnect, set to
`nil`, etc.) when no longer needed for a tag.

- **Tags:** CustomLuaState
- **Code samples:** Using-Tags-and-CollectionService
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance to remove the tag from.
- `tag` (`string`) — The tag to remove from the instance.

**Returns**

- `()`

## Events

### CollectionService.ItemAdded

Fires when a [`Class.Configuration`](Configuration.md), [`Class.CustomEvent`](CustomEvent.md),
[`Class.CustomEventReceiver`](CustomEventReceiver.md), [`Class.Dialog`](Dialog.md), or [`Class.VehicleSeat`](VehicleSeat.md) is
added to the [`Class.DataModel`](DataModel.md).

This function fires when a [`Class.Configuration`](Configuration.md), [`Class.CustomEvent`](CustomEvent.md),
[`Class.CustomEventReceiver`](CustomEventReceiver.md), [`Class.Dialog`](Dialog.md), or [`Class.VehicleSeat`](VehicleSeat.md) is
added to the [`Class.DataModel`](DataModel.md).

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by a [`Class.CollectionService`](CollectionService.md) tagging
method. There is currently no means of checking when a tag is added.
- **Code samples:** CollectionService-ItemAdded1
- **security:** None
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance that was added to the [`Class.DataModel`](DataModel.md).

### CollectionService.ItemRemoved

Fires when a [`Class.Configuration`](Configuration.md), [`Class.CustomEvent`](CustomEvent.md),
[`Class.CustomEventReceiver`](CustomEventReceiver.md), [`Class.Dialog`](Dialog.md), or [`Class.VehicleSeat`](VehicleSeat.md) is
removed from the [`Class.DataModel`](DataModel.md).

This function fires when a [`Class.Configuration`](Configuration.md), [`Class.CustomEvent`](CustomEvent.md),
[`Class.CustomEventReceiver`](CustomEventReceiver.md), [`Class.Dialog`](Dialog.md), or [`Class.VehicleSeat`](VehicleSeat.md) is
removed from the [`Class.DataModel`](DataModel.md).

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by a [`Class.CollectionService`](CollectionService.md) tagging
method. There is currently no means of checking when a tag is removed.
- **Code samples:** CollectionService-ItemRemoved1
- **security:** None
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The instance that was removed from the [`Class.DataModel`](DataModel.md).

### CollectionService.TagAdded

Fires when a tag is added to an instance and the added tag is the only
occurrence of that tag in the place.

This event fires when a tag transitions from being unused to being in use
— specifically, when a tag is applied to an instance inside the
[`Class.DataModel`](DataModel.md) and no other instance in the [`Class.DataModel`](DataModel.md)
previously had that tag. The event passes the tag name as its parameter.

`TagAdded` fires once per tag lifetime, not once per instance. To detect
every individual instance that receives a particular tag, use
[`GetInstanceAddedSignal()`](CollectionService.md)
instead.

The event fires asynchronously (deferred to the next resumption point),
not synchronously inside the [`AddTag()`](CollectionService.md)
call that triggered it.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `tag` (`string`) — The name of the tag that entered use.

### CollectionService.TagRemoved

Fires when a tag is removed from an instance and the removed tag is no
longer used anywhere in the place.

This event fires when the last instance bearing a given tag leaves the
[`Class.DataModel`](DataModel.md) or has the tag removed, meaning no instance in the
[`Class.DataModel`](DataModel.md) still carries that tag. The event passes the tag name as
its parameter.

`TagRemoved` fires once per tag lifetime, not once per instance. To detect
every individual instance that loses a particular tag, use
[`GetInstanceRemovedSignal()`](CollectionService.md)
instead.

The event fires asynchronously (deferred to the next resumption point),
not synchronously inside the removal operation that triggered it.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `tag` (`string`) — The name of the tag that is no longer in use.
