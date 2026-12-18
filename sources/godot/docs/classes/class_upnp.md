---
title: "UPNP"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_upnp.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_upnp.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_upnp.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8df16a2e3a2f2f9bc8ace8dcd323e8f3ec39ba141df2a31ea8ac953e5594c9b9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UPNP

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Universal Plug and Play (UPnP) functions for network device discovery, querying and port forwarding.

## Description

This class can be used to discover compatible [UPNPDevice](class_upnpdevice.md)s on the local network and execute commands on them, like managing port mappings (for port forwarding/NAT traversal) and querying the local and remote network IP address. Note that methods on this class are synchronous and block the calling thread.

To forward a specific port (here `7777`, note both [discover()](class_upnp.md) and [add_port_mapping()](class_upnp.md) can return errors that should be checked):

```
var upnp = UPNP.new()
upnp.discover()
upnp.add_port_mapping(7777)
```

To close a specific port (e.g. after you have finished using it):

```
upnp.delete_port_mapping(port)
```

**Note:** UPnP discovery blocks the current thread. To perform discovery without blocking the main thread, use [Thread](class_thread.md)s like this:

```
# Emitted when UPnP port mapping setup is completed (regardless of success or failure).
signal upnp_completed(error)

# Replace this with your own server port number between 1024 and 65535.
const SERVER_PORT = 3928
var thread = null

func _upnp_setup(server_port):
    # UPNP queries take some time.
    var upnp = UPNP.new()
    var err = upnp.discover()

    if err != UPNP.UPNP_RESULT_SUCCESS:
        push_error(str(err))
        upnp_completed.emit(err)
        return

    if upnp.get_gateway() and upnp.get_gateway().is_valid_gateway():
        upnp.add_port_mapping(server_port, server_port, ProjectSettings.get_setting("application/config/name"), "UDP")
        upnp.add_port_mapping(server_port, server_port, ProjectSettings.get_setting("application/config/name"), "TCP")
        upnp_completed.emit(UPNP.UPNP_RESULT_SUCCESS)

func _ready():
    thread = Thread.new()
    thread.start(_upnp_setup.bind(SERVER_PORT))

func _exit_tree():
    # Wait for thread finish here to handle game exit while the thread is running.
    thread.wait_to_finish()
```

**Terminology:** In the context of UPnP networking, "gateway" (or "internet gateway device", short IGD) refers to network devices that allow computers in the local network to access the internet ("wide area network", WAN). These gateways are often also called "routers".

**Pitfalls:**

- As explained above, these calls are blocking and shouldn't be run on the main thread, especially as they can block for multiple seconds at a time. Use threading!

- Networking is physical and messy. Packets get lost in transit or get filtered, addresses, free ports and assigned mappings change, and devices may leave or join the network at any time. Be mindful of this, be diligent when checking and handling errors, and handle these gracefully if you can: add clear error UI, timeouts and re-try handling.

- Port mappings may change (and be removed) at any time, and the remote/external IP address of the gateway can change likewise. You should consider re-querying the external IP and try to update/refresh the port mapping periodically (for example, every 5 minutes and on networking failures).

- Not all devices support UPnP, and some users disable UPnP support. You need to handle this (e.g. documenting and requiring the user to manually forward ports, or adding alternative methods of NAT traversal, like a relay/mirror server, or NAT hole punching, STUN/TURN, etc.).

- Consider what happens on mapping conflicts. Maybe multiple users on the same network would like to play your game at the same time, or maybe another application uses the same port. Make the port configurable, and optimally choose a port automatically (re-trying with a different port on failure).

