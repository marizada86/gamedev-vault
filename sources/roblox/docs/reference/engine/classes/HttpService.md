---
title: "HttpService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HttpService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HttpService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HttpService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ad954b84482e5a4f7af6fbd112a17cf3b497dd97c8430756b97e05382d483ee6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HttpService

Allows sending HTTP requests and provides various web-related and JSON
methods.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Astronauts-in-Space, International-Space-Station, HttpService-Pastebin, OpenCloud-via-HttpService

## Description

`HttpService` allows HTTP requests to be sent from experience servers using
[`RequestAsync`](HttpService.md),
[`GetAsync`](HttpService.md) and
[`PostAsync`](HttpService.md). This service allows experiences to
be integrated with third-party web services such as analytics, data storage,
remote server configuration, error reporting, advanced calculations, or
real-time communication. Additionally, it can call a subset of the Open Cloud
APIs.

For more information about these use cases, see
[In-experience HTTP requests](../../../cloud-services/http-service.md).

`HttpService` also houses the [`JSONEncode`](HttpService.md) and
[`JSONDecode`](HttpService.md) methods, which are useful for
communicating with services that use the [JSON](https://json.org) format. In
addition, the [`GenerateGUID`](HttpService.md) method provides
random 128‑bit labels which can be treated as probabilistically unique in a
variety of scenarios.

Within Studio, use
[`CreateWebStreamClient()`](HttpService.md) to process
data in real time from servers that support streaming protocols such as
[SSE](https://en.wikipedia.org/wiki/Server-sent_events),
[chunked transfer encoding](https://en.wikipedia.org/wiki/Chunked_transfer_encoding),
and [WebSockets](https://en.wikipedia.org/wiki/WebSocket). You can connect
callback functions to stream events, allowing you to process data immediately
as it arrives instead of waiting for the entire response to complete.

Only send HTTP requests to trusted third-party platforms to avoid introducing
unnecessary security risks to your experience.

## Properties

### HttpService.HttpEnabled

Indicates whether HTTP requests can be sent to external websites.

When set to `true`, allows scripts to send requests to websites using
[`Class.HttpService:GetAsync()`](HttpService.md), [`Class.HttpService:PostAsync()`](HttpService.md), and
[`Class.HttpService:RequestAsync()`](HttpService.md).

This property must be toggled on for **unpublished** experiences by
setting this property to `true` using the
[Command Bar](../../../studio/ui-overview.md#command-bar):

`game:GetService("HttpService").HttpEnabled = true`

- **Type:** `boolean`
- **security:** `{"read":"None","write":"LocalUserSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

## Methods

### HttpService:CreateWebStreamClient

Creates a client that opens a persistent connection to stream data.

This method creates a client that establishes a long-lived connection to
servers utilizing various streaming technologies, such as
[Server-Sent Events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events).
After the connection is established, the client fires signals that you can
connect callback functions to with [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md). Use
these callbacks to process messages as soon as they arrive, as well as
respond to open, close, and error events.

There is a limit of four total clients allowed at one time. Close streams
that you no longer need with [`Class.WebStreamClient:Close()`](WebStreamClient.md). When the
stream is no longer needed, you should disconnect any associated
[`RBXScriptConnections`](../datatypes/RBXScriptConnection.md) to avoid memory leaks.

This method is available in Studio only. If you use it inside scripts,
make sure to remove any references before publishing the experience. We
encourage you to create plugins with this feature for reusability and ease
of use.

- **Code samples:** HttpService-CreateSSEWebStreamClient, HttpService-CreateRawStreamWebStreamClient
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `streamClientType` (`WebStreamClientType`) — The type of streaming connection to intiialize the client with.
- `requestOptions` (`Dictionary`) — A dictionary containing information to be requested from the server. It is identical to `requestOptions` in [`Class.HttpService:RequestAsync()`](HttpService.md).

**Returns**

- `WebStreamClient` — A stateful client that emits events in the stream lifecycle.

### HttpService:GenerateGUID

Generates a UUID/GUID random string, optionally with curly braces.

This method generates a **random universally unique identifier**
([UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier))
string. The sixteen octets of a UUID are represented as 32 hexadecimal
(base&nbsp;16) digits, displayed in five groups separated by hyphens in
the form `8-4-4-4-12` for a total of 36 characters, for example
`123e4567-e89b-12d3-a456-426655440000`.

The UUID specification used is
[Version 4 (random)](<https://en.wikipedia.org/wiki/Universally_unique_identifier#Version_4_(random)>),
variant 1 (DCE 1.1, ISO/IEC 11578:1996). UUIDs of this version are the
most commonly used due to their simplicity, as they are entirely randomly
generated. Note that this version does not have certain features that
other UUID versions have, such as encoded timestamps, MAC addresses, or
time-based sorting like [UUIDv7](https://uuid7.com/) or
[ULID](https://github.com/ulid/spec).

There are over 5.3&times;10<sup>36</sup> unique v4 UUIDs, in which the
probability of finding a duplicate within 103 trillion UUIDs is one in a
billion.

The `wrapInCurlyBraces` argument determines whether the returned string is
wrapped in curly braces (`{}`). For instance:

- `true`: `{94b717b2-d54f-4340-a504-bd809ef5bf5c}`
- `false`: `db454790-7563-44ed-ab4b-397ff5df737b`

This method can be used regardless of whether HTTP requests are enabled.

- **Code samples:** HttpService-GenerateGUID
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `wrapInCurlyBraces` (`boolean`, default `true`) — Whether the returned string should be wrapped in curly braces (`{}`).

**Returns**

- `string` — The randomly generated UUID.

### HttpService:GetAsync

Sends an HTTP `GET` request.

This method sends an HTTP `GET` request. It functions similarly to
[`RequestAsync()`](HttpService.md) except that it accepts
HTTP request parameters as method parameters instead of a single
dictionary and returns only the body of the HTTP response. Generally, this
method is useful only as a shorthand and
[`RequestAsync()`](HttpService.md) should be used in most
cases.

When `true`, the `nocache` parameter prevents this method from caching
results from previous calls with the same `url`.

The `url` parameter also accepts a [`Datatype.Secret`](../datatypes/Secret.md) value; use
[`GetSecret`](HttpService.md) combined with
[`AddPrefix`](../datatypes/Secret.md) and
[`AddSuffix`](../datatypes/Secret.md) to safely embed secret credentials
(such as API keys) directly in the URL without exposing their values.

- **Tags:** Yields
- **Code samples:** Astronauts-in-Space, International-Space-Station
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `url` (`Variant`) — The web address you are requesting data from.
- `nocache` (`boolean`, default `false`) — Whether the request stores (caches) the response.
- `headers` (`Variant`) — Used to specify some HTTP request headers.

**Returns**

- `string` — The GET request's response body.

### HttpService:GetSecret

Returns a [`Datatype.Secret`](../datatypes/Secret.md) from the secrets store.

This method returns a value previously added to the secrets store for the
experience. The secret content is not printable and not available when the
experience runs locally.

The returned [`Datatype.Secret`](../datatypes/Secret.md) can be transformed using built-in methods
such as [`Datatype.Secret:AddPrefix()`](../datatypes/Secret.md). It is expected to be sent as a part
of an HTTP request.

For more information, see the
[usage guide](../../../cloud-services/secrets.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Network

**Parameters**

- `key` (`string`) — The name of the secret to fetch, matching the identifier under which it was added to the experience's secrets store.

**Returns**

- `Secret` — A [`Datatype.Secret`](../datatypes/Secret.md) wrapping the stored value associated with `key`.

### HttpService:JSONDecode

Decodes a JSON string into a Luau table.

This method transforms a JSON object or array into a Luau
[table](../../../luau/tables.md) with the following characteristics:

- Keys of the table are strings or numbers but not both. If a JSON object
  contains both, string keys are ignored.
- An empty JSON object generates an empty Luau table (`{}`).
- If the `input` string is not a valid JSON object, this method will throw
  an error.

To encode a Luau table into a JSON object, use the
[`Class.HttpService:JSONEncode()`](HttpService.md) method.

This method can be used regardless of whether HTTP requests are enabled.

- **Tags:** CustomLuaState
- **Code samples:** HttpService-JSONDecode
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`string`) — The JSON object being decoded.

**Returns**

- `Variant` — The decoded JSON object as a Luau table.

### HttpService:JSONEncode

Generate a JSON string from a Luau table.

This method transforms a Luau [table](../../../luau/tables.md) into a JSON
object or array based on the following guidelines:

- Keys of the table must be either strings or numbers. If a table contains
  both, an array takes priority (string keys are ignored).
- An empty Luau table (`{}`) generates an empty JSON array (e.g. `[]`).
- Whether passing a dictionary table or a numerically indexed table, avoid
  `nil` values for any index.
- Cyclic table references cause an error.

This method allows values such as `inf` and `nan` which are not valid
JSON. This may cause problems if you want to use the outputted JSON
elsewhere.

This method also accepts [`buffers`](../libraries/buffer.md) up to 50 MiB, which it
encodes to base64 (and often compresses) before converting to a JSON
object.

To reverse the encoding process and decode a JSON object, use the
[`Class.HttpService:JSONDecode()`](HttpService.md) method.

This method can be used regardless of whether HTTP requests are enabled.

- **Tags:** CustomLuaState
- **Code samples:** HttpService-JSONEncode
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`Variant`) — The input Luau table.

**Returns**

- `string` — The returned JSON string.

### HttpService:PostAsync

Sends an HTTP `POST` request.

This method sends an HTTP `POST` request. It functions similarly to
[`RequestAsync()`](HttpService.md) except that it accepts
HTTP request parameters as method parameters instead of a single
dictionary and returns only the body of the HTTP response. Generally, this
method is useful only as a shorthand and
[`RequestAsync()`](HttpService.md) should be used in most
cases.

When `true`, the `compress` parameter controls whether a large request
body is compressed using **gzip**.

The `url` parameter also accepts a [`Datatype.Secret`](../datatypes/Secret.md) value — use
[`GetSecret`](HttpService.md) combined with
[`AddPrefix`](../datatypes/Secret.md) and
[`AddSuffix`](../datatypes/Secret.md)to safely embed secret credentials
(such as API keys) directly in the URL without exposing their values.

- **Tags:** Yields
- **Code samples:** HttpService-Pastebin
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `url` (`Variant`) — The destination address for the data.
- `data` (`string`) — The data being sent.
- `content_type` (`HttpContentType`, default `ApplicationJson`) — Modifies the value in the `Content-Type` header sent with the request.
- `compress` (`boolean`, default `false`) — Determines whether the data is compressed (**gzipped**) when sent.
- `headers` (`Variant`) — Used to specify some HTTP request headers.

**Returns**

- `string` — The HTTP response sent back indicating the request result.

### HttpService:RequestAsync

Sends an HTTP request using any HTTP method given a dictionary of
information.

This method sends an HTTP request using a dictionary to specify the
request data, such as the target URL, method, headers, and request body
data. It returns a dictionary that describes the response data received.
Optionally, the request can be compressed using [`Enum.HttpCompression`](../enums/HttpCompression.md).

###### Request dictionary fields

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Required</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>Url</code></td>
            <td>String</td>
            <td>yes</td>
            <td>The target URL for this request. Must use <code>http</code> or <code>https</code> protocols.</td>
        </tr>
        <tr>
            <td><code>Method</code></td>
            <td>String</td>
            <td>no</td>
            <td>The HTTP method being used by this request, most often <code>GET</code> or <code>POST</code>.</td>
        </tr>
        <tr>
            <td><code>Headers</code></td>
            <td>Dictionary</td>
            <td>no</td>
            <td>A dictionary of headers to be used with this request. Most HTTP headers are accepted here, but not all.</td>
        </tr>
        <tr>
            <td><code>Body</code></td>
            <td>String</td>
            <td>no</td>
            <td>The request body. Can be any string, including binary data. Must be excluded when using the <code>GET</code> or <code>HEAD</code> HTTP methods. It might be necessary to specify the <code>Content-Type</code> header when sending JSON or other formats.</td>
        </tr>
        <tr>
            <td><code>Compress</code></td>
            <td><code>Enum.HttpCompression</code></td>
            <td>no</td>
            <td>An optional compression field that will compress the data in the request. The value can either be <code>Enum.HttpCompression.None</code> or <code>Enum.HttpCompression.Gzip</code>.</td>
        </tr>
        <tr>
            <td><code>Timeout</code></td>
            <td>Integer</td>
            <td>no</td>
            <td>An optional timeout value in seconds to make requests time out more quickly. Values must be greater than zero and no greater than the default request timeout. This can be useful when debugging hanging requests.</td>
        </tr>
    </tbody>
</table>

###### Supported HTTP methods

The HTTP request methods specify the purpose of the request being made and
what is expected if the request is successful. For instance, the `GET`
request method tells the server at the requested address that a resource
is being requested and, if it succeeds, the resource at that address will
be returned. Similarly, the `HEAD` request method does the same except the
server knows to return a response without a `Body` element.

<table>
    <thead>
        <tr>
            <th>Method</th>
            <th>Description</th>
            <th>Safe</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>GET</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/GET">&#9432;</a></td>
            <td>The <code>GET</code> method requests the resource at the specified address. Does not support use of the <code>Body</code> parameter.</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>HEAD</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/HEAD">&#9432;</a></td>
            <td>The <code>HEAD</code> method requests a response identical to a <code>GET</code> request, but with no response body. Does not support use of the <code>Body</code> parameter.</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>POST</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/POST">&#9432;</a></td>
            <td>The <code>POST</code> method submits the supplied <code>Body</code> data to the requested address.</td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>PUT</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/PUT">&#9432;</a></td>
            <td>The <code>PUT</code> method replaces all current iterations of the resource specified within the supplied <code>Body</code> data.</td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>DELETE</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/DELETE">&#9432;</a></td>
            <td>The <code>DELETE</code> method deletes the resource specified in the supplied <code>Body</code> data at the requested address.</td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>OPTIONS</code>&nbsp;&nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/OPTIONS">&#9432;</a></td>
            <td>The <code>OPTIONS</code> method requests the permitted communication options for the supplied address.</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>TRACE</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/TRACE">&#9432;</a></td>
            <td>The <code>TRACE</code> method performs a message loop-back test along the path to the resource specified in the supplied <code>Body</code> data.</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>PATCH</code> &nbsp;<a href="https://developer.mozilla.org/docs/Web/HTTP/Methods/PATCH">&#9432;</a></td>
            <td>The <code>PATCH</code> method applies partial changes to the resource specified in the supplied <code>Body</code> data at the requested address.</td>
            <td>No</td>
        </tr>
    </tbody>
</table>

###### HTTP headers

In the request dictionary, you can specify custom HTTP headers to use in
the request. However, some headers cannot be specified. For example,
`Content-Length` is determined from the request body. `User-Agent` and
`Roblox-Id` are locked by Roblox. Other headers like `Accept` or
`Cache-Control` use default values but can be overridden. More commonly,
some REST APIs may require API keys or other service authentication to be
specified in request headers.

The `RequestAsync()` method does not detect the format of body content.
Many web servers require the `Content-Type` header be set appropriately
when sending certain formats. Other methods of [`Class.HttpService`](HttpService.md) use the
[`Enum.HttpContentType`](../enums/HttpContentType.md) enum; for this method set the `Content-Type` header
appropriately: `text/plain`, `text/xml`, `application/xml`,
`application/json` or `application/x-www-form-urlencoded` are replacement
`Content-Type` header values for the respective enum values.

###### Response dictionary fields

`RequestAsync()` returns a dictionary containing the following fields:

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>Success</code></td>
            <td>Boolean</td>
            <td>The success status of the request. This is true if and only if the <code>StatusCode</code> lies within the range <code>200</code>-<code>299</code>.</td>
        </tr>
        <tr>
            <td><code>StatusCode</code></td>
            <td>Integer</td>
            <td>The HTTP response code identifying the status of the response.</td>
        </tr>
        <tr>
            <td><code>StatusMessage</code></td>
            <td>String</td>
            <td>The status message that was sent back.</td>
        </tr>
        <tr>
            <td><code>Headers</code></td>
            <td>Dictionary</td>
            <td>A dictionary of headers that were set in this response.</td>
        </tr>
        <tr>
            <td><code>Body</code></td>
            <td></td>
            <td>The request body (content) received in the response.</td>
        </tr>
    </tbody>
</table>

###### Error Cases

`RequestAsync()` raises an error if the response times out or if the
target server rejects the request. If a web service goes down for some
reason, it can cause scripts that use this method to stop functioning
altogether. It is often a good idea to wrap calls to this method in
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) and gracefully handle failure cases if the
required information isn't available.

###### Limitations

The current limitation for sending and receiving **external** HTTP
requests is 500 requests per minute. There is also a separate limit of
2500 requests per minute for
[Open Cloud requests](../../../cloud-services/http-service.md#use-with-open-cloud).
Requests over these thresholds will fail.

- **Tags:** Yields
- **Code samples:** sending-an-http-request, OpenCloud-via-HttpService
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `requestOptions` (`Dictionary`) — A dictionary containing information to be requested from the server specified.

**Returns**

- `Dictionary` — A dictionary containing response information from the server specified.

### HttpService:UrlEncode

Replaces URL-unsafe characters with '%' and two hexadecimal characters.

This method
[percent-encodes](https://en.wikipedia.org/wiki/Percent-encoding) a given
string so that reserved characters properly encoded with `%` and two
hexadecimal characters.

This is useful when formatting URLs for use with
[`Class.HttpService:GetAsync()`](HttpService.md)/[`Class.HttpService:PostAsync()`](HttpService.md), or `POST`
data of the media type `application/x-www-form-urlencoded`
([`Enum.HttpContentType.ApplicationUrlEncoded`](../enums/HttpContentType.md)).

For instance, when you encode the URL `https://www.roblox.com/discover#/`,
this method returns `https%3A%2F%2Fwww%2Eroblox%2Ecom%2Fdiscover%23%2F`.

- **Code samples:** HttpService-UrlEncode, HttpService-Pastebin
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Network

**Parameters**

- `input` (`string`) — The string (URL) to encode.

**Returns**

- `string` — The encoded string.
