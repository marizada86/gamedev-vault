---
title: "JSONRPC"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_jsonrpc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_jsonrpc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_jsonrpc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d8b4b56276c34979ddc5e00057fa98583f47af5bd4e1c3f745aba1b8167526f8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JSONRPC

**Inherits:** [Object](class_object.md)

**Inherited By:** [GDScriptLanguageProtocol](class_gdscriptlanguageprotocol.md)

A helper to handle dictionaries which look like JSONRPC documents.

## Description

[JSON-RPC](https://www.jsonrpc.org/) is a standard which wraps a method call in a [JSON](class_json.md) object. The object has a particular structure and identifies which method is called, the parameters to that function, and carries an ID to keep track of responses. This class implements that standard on top of [Dictionary](class_dictionary.md); you will have to convert between a [Dictionary](class_dictionary.md) and [JSON](class_json.md) with other functions.

## Methods

| [Dictionary](class_dictionary.md) | [make_notification](class_jsonrpc.md)(method\: [String](class_string.md), params\: [Variant](class_variant.md)) |
| --- | --- |
| [Dictionary](class_dictionary.md) | [make_request](class_jsonrpc.md)(method\: [String](class_string.md), params\: [Variant](class_variant.md), id\: [Variant](class_variant.md)) |
| [Dictionary](class_dictionary.md) | [make_response](class_jsonrpc.md)(result\: [Variant](class_variant.md), id\: [Variant](class_variant.md)) |
| [Dictionary](class_dictionary.md) | [make_response_error](class_jsonrpc.md)(code\: [int](class_int.md), message\: [String](class_string.md), id\: [Variant](class_variant.md) = null) \|const\| |
| [Variant](class_variant.md) | [process_action](class_jsonrpc.md)(action\: [Variant](class_variant.md), recurse\: [bool](class_bool.md) = false) |
| [String](class_string.md) | [process_string](class_jsonrpc.md)(action\: [String](class_string.md)) |
| \|void\| | [set_method](class_jsonrpc.md)(name\: [String](class_string.md), callback\: [Callable](class_callable.md)) |

----

## Enumerations

enum **ErrorCode**: [🔗](class_jsonrpc.md)

[ErrorCode](class_jsonrpc.md) **PARSE_ERROR** = `-32700`

The request could not be parsed as it was not valid by JSON standard ([JSON.parse()](class_json.md) failed).

[ErrorCode](class_jsonrpc.md) **INVALID_REQUEST** = `-32600`

A method call was requested but the request's format is not valid.

[ErrorCode](class_jsonrpc.md) **METHOD_NOT_FOUND** = `-32601`

A method call was requested but no function of that name existed in the JSONRPC subclass.

[ErrorCode](class_jsonrpc.md) **INVALID_PARAMS** = `-32602`

A method call was requested but the given method parameters are not valid. Not used by the built-in JSONRPC.

[ErrorCode](class_jsonrpc.md) **INTERNAL_ERROR** = `-32603`

An internal error occurred while processing the request. Not used by the built-in JSONRPC.

----

## Method Descriptions

[Dictionary](class_dictionary.md) **make_notification**(method\: [String](class_string.md), params\: [Variant](class_variant.md)) [🔗](class_jsonrpc.md)

Returns a dictionary in the form of a JSON-RPC notification. Notifications are one-shot messages which do not expect a response.

- `method`: Name of the method being called.

- `params`: An array or dictionary of parameters being passed to the method.

----

[Dictionary](class_dictionary.md) **make_request**(method\: [String](class_string.md), params\: [Variant](class_variant.md), id\: [Variant](class_variant.md)) [🔗](class_jsonrpc.md)

Returns a dictionary in the form of a JSON-RPC request. Requests are sent to a server with the expectation of a response. The ID field is used for the server to specify which exact request it is responding to.

- `method`: Name of the method being called.

- `params`: An array or dictionary of parameters being passed to the method.

- `id`: Uniquely identifies this request. The server is expected to send a response with the same ID.

----

[Dictionary](class_dictionary.md) **make_response**(result\: [Variant](class_variant.md), id\: [Variant](class_variant.md)) [🔗](class_jsonrpc.md)

When a server has received and processed a request, it is expected to send a response. If you did not want a response then you need to have sent a Notification instead.

- `result`: The return value of the function which was called.

- `id`: The ID of the request this response is targeted to.

----

[Dictionary](class_dictionary.md) **make_response_error**(code\: [int](class_int.md), message\: [String](class_string.md), id\: [Variant](class_variant.md) = null) |const| [🔗](class_jsonrpc.md)

Creates a response which indicates a previous reply has failed in some way.

- `code`: The error code corresponding to what kind of error this is. See the [ErrorCode](class_jsonrpc.md) constants.

- `message`: A custom message about this error.

- `id`: The request this error is a response to.

----

[Variant](class_variant.md) **process_action**(action\: [Variant](class_variant.md), recurse\: [bool](class_bool.md) = false) [🔗](class_jsonrpc.md)

Given a Dictionary which takes the form of a JSON-RPC request: unpack the request and run it. Methods are resolved by looking at the field called "method" and looking for an equivalently named function in the JSONRPC object. If one is found that method is called.

To add new supported methods extend the JSONRPC class and call [process_action()](class_jsonrpc.md) on your subclass.

`action`: The action to be run, as a Dictionary in the form of a JSON-RPC request or notification.

----

[String](class_string.md) **process_string**(action\: [String](class_string.md)) [🔗](class_jsonrpc.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_method**(name\: [String](class_string.md), callback\: [Callable](class_callable.md)) [🔗](class_jsonrpc.md)

Registers a callback for the given method name.

- `name`: The name that clients can use to access the callback.

- `callback`: The callback which will handle the specified method.
