---
title: "SharedTable"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/SharedTable.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/SharedTable.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/SharedTable
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6de6e4f90042d635f1a180f1560ccb7193c41cdde06cdde3aedc27516ef1c433
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SharedTable

Provides sharable, table-like storage for key/value pairs.

- **Kind:** datatype
- **Code samples:** SharedTable-ElementAccess, SharedTable-ElementIteration

## Description

Represents a table-like data structure that can be shared across execution
contexts. While it can be used for various sorts of general data storage, it
is designed especially for use with
[Parallel Luau](../../../scripting/multithreading.md), where it can be used to
share state across scripts parented under different [`Class.Actor`](../classes/Actor.md) instances.

There are a couple idiomatic ways to communicate shared tables between
scripts. One method is to store and retrieve [`Datatype.SharedTable`](SharedTable.md) objects in
the [`Class.SharedTableRegistry`](../classes/SharedTableRegistry.md). The registry lets any script in the same data
model get or set a [`Datatype.SharedTable`](SharedTable.md) by name. Another method is to use
[`Class.Actor:SendMessage()`](../classes/Actor.md) to send a shared table to another [`Class.Actor`](../classes/Actor.md)
inside a message.

Like a Luau table, a [`Datatype.SharedTable`](SharedTable.md) object stores a set of key-value
element pairs. Unlike a Luau table, only selected types of objects may be
stored in a SharedTable, similar to other restrictions you'll find elsewhere
in the Roblox Engine.

Keys must either be (1) a string or (2) a nonnegative integer number less than
2<sup>32</sup>. Other kinds of keys are not supported.

Values must have one of the following types: Boolean, Number, Vector, String,
[`Datatype.SharedTable`](SharedTable.md), or a serializable data type. The ability to store a
[`Datatype.SharedTable`](SharedTable.md) as a value in another [`Datatype.SharedTable`](SharedTable.md) permits
the construction of nested and recursive data structures.

[`Datatype.SharedTable`](SharedTable.md) objects are distinct and different
[`Datatype.SharedTable`](SharedTable.md) objects never compare equal, even if they have contents
that would compare equal.

Like a Luau table, a [`Datatype.SharedTable`](SharedTable.md) object may be frozen, in which
case it is read-only. An attempt to modify a frozen [`Datatype.SharedTable`](SharedTable.md)
will raise an error. A frozen [`Datatype.SharedTable`](SharedTable.md) can be created by first
creating a (non-frozen, modifiable) [`Datatype.SharedTable`](SharedTable.md) with the desired
contents, and then calling [`Datatype.SharedTable.cloneAndFreeze()`](SharedTable.md) to create a
frozen clone of it.

## Constructors

### SharedTable.new

Returns a new, empty [`Datatype.SharedTable`](SharedTable.md).

Returns a new, empty [`Datatype.SharedTable`](SharedTable.md).

```lua
local st = SharedTable.new()
```

### SharedTable.new

Returns a new [`Datatype.SharedTable`](SharedTable.md) containing elements equivalent to
those in the provided Luau table.

Returns a new [`Datatype.SharedTable`](SharedTable.md) containing elements equivalent to
those in the provided Luau table.

If the provided Luau table contains any keys or values that cannot be
stored in a [`Datatype.SharedTable`](SharedTable.md), construction of the
[`Datatype.SharedTable`](SharedTable.md) fails. See the summary at the top of this page for
a list of types of objects that can be stored in a [`Datatype.SharedTable`](SharedTable.md).
If the Luau table contains any table as a value, that table is converted
into a new [`Datatype.SharedTable`](SharedTable.md).

```lua
local t = {}
t.x = 1
t.y = 2
t.z = {"a", "b", "c"}

local st = SharedTable.new(t)
assert(st.x == 1)
assert(st.y == 2)
assert(st.z[1] == "a")
assert(st.z[2] == "b")
assert(st.z[3] == "c")
```

