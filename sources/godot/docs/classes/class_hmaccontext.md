---
title: "HMACContext"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_hmaccontext.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_hmaccontext.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_hmaccontext.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 58a49450ff0cfeba1e527436537752a6cb29fd66c519bb37e18aea46411a4dd8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HMACContext

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Used to create an HMAC for a message using a key.

## Description

The HMACContext class is useful for advanced HMAC use cases, such as streaming the message as it supports creating the message over time rather than providing it all at once.

```gdscript
extends Node
var ctx = HMACContext.new()

func _ready():
    var key = "supersecret".to_utf8_buffer()
    var err = ctx.start(HashingContext.HASH_SHA256, key)
    assert(err == OK)
    var msg1 = "this is ".to_utf8_buffer()
    var msg2 = "super duper secret".to_utf8_buffer()
    err = ctx.update(msg1)
    assert(err == OK)
    err = ctx.update(msg2)
    assert(err == OK)
    var hmac = ctx.finish()
    print(hmac.hex_encode())
```

```csharp
using Godot;
using System.Diagnostics;

public partial class MyNode : Node
{
    private HmacContext _ctx = new HmacContext();

    public override void _Ready()
    {
        byte[] key = "supersecret".ToUtf8Buffer();
        Error err = _ctx.Start(HashingContext.HashType.Sha256, key);
        Debug.Assert(err == Error.Ok);
        byte[] msg1 = "this is ".ToUtf8Buffer();
        byte[] msg2 = "super duper secret".ToUtf8Buffer();
        err = _ctx.Update(msg1);
        Debug.Assert(err == Error.Ok);
        err = _ctx.Update(msg2);
        Debug.Assert(err == Error.Ok);
        byte[] hmac = _ctx.Finish();
        GD.Print(hmac.HexEncode());
    }
}
```

## Methods

| [PackedByteArray](class_packedbytearray.md) | [finish](class_hmaccontext.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [start](class_hmaccontext.md)(hash_type\: [HashType](class_hashingcontext.md), key\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [update](class_hmaccontext.md)(data\: [PackedByteArray](class_packedbytearray.md)) |

----

## Method Descriptions

[PackedByteArray](class_packedbytearray.md) **finish**() [🔗](class_hmaccontext.md)

Returns the resulting HMAC. If the HMAC failed, an empty [PackedByteArray](class_packedbytearray.md) is returned.

----

[Error](class_@globalscope.md) **start**(hash_type\: [HashType](class_hashingcontext.md), key\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_hmaccontext.md)

Initializes the HMACContext. This method cannot be called again on the same HMACContext until [finish()](class_hmaccontext.md) has been called.

----

[Error](class_@globalscope.md) **update**(data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_hmaccontext.md)

Updates the message to be HMACed. This can be called multiple times before [finish()](class_hmaccontext.md) is called to append `data` to the message, but cannot be called until [start()](class_hmaccontext.md) has been called.
