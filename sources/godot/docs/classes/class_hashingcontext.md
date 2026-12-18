---
title: "HashingContext"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_hashingcontext.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_hashingcontext.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_hashingcontext.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 889f355812c8d975dd3e39632fdeb896f9dc558441ab00c2d1b68655da1281f5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HashingContext

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides functionality for computing cryptographic hashes chunk by chunk.

## Description

The HashingContext class provides an interface for computing cryptographic hashes over multiple iterations. Useful for computing hashes of big files (so you don't have to load them all in memory), network streams, and data streams in general (so you don't have to hold buffers).

The [HashType](class_hashingcontext.md) enum shows the supported hashing algorithms.

```gdscript
const CHUNK_SIZE = 1024

func hash_file(path):
    # Check that file exists.
    if not FileAccess.file_exists(path):
        return
    # Start an SHA-256 context.
    var ctx = HashingContext.new()
    ctx.start(HashingContext.HASH_SHA256)
    # Open the file to hash.
    var file = FileAccess.open(path, FileAccess.READ)
    # Update the context after reading each chunk.
    while file.get_position() < file.get_length():
        var remaining = file.get_length() - file.get_position()
        ctx.update(file.get_buffer(min(remaining, CHUNK_SIZE)))
    # Get the computed hash.
    var res = ctx.finish()
    # Print the result as hex string and array.
    printt(res.hex_encode(), Array(res))
```

```csharp
public const int ChunkSize = 1024;

public void HashFile(string path)
{
    // Check that file exists.
    if (!FileAccess.FileExists(path))
    {
        return;
    }
    // Start an SHA-256 context.
    var ctx = new HashingContext();
    ctx.Start(HashingContext.HashType.Sha256);
    // Open the file to hash.
    using var file = FileAccess.Open(path, FileAccess.ModeFlags.Read);
    // Update the context after reading each chunk.
    while (file.GetPosition() < file.GetLength())
    {
        int remaining = (int)(file.GetLength() - file.GetPosition());
        ctx.Update(file.GetBuffer(Mathf.Min(remaining, ChunkSize)));
    }
    // Get the computed hash.
    byte[] res = ctx.Finish();
    // Print the result as hex string and array.
    GD.PrintT(res.HexEncode(), (Variant)res);
}
```

## Methods

| [PackedByteArray](class_packedbytearray.md) | [finish](class_hashingcontext.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [start](class_hashingcontext.md)(type\: [HashType](class_hashingcontext.md)) |
| [Error](class_@globalscope.md) | [update](class_hashingcontext.md)(chunk\: [PackedByteArray](class_packedbytearray.md)) |

----

## Enumerations

enum **HashType**: [🔗](class_hashingcontext.md)

[HashType](class_hashingcontext.md) **HASH_MD5** = `0`

Hashing algorithm: MD5.

[HashType](class_hashingcontext.md) **HASH_SHA1** = `1`

Hashing algorithm: SHA-1.

[HashType](class_hashingcontext.md) **HASH_SHA256** = `2`

Hashing algorithm: SHA-256.

----

## Method Descriptions

[PackedByteArray](class_packedbytearray.md) **finish**() [🔗](class_hashingcontext.md)

Closes the current context, and return the computed hash.

----

[Error](class_@globalscope.md) **start**(type\: [HashType](class_hashingcontext.md)) [🔗](class_hashingcontext.md)

Starts a new hash computation of the given `type` (e.g. [HASH_SHA256](class_hashingcontext.md) to start computation of an SHA-256).

----

[Error](class_@globalscope.md) **update**(chunk\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_hashingcontext.md)

Updates the computation with the given `chunk` of data.