Note that in some cases it may be desirable to store a
[`Datatype.SharedTable`](SharedTable.md) in the [`Class.SharedTableRegistry`](../classes/SharedTableRegistry.md). The
`Class.ShareTableRegistry:GetSharedTable()` method provides a convenient
way to accomplish this.

**Parameters**

- `t` (`table`) — The Luau table whose elements are to be stored in the new [`Datatype.SharedTable`](SharedTable.md).

## Functions

### SharedTable.clear

Removes all of the elements from the [`Datatype.SharedTable`](SharedTable.md).

Atomically removes all of the elements from a [`Datatype.SharedTable`](SharedTable.md).

If the [`Datatype.SharedTable`](SharedTable.md) is frozen, the operation fails and an error
will be raised.

```lua
local st = SharedTable.new({"a", "b", "c"})
assert(SharedTable.size(st) == 3)

SharedTable.clear(st)
assert(SharedTable.size(st) == 0)
```

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) to clear.

**Returns**

- `()`

### SharedTable.clone

Creates and returns a clone of the provided [`Datatype.SharedTable`](SharedTable.md).

Creates a clone of a [`Datatype.SharedTable`](SharedTable.md) and returns the clone.

If the optional `deep` argument is not present, or if it is present and
its value is `false`, then a shallow clone is created. A shallow clone
copies only the top-level [`Datatype.SharedTable`](SharedTable.md) object. If any value in
the [`Datatype.SharedTable`](SharedTable.md) itself is a [`Datatype.SharedTable`](SharedTable.md), then both
the original [`Datatype.SharedTable`](SharedTable.md) and the clone [`Datatype.SharedTable`](SharedTable.md)
will refer to the same [`Datatype.SharedTable`](SharedTable.md).

The shallow clone operation is atomic, so the clone [`Datatype.SharedTable`](SharedTable.md)
will contain a consistent snapshot of the state in the original
[`Datatype.SharedTable`](SharedTable.md), even if it is being modified concurrently from
other scripts.

If the optional `deep` argument is present and its value is `true`, then a
deep clone is created. A deep clone recursively copies a structure of
[`Datatype.SharedTable`](SharedTable.md) objects, such that there is no state shared between
the original [`Datatype.SharedTable`](SharedTable.md) and the clone.

The clone of each [`Datatype.SharedTable`](SharedTable.md) within the graph of
[`Datatype.SharedTable`](SharedTable.md) objects is atomic, but the deep clone as a whole is
not atomic. Thus, the clone of each [`Datatype.SharedTable`](SharedTable.md) within the
graph will contain a consistent snapshot of the state of the original
[`Datatype.SharedTable`](SharedTable.md) object from which it was cloned, but the states of
different [`Datatype.SharedTable`](SharedTable.md) objects may be inconsistent if the graph
is being modified concurrently from other scripts.

The [`Datatype.SharedTable`](SharedTable.md) object(s) being cloned may be frozen
(read-only) or not. Regardless, the newly created clones are _not_ frozen
(and are thus modifiable). To create frozen clones, use the
[`Datatype.SharedTable.cloneAndFreeze`](SharedTable.md) function.

To illustrate the difference between a shallow clone and a deep clone,
consider the following samples. This first sample creates a shallow clone
and the second creates a deep clone.

- **Code samples:** SharedTable-ShallowClone, SharedTable-DeepClone

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) object to clone.
- `deep` (`boolean?`, default `false`) — Whether to create a deep clone (`true`) or a shallow clone (`false`).

**Returns**

- `SharedTable`

### SharedTable.cloneAndFreeze

Creates and returns a frozen (read-only) clone of the provided
[`Datatype.SharedTable`](SharedTable.md).

Creates a frozen (read-only) clone of a [`Datatype.SharedTable`](SharedTable.md) and returns
the clone. The behavior of this function is the same as the behavior of
clone, except that the clone is frozen.

