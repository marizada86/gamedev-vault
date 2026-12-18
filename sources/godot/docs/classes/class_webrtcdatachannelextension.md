---
title: "WebRTCDataChannelExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_webrtcdatachannelextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_webrtcdatachannelextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_webrtcdatachannelextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f0eba382afcebc8055ffa8455e56b069ba3465bc1edd431e088bd6908b5d886
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebRTCDataChannelExtension

**Inherits:** [WebRTCDataChannel](class_webrtcdatachannel.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Methods

| \|void\| | [_close](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| |
| --- | --- |
| [int](class_int.md) | [_get_available_packet_count](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_buffered_amount](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_id](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_label](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_max_packet_life_time](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_max_packet_size](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_max_retransmits](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_get_packet](class_webrtcdatachannelextension.md)(r_buffer\: `const uint8_t **`, r_buffer_size\: `int32_t*`) \|virtual\| |
| [String](class_string.md) | [_get_protocol](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [ChannelState](class_webrtcdatachannel.md) | [_get_ready_state](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [WriteMode](class_webrtcdatachannel.md) | [_get_write_mode](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_negotiated](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_ordered](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_poll](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| |
| [Error](class_@globalscope.md) | [_put_packet](class_webrtcdatachannelextension.md)(buffer\: `const uint8_t*`, buffer_size\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_set_write_mode](class_webrtcdatachannelextension.md)(write_mode\: [WriteMode](class_webrtcdatachannel.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_was_string_packet](class_webrtcdatachannelextension.md)() \|virtual\| \|required\| \|const\| |

----

## Method Descriptions

|void| **_close**() |virtual| |required| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_available_packet_count**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_buffered_amount**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_id**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_label**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_max_packet_life_time**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_max_packet_size**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_max_retransmits**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Error](class_@globalscope.md) **_get_packet**(r_buffer\: `const uint8_t **`, r_buffer_size\: `int32_t*`) |virtual| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_protocol**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[ChannelState](class_webrtcdatachannel.md) **_get_ready_state**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[WriteMode](class_webrtcdatachannel.md) **_get_write_mode**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_negotiated**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_ordered**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Error](class_@globalscope.md) **_poll**() |virtual| |required| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Error](class_@globalscope.md) **_put_packet**(buffer\: `const uint8_t*`, buffer_size\: [int](class_int.md)) |virtual| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_write_mode**(write_mode\: [WriteMode](class_webrtcdatachannel.md)) |virtual| |required| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_was_string_packet**() |virtual| |required| |const| [🔗](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
