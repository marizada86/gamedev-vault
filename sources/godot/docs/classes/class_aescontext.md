---
title: "AESContext"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_aescontext.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_aescontext.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_aescontext.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 594e58afb6f486cb098f48af4376e1c61b527c2c30d1403ecb890922e34b2720
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AESContext

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides access to AES encryption/decryption of raw data.

## Description

This class holds the context information required for encryption and decryption operations with AES (Advanced Encryption Standard). Both AES-ECB and AES-CBC modes are supported.

```gdscript
extends Node

var aes = AESContext.new()

func _ready():
    var key = "My secret key!!!" # Key must be either 16 or 32 bytes.
    var data = "My secret text!!" # Data size must be multiple of 16 bytes, apply padding if needed.
    # Encrypt ECB
    aes.start(AESContext.MODE_ECB_ENCRYPT, key.to_utf8_buffer())
    var encrypted = aes.update(data.to_utf8_buffer())
    aes.finish()
    # Decrypt ECB
    aes.start(AESContext.MODE_ECB_DECRYPT, key.to_utf8_buffer())
    var decrypted = aes.update(encrypted)
    aes.finish()
    # Check ECB
    assert(decrypted == data.to_utf8_buffer())

    var iv = "My secret iv!!!!" # IV must be of exactly 16 bytes.
    # Encrypt CBC
    aes.start(AESContext.MODE_CBC_ENCRYPT, key.to_utf8_buffer(), iv.to_utf8_buffer())
    encrypted = aes.update(data.to_utf8_buffer())
    aes.finish()
    # Decrypt CBC
    aes.start(AESContext.MODE_CBC_DECRYPT, key.to_utf8_buffer(), iv.to_utf8_buffer())
    decrypted = aes.update(encrypted)
    aes.finish()
    # Check CBC
    assert(decrypted == data.to_utf8_buffer())
```

```csharp
using Godot;
using System.Diagnostics;

public partial class MyNode : Node
{
    private AesContext _aes = new AesContext();

    public override void _Ready()
    {
        string key = "My secret key!!!"; // Key must be either 16 or 32 bytes.
        string data = "My secret text!!"; // Data size must be multiple of 16 bytes, apply padding if needed.
        // Encrypt ECB
        _aes.Start(AesContext.Mode.EcbEncrypt, key.ToUtf8Buffer());
        byte[] encrypted = _aes.Update(data.ToUtf8Buffer());
        _aes.Finish();
        // Decrypt ECB
        _aes.Start(AesContext.Mode.EcbDecrypt, key.ToUtf8Buffer());
        byte[] decrypted = _aes.Update(encrypted);
        _aes.Finish();
        // Check ECB
        Debug.Assert(decrypted == data.ToUtf8Buffer());

        string iv = "My secret iv!!!!"; // IV must be of exactly 16 bytes.
        // Encrypt CBC
        _aes.Start(AesContext.Mode.EcbEncrypt, key.ToUtf8Buffer(), iv.ToUtf8Buffer());
        encrypted = _aes.Update(data.ToUtf8Buffer());
        _aes.Finish();
        // Decrypt CBC
        _aes.Start(AesContext.Mode.EcbDecrypt, key.ToUtf8Buffer(), iv.ToUtf8Buffer());
        decrypted = _aes.Update(encrypted);
        _aes.Finish();
        // Check CBC
        Debug.Assert(decrypted == data.ToUtf8Buffer());
    }
}
```

## Methods

| \|void\| | [finish](class_aescontext.md)() |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [get_iv_state](class_aescontext.md)() |
| [Error](class_@globalscope.md) | [start](class_aescontext.md)(mode\: [Mode](class_aescontext.md), key\: [PackedByteArray](class_packedbytearray.md), iv\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) |
| [PackedByteArray](class_packedbytearray.md) | [update](class_aescontext.md)(src\: [PackedByteArray](class_packedbytearray.md)) |

----

## Enumerations

enum **Mode**: [🔗](class_aescontext.md)

[Mode](class_aescontext.md) **MODE_ECB_ENCRYPT** = `0`

AES electronic codebook encryption mode.

[Mode](class_aescontext.md) **MODE_ECB_DECRYPT** = `1`

AES electronic codebook decryption mode.

[Mode](class_aescontext.md) **MODE_CBC_ENCRYPT** = `2`

AES cipher block chaining encryption mode.

[Mode](class_aescontext.md) **MODE_CBC_DECRYPT** = `3`

AES cipher block chaining decryption mode.

[Mode](class_aescontext.md) **MODE_MAX** = `4`

Maximum value for the mode enum.

----

## Method Descriptions

|void| **finish**() [🔗](class_aescontext.md)

Close this AES context so it can be started again. See [start()](class_aescontext.md).

----

[PackedByteArray](class_packedbytearray.md) **get_iv_state**() [🔗](class_aescontext.md)

**Deprecated:** Extracting the IV state is no longer supported

Returns an empty [PackedByteArray](class_packedbytearray.md).

**Note:** This method used to return the active IV state as modified by one or more [update()](class_aescontext.md) calls. This is no longer supported.

----

[Error](class_@globalscope.md) **start**(mode\: [Mode](class_aescontext.md), key\: [PackedByteArray](class_packedbytearray.md), iv\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) [🔗](class_aescontext.md)

Start the AES context in the given `mode`. A `key` of either 16 or 32 bytes must always be provided, while an `iv` (initialization vector) of exactly 16 bytes, is only needed when `mode` is either [MODE_CBC_ENCRYPT](class_aescontext.md) or [MODE_CBC_DECRYPT](class_aescontext.md).

----

[PackedByteArray](class_packedbytearray.md) **update**(src\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_aescontext.md)

Run the desired operation for this AES context. Will return a [PackedByteArray](class_packedbytearray.md) containing the result of encrypting (or decrypting) the given `src`. See [start()](class_aescontext.md) for mode of operation.

**Note:** The size of `src` must be a multiple of 16. Apply some padding if needed.
