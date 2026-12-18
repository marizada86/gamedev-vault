---
title: "UPNPDevice"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_upnpdevice.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_upnpdevice.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_upnpdevice.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f9afd805c604255ef81d4dc5773188dcddd65c66751aa0ea623730fa34a86f98
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UPNPDevice

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Universal Plug and Play (UPnP) device.

## Description

Universal Plug and Play (UPnP) device. See [UPNP](class_upnp.md) for UPnP discovery and utility functions. Provides low-level access to UPNP control commands. Allows to manage port mappings (port forwarding) and to query network information of the device (like local and external IP address and status). Note that methods on this class are synchronous and block the calling thread.

## Properties

| [String](class_string.md) | [description_url](class_upnpdevice.md) | `""` |
| --- | --- | --- |
| [String](class_string.md) | [igd_control_url](class_upnpdevice.md) | `""` |
| [String](class_string.md) | [igd_our_addr](class_upnpdevice.md) | `""` |
| [String](class_string.md) | [igd_service_type](class_upnpdevice.md) | `""` |
| [IGDStatus](class_upnpdevice.md) | [igd_status](class_upnpdevice.md) | `9` |
| [String](class_string.md) | [service_type](class_upnpdevice.md) | `""` |

## Methods

| [int](class_int.md) | [add_port_mapping](class_upnpdevice.md)(port\: [int](class_int.md), port_internal\: [int](class_int.md) = 0, desc\: [String](class_string.md) = "", proto\: [String](class_string.md) = "UDP", duration\: [int](class_int.md) = 0) \|const\| |
| --- | --- |
| [int](class_int.md) | [delete_port_mapping](class_upnpdevice.md)(port\: [int](class_int.md), proto\: [String](class_string.md) = "UDP") \|const\| |
| [bool](class_bool.md) | [is_valid_gateway](class_upnpdevice.md)() \|const\| |
| [String](class_string.md) | [query_external_address](class_upnpdevice.md)() \|const\| |

----

## Enumerations

enum **IGDStatus**: [🔗](class_upnpdevice.md)

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_OK** = `0`

OK.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_HTTP_ERROR** = `1`

HTTP error.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_HTTP_EMPTY** = `2`

Empty HTTP response.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_NO_URLS** = `3`

**Deprecated:** This value is no longer used.

Returned response contained no URLs.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_NO_IGD** = `4`

Not a valid IGD.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_DISCONNECTED** = `5`

Disconnected.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_UNKNOWN_DEVICE** = `6`

Unknown device.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_INVALID_CONTROL** = `7`

Invalid control.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_MALLOC_ERROR** = `8`

**Deprecated:** This value is no longer used.

Memory allocation error.

[IGDStatus](class_upnpdevice.md) **IGD_STATUS_UNKNOWN_ERROR** = `9`

Unknown error.

----

## Property Descriptions

[String](class_string.md) **description_url** = `""` [🔗](class_upnpdevice.md)

- |void| **set_description_url**(value\: [String](class_string.md))
- [String](class_string.md) **get_description_url**()

URL to the device description.

----

[String](class_string.md) **igd_control_url** = `""` [🔗](class_upnpdevice.md)

- |void| **set_igd_control_url**(value\: [String](class_string.md))
- [String](class_string.md) **get_igd_control_url**()

IDG control URL.

----

[String](class_string.md) **igd_our_addr** = `""` [🔗](class_upnpdevice.md)

- |void| **set_igd_our_addr**(value\: [String](class_string.md))
- [String](class_string.md) **get_igd_our_addr**()

Address of the local machine in the network connecting it to this **UPNPDevice**.

----

[String](class_string.md) **igd_service_type** = `""` [🔗](class_upnpdevice.md)

- |void| **set_igd_service_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_igd_service_type**()

IGD service type.

----

[IGDStatus](class_upnpdevice.md) **igd_status** = `9` [🔗](class_upnpdevice.md)

- |void| **set_igd_status**(value\: [IGDStatus](class_upnpdevice.md))
- [IGDStatus](class_upnpdevice.md) **get_igd_status**()

IGD status.

----

[String](class_string.md) **service_type** = `""` [🔗](class_upnpdevice.md)

- |void| **set_service_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_service_type**()

Service type.

----

## Method Descriptions

[int](class_int.md) **add_port_mapping**(port\: [int](class_int.md), port_internal\: [int](class_int.md) = 0, desc\: [String](class_string.md) = "", proto\: [String](class_string.md) = "UDP", duration\: [int](class_int.md) = 0) |const| [🔗](class_upnpdevice.md)

Adds a port mapping to forward the given external port on this **UPNPDevice** for the given protocol to the local machine. See [UPNP.add_port_mapping()](class_upnp.md).

----

[int](class_int.md) **delete_port_mapping**(port\: [int](class_int.md), proto\: [String](class_string.md) = "UDP") |const| [🔗](class_upnpdevice.md)

Deletes the port mapping identified by the given port and protocol combination on this device. See [UPNP.delete_port_mapping()](class_upnp.md).

----

[bool](class_bool.md) **is_valid_gateway**() |const| [🔗](class_upnpdevice.md)

Returns `true` if this is a valid IGD (InternetGatewayDevice) which potentially supports port forwarding.

----

[String](class_string.md) **query_external_address**() |const| [🔗](class_upnpdevice.md)

Returns the external IP address of this **UPNPDevice** or an empty string.