If a deep clone is requested, then all of the cloned
[`Datatype.SharedTable`](SharedTable.md) objects are frozen.

**Parameters**

- `st` (`SharedTable`) — The SharedTable object to clone.
- `deep` (`boolean?`, default `false`) — Whether to create a deep clone (`true`) or a shallow clone (`false`).

**Returns**

- `SharedTable`

### SharedTable.increment

Adds `delta` to the value with the provided key and returns the original
value.

Atomically increments the value of an element. An element with the
specified key must exist in the [`Datatype.SharedTable`](SharedTable.md), and it must be of
type `number`. The specified `delta` is added to the value, and the
original value is returned.

The `SharedTable.update` function can also be used for this purpose; this
`increment` function exists for convenience and performance (in general,
`increment` is much faster than `update`, so it should be preferred where
possible). The following two function calls have the same effect:

```lua
local st = SharedTable.new()
st["x"] = 1

local oldValue = SharedTable.increment(st, "x", 1)

SharedTable.update(st, "x", function(v)
    oldValue = v
    return v + 1
end)
```

If the [`Datatype.SharedTable`](SharedTable.md) is frozen, the operation fails and an error
will be raised.

- **Code samples:** SharedTable-Increment

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) object to be updated.
- `key` (`string | number`) — The key of the element in the [`Datatype.SharedTable`](SharedTable.md) object to be updated.
- `delta` (`number`) — The value to be added to the element in the [`Datatype.SharedTable`](SharedTable.md).

**Returns**

- `number` — The original value of the element, before `delta` was added to it.

### SharedTable.isFrozen

Returns `true` if the [`Datatype.SharedTable`](SharedTable.md) is frozen (read-only).

Returns `true` if the [`Datatype.SharedTable`](SharedTable.md) is frozen (read-only).

```lua
local st1 = SharedTable.new({"a", "b", "c"})
assert(not SharedTable.isFrozen(st1))

local st2 = SharedTable.cloneAndFreeze(st1)
assert(SharedTable.isFrozen(st2))
```

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) object whose frozen state is to be queried.

**Returns**

- `boolean`

### SharedTable.size

Returns the number of elements stored in the [`Datatype.SharedTable`](SharedTable.md).

Returns the number of elements stored in the SharedTable. Note that if
other scripts are concurrently modifying the SharedTable, the returned
size may no longer be correct after it is returned, since other scripts
may have added or removed elements from the SharedTable.

```lua
local st = SharedTable.new({"a", "b", "c"})
assert(SharedTable.size(st) == 3)

st[2] = nil
assert(SharedTable.size(st) == 2)
```

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) object whose size is to be queried.

**Returns**

- `number`

### SharedTable.update

Updates the value with the provided key via the provided update function.

Atomically updates the value of an element.

When a [`Datatype.SharedTable`](SharedTable.md) is accessed concurrently from scripts
running in different execution contexts, it is possible for their accesses
to interleave unpredictably. Because of this, code like the following is
generally incorrect, because the value may have changed between the read
on the first line and the update on the second line:

```lua
local st = SharedTable.new({ x = "a" })
local oldValue = st["x"]
st["x"] = oldValue .. ",x"
print(st["x"]) --> a,x
```

The update function makes it possible to perform an atomic update to an
element. It takes a function that it will call with the current value of
the element. The function can then compute and return the new value. Note
that the function may be called multiple times if the
[`Datatype.SharedTable`](SharedTable.md) is being concurrently modified from other scripts.

If the [`Datatype.SharedTable`](SharedTable.md) is frozen, the operation fails and an error
will be raised.

- **Code samples:** SharedTable-Update

**Parameters**

- `st` (`SharedTable`) — The [`Datatype.SharedTable`](SharedTable.md) object to be updated.
- `key` (`string | number`) — The key of the element in the [`Datatype.SharedTable`](SharedTable.md) object to be updated.
- `f` (`function`) — The function that will be called to compute the new value for the element.

**Returns**

- `()`
