---
title: "Description"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ip.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ip.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ip.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4c2af2fae38605beaff950537427d5d9b75cc43726ac24f40c2e259e75b1e799
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
IP
==

**Inherits:** [Object](class_object.md)

Internet protocol (IP) support functions such as DNS resolution.

# Description

IP contains support functions for the Internet Protocol (IP). TCP/IP support is in different classes (see [StreamPeerTCP](class_streampeertcp.md) and [TCPServer](class_tcpserver.md)). IP provides DNS hostname resolution support, both blocking and threaded.

# Methods

| \|void\| | [clear_cache](class_ip.md)(hostname\: [String](class_string.md) = "") |
| --- | --- |
| \|void\| | [erase_resolve_item](class_ip.md)(id\: [int](class_int.md)) |
| [PackedStringArray](class_packedstringarray.md) | [get_local_addresses](class_ip.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_local_interfaces](class_ip.md)() \|const\| |
| [String](class_string.md) | [get_resolve_item_address](class_ip.md)(id\: [int](class_int.md)) \|const\| |
| [Array](class_array.md) | [get_resolve_item_addresses](class_ip.md)(id\: [int](class_int.md)) \|const\| |
| [ResolverStatus](class_ip.md) | [get_resolve_item_status](class_ip.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [resolve_hostname](class_ip.md)(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) |
| [PackedStringArray](class_packedstringarray.md) | [resolve_hostname_addresses](class_ip.md)(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) |
| [int](class_int.md) | [resolve_hostname_queue_item](class_ip.md)(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) |

----

# Enumerations

enum **ResolverStatus**: [🔗](class_ip.md)

[ResolverStatus](class_ip.md) **RESOLVER_STATUS_NONE** = `0`

DNS hostname resolver status: No status.

[ResolverStatus](class_ip.md) **RESOLVER_STATUS_WAITING** = `1`

DNS hostname resolver status: Waiting.

[ResolverStatus](class_ip.md) **RESOLVER_STATUS_DONE** = `2`

DNS hostname resolver status: Done.

[ResolverStatus](class_ip.md) **RESOLVER_STATUS_ERROR** = `3`

DNS hostname resolver status: Error.

----

enum **Type**: [🔗](class_ip.md)

[Type](class_ip.md) **TYPE_NONE** = `0`

Address type: None.

[Type](class_ip.md) **TYPE_IPV4** = `1`

Address type: Internet protocol version 4 (IPv4).

[Type](class_ip.md) **TYPE_IPV6** = `2`

Address type: Internet protocol version 6 (IPv6).

[Type](class_ip.md) **TYPE_ANY** = `3`

Address type: Any.

----

# Constants

**RESOLVER_MAX_QUERIES** = `256` [🔗](class_ip.md)

Maximum number of concurrent DNS resolver queries allowed, [RESOLVER_INVALID_ID](class_ip.md) is returned if exceeded.

**RESOLVER_INVALID_ID** = `-1` [🔗](class_ip.md)

Invalid ID constant. Returned if [RESOLVER_MAX_QUERIES](class_ip.md) is exceeded.

----

# Method Descriptions

|void| **clear_cache**(hostname\: [String](class_string.md) = "") [🔗](class_ip.md)

Removes all of a `hostname`'s cached references. If no `hostname` is given, all cached IP addresses are removed.

----

|void| **erase_resolve_item**(id\: [int](class_int.md)) [🔗](class_ip.md)

Removes a given item `id` from the queue. This should be used to free a queue after it has completed to enable more queries to happen.

----

[PackedStringArray](class_packedstringarray.md) **get_local_addresses**() |const| [🔗](class_ip.md)

Returns all the user's current IPv4 and IPv6 addresses as an array.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_local_interfaces**() |const| [🔗](class_ip.md)

Returns all network adapters as an array.

Each adapter is a dictionary of the form:

```
{
    "index": "1", # Interface index.
    "name": "eth0", # Interface name.
    "friendly": "Ethernet One", # A friendly name (might be empty).
    "addresses": ["192.168.1.101"], # An array of IP addresses associated to this interface.
}
```

----

[String](class_string.md) **get_resolve_item_address**(id\: [int](class_int.md)) |const| [🔗](class_ip.md)

Returns a queued hostname's IP address, given its queue `id`. Returns an empty string on error or if resolution hasn't happened yet (see [get_resolve_item_status()](class_ip.md)).

----

[Array](class_array.md) **get_resolve_item_addresses**(id\: [int](class_int.md)) |const| [🔗](class_ip.md)

Returns resolved addresses, or an empty array if an error happened or resolution didn't happen yet (see [get_resolve_item_status()](class_ip.md)).

----

[ResolverStatus](class_ip.md) **get_resolve_item_status**(id\: [int](class_int.md)) |const| [🔗](class_ip.md)

Returns a queued hostname's status as a [ResolverStatus](class_ip.md) constant, given its queue `id`.

----

[String](class_string.md) **resolve_hostname**(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) [🔗](class_ip.md)

Returns a given hostname's IPv4 or IPv6 address when resolved (blocking-type method). The address type returned depends on the [Type](class_ip.md) constant given as `ip_type`.

----

[PackedStringArray](class_packedstringarray.md) **resolve_hostname_addresses**(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) [🔗](class_ip.md)

Resolves a given hostname in a blocking way. Addresses are returned as an [Array](class_array.md) of IPv4 or IPv6 addresses depending on `ip_type`.

----

[int](class_int.md) **resolve_hostname_queue_item**(host\: [String](class_string.md), ip_type\: [Type](class_ip.md) = 3) [🔗](class_ip.md)

Creates a queue item to resolve a hostname to an IPv4 or IPv6 address depending on the [Type](class_ip.md) constant given as `ip_type`. Returns the queue ID if successful, or [RESOLVER_INVALID_ID](class_ip.md) on error.