**Further reading:** If you want to know more about UPnP (and the Internet Gateway Device (IGD) and Port Control Protocol (PCP) specifically), [Wikipedia](https://en.wikipedia.org/wiki/Universal_Plug_and_Play) is a good first stop, the specification can be found at the [Open Connectivity Foundation](https://openconnectivity.org/developer/specifications/upnp-resources/upnp/) and Godot's implementation is based on the [MiniUPnP client](https://github.com/miniupnp/miniupnp).

## Properties

| [bool](class_bool.md) | [discover_ipv6](class_upnp.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [discover_local_port](class_upnp.md) | `0` |
| [String](class_string.md) | [discover_multicast_if](class_upnp.md) | `""` |

## Methods

| \|void\| | [add_device](class_upnp.md)(device\: [UPNPDevice](class_upnpdevice.md)) |
| --- | --- |
| [int](class_int.md) | [add_port_mapping](class_upnp.md)(port\: [int](class_int.md), port_internal\: [int](class_int.md) = 0, desc\: [String](class_string.md) = "", proto\: [String](class_string.md) = "UDP", duration\: [int](class_int.md) = 0) \|const\| |
| \|void\| | [clear_devices](class_upnp.md)() |
| [int](class_int.md) | [delete_port_mapping](class_upnp.md)(port\: [int](class_int.md), proto\: [String](class_string.md) = "UDP") \|const\| |
| [int](class_int.md) | [discover](class_upnp.md)(timeout\: [int](class_int.md) = 2000, ttl\: [int](class_int.md) = 2, device_filter\: [String](class_string.md) = "InternetGatewayDevice") |
| [UPNPDevice](class_upnpdevice.md) | [get_device](class_upnp.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_device_count](class_upnp.md)() \|const\| |
| [UPNPDevice](class_upnpdevice.md) | [get_gateway](class_upnp.md)() \|const\| |
| [String](class_string.md) | [query_external_address](class_upnp.md)() \|const\| |
| \|void\| | [remove_device](class_upnp.md)(index\: [int](class_int.md)) |
| \|void\| | [set_device](class_upnp.md)(index\: [int](class_int.md), device\: [UPNPDevice](class_upnpdevice.md)) |

----

## Enumerations

enum **UPNPResult**: [🔗](class_upnp.md)

[UPNPResult](class_upnp.md) **UPNP_RESULT_SUCCESS** = `0`

UPNP command or discovery was successful.

[UPNPResult](class_upnp.md) **UPNP_RESULT_NOT_AUTHORIZED** = `1`

Not authorized to use the command on the [UPNPDevice](class_upnpdevice.md). May be returned when the user disabled UPNP on their router.

[UPNPResult](class_upnp.md) **UPNP_RESULT_PORT_MAPPING_NOT_FOUND** = `2`

No port mapping was found for the given port, protocol combination on the given [UPNPDevice](class_upnpdevice.md).

[UPNPResult](class_upnp.md) **UPNP_RESULT_INCONSISTENT_PARAMETERS** = `3`

Inconsistent parameters.

[UPNPResult](class_upnp.md) **UPNP_RESULT_NO_SUCH_ENTRY_IN_ARRAY** = `4`

No such entry in array. May be returned if a given port, protocol combination is not found on a [UPNPDevice](class_upnpdevice.md).

[UPNPResult](class_upnp.md) **UPNP_RESULT_ACTION_FAILED** = `5`

The action failed.

[UPNPResult](class_upnp.md) **UPNP_RESULT_SRC_IP_WILDCARD_NOT_PERMITTED** = `6`

The [UPNPDevice](class_upnpdevice.md) does not allow wildcard values for the source IP address.

[UPNPResult](class_upnp.md) **UPNP_RESULT_EXT_PORT_WILDCARD_NOT_PERMITTED** = `7`

The [UPNPDevice](class_upnpdevice.md) does not allow wildcard values for the external port.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INT_PORT_WILDCARD_NOT_PERMITTED** = `8`

The [UPNPDevice](class_upnpdevice.md) does not allow wildcard values for the internal port.

[UPNPResult](class_upnp.md) **UPNP_RESULT_REMOTE_HOST_MUST_BE_WILDCARD** = `9`

The remote host value must be a wildcard.

[UPNPResult](class_upnp.md) **UPNP_RESULT_EXT_PORT_MUST_BE_WILDCARD** = `10`

The external port value must be a wildcard.

[UPNPResult](class_upnp.md) **UPNP_RESULT_NO_PORT_MAPS_AVAILABLE** = `11`

No port maps are available. May also be returned if port mapping functionality is not available.

[UPNPResult](class_upnp.md) **UPNP_RESULT_CONFLICT_WITH_OTHER_MECHANISM** = `12`

Conflict with other mechanism. May be returned instead of [UPNP_RESULT_CONFLICT_WITH_OTHER_MAPPING](class_upnp.md) if a port mapping conflicts with an existing one.

[UPNPResult](class_upnp.md) **UPNP_RESULT_CONFLICT_WITH_OTHER_MAPPING** = `13`

Conflict with an existing port mapping.

[UPNPResult](class_upnp.md) **UPNP_RESULT_SAME_PORT_VALUES_REQUIRED** = `14`

External and internal port values must be the same.

[UPNPResult](class_upnp.md) **UPNP_RESULT_ONLY_PERMANENT_LEASE_SUPPORTED** = `15`

Only permanent leases are supported. Do not use the `duration` parameter when adding port mappings.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_GATEWAY** = `16`

Invalid gateway.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_PORT** = `17`

Invalid port.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_PROTOCOL** = `18`

Invalid protocol.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_DURATION** = `19`

Invalid duration.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_ARGS** = `20`

Invalid arguments.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_RESPONSE** = `21`

Invalid response.

[UPNPResult](class_upnp.md) **UPNP_RESULT_INVALID_PARAM** = `22`

Invalid parameter.

[UPNPResult](class_upnp.md) **UPNP_RESULT_HTTP_ERROR** = `23`

HTTP error.

[UPNPResult](class_upnp.md) **UPNP_RESULT_SOCKET_ERROR** = `24`

Socket error.

[UPNPResult](class_upnp.md) **UPNP_RESULT_MEM_ALLOC_ERROR** = `25`

Error allocating memory.

[UPNPResult](class_upnp.md) **UPNP_RESULT_NO_GATEWAY** = `26`

No gateway available. You may need to call [discover()](class_upnp.md) first, or discovery didn't detect any valid IGDs (InternetGatewayDevices).

[UPNPResult](class_upnp.md) **UPNP_RESULT_NO_DEVICES** = `27`

No devices available. You may need to call [discover()](class_upnp.md) first, or discovery didn't detect any valid [UPNPDevice](class_upnpdevice.md)s.

[UPNPResult](class_upnp.md) **UPNP_RESULT_UNKNOWN_ERROR** = `28`

Unknown error.

----

## Property Descriptions

[bool](class_bool.md) **discover_ipv6** = `false` [🔗](class_upnp.md)

- |void| **set_discover_ipv6**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_discover_ipv6**()

If `true`, IPv6 is used for [UPNPDevice](class_upnpdevice.md) discovery.

----

[int](class_int.md) **discover_local_port** = `0` [🔗](class_upnp.md)

- |void| **set_discover_local_port**(value\: [int](class_int.md))
- [int](class_int.md) **get_discover_local_port**()

If `0`, the local port to use for discovery is chosen automatically by the system. If `1`, discovery will be done from the source port 1900 (same as destination port). Otherwise, the value will be used as the port.

----

[String](class_string.md) **discover_multicast_if** = `""` [🔗](class_upnp.md)

- |void| **set_discover_multicast_if**(value\: [String](class_string.md))
- [String](class_string.md) **get_discover_multicast_if**()

Multicast interface to use for discovery. Uses the default multicast interface if empty.

----

## Method Descriptions

|void| **add_device**(device\: [UPNPDevice](class_upnpdevice.md)) [🔗](class_upnp.md)

Adds the given [UPNPDevice](class_upnpdevice.md) to the list of discovered devices.

----

[int](class_int.md) **add_port_mapping**(port\: [int](class_int.md), port_internal\: [int](class_int.md) = 0, desc\: [String](class_string.md) = "", proto\: [String](class_string.md) = "UDP", duration\: [int](class_int.md) = 0) |const| [🔗](class_upnp.md)

Adds a mapping to forward the external `port` (between 1 and 65535, although recommended to use port 1024 or above) on the default gateway (see [get_gateway()](class_upnp.md)) to the `port_internal` on the local machine for the given protocol `proto` (either `"TCP"` or `"UDP"`, with UDP being the default). If a port mapping for the given port and protocol combination already exists on that gateway device, this method tries to overwrite it. If that is not desired, you can retrieve the gateway manually with [get_gateway()](class_upnp.md) and call [add_port_mapping()](class_upnp.md) on it, if any. Note that forwarding a well-known port (below 1024) with UPnP may fail depending on the device.

Depending on the gateway device, if a mapping for that port already exists, it will either be updated or it will refuse this command due to that conflict, especially if the existing mapping for that port wasn't created via UPnP or points to a different network address (or device) than this one.

If `port_internal` is `0` (the default), the same port number is used for both the external and the internal port (the `port` value).

The description (`desc`) is shown in some routers management UIs and can be used to point out which application added the mapping.

The mapping's lease `duration` can be limited by specifying a duration in seconds. The default of `0` means no duration, i.e. a permanent lease and notably some devices only support these permanent leases. Note that whether permanent or not, this is only a request and the gateway may still decide at any point to remove the mapping (which usually happens on a reboot of the gateway, when its external IP address changes, or on some models when it detects a port mapping has become inactive, i.e. had no traffic for multiple minutes). If not `0` (permanent), the allowed range according to spec is between `120` (2 minutes) and `86400` seconds (24 hours).

See [UPNPResult](class_upnp.md) for possible return values.

----

|void| **clear_devices**() [🔗](class_upnp.md)

Clears the list of discovered devices.

----

[int](class_int.md) **delete_port_mapping**(port\: [int](class_int.md), proto\: [String](class_string.md) = "UDP") |const| [🔗](class_upnp.md)

Deletes the port mapping for the given port and protocol combination on the default gateway (see [get_gateway()](class_upnp.md)) if one exists. `port` must be a valid port between 1 and 65535, `proto` can be either `"TCP"` or `"UDP"`. May be refused for mappings pointing to addresses other than this one, for well-known ports (below 1024), or for mappings not added via UPnP. See [UPNPResult](class_upnp.md) for possible return values.

----

[int](class_int.md) **discover**(timeout\: [int](class_int.md) = 2000, ttl\: [int](class_int.md) = 2, device_filter\: [String](class_string.md) = "InternetGatewayDevice") [🔗](class_upnp.md)

Discovers local [UPNPDevice](class_upnpdevice.md)s. Clears the list of previously discovered devices.

Filters for IGD (InternetGatewayDevice) type devices by default, as those manage port forwarding. `timeout` is the time to wait for responses in milliseconds. `ttl` is the time-to-live; only touch this if you know what you're doing.

See [UPNPResult](class_upnp.md) for possible return values.

----

[UPNPDevice](class_upnpdevice.md) **get_device**(index\: [int](class_int.md)) |const| [🔗](class_upnp.md)

Returns the [UPNPDevice](class_upnpdevice.md) at the given `index`.

----

[int](class_int.md) **get_device_count**() |const| [🔗](class_upnp.md)

Returns the number of discovered [UPNPDevice](class_upnpdevice.md)s.

----

[UPNPDevice](class_upnpdevice.md) **get_gateway**() |const| [🔗](class_upnp.md)

Returns the default gateway. That is the first discovered [UPNPDevice](class_upnpdevice.md) that is also a valid IGD (InternetGatewayDevice).

----

[String](class_string.md) **query_external_address**() |const| [🔗](class_upnp.md)

Returns the external [IP](class_ip.md) address of the default gateway (see [get_gateway()](class_upnp.md)) as string. Returns an empty string on error.

----

|void| **remove_device**(index\: [int](class_int.md)) [🔗](class_upnp.md)

Removes the device at `index` from the list of discovered devices.

----

|void| **set_device**(index\: [int](class_int.md), device\: [UPNPDevice](class_upnpdevice.md)) [🔗](class_upnp.md)

Sets the device at `index` from the list of discovered devices to `device`.
