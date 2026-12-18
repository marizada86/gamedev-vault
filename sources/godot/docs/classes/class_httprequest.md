---
title: "HTTPRequest"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_httprequest.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_httprequest.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_httprequest.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7847d5688537e78c8e41af141b776312b0dc0565ed9adcc0990e024c6ca80059
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HTTPRequest

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A node with the ability to send HTTP(S) requests.

## Description

A node with the ability to send HTTP requests. Uses [HTTPClient](class_httpclient.md) internally.

Can be used to make HTTP requests, i.e. download or upload files or web content via HTTP.

**Warning:** See the notes and warnings on [HTTPClient](class_httpclient.md) for limitations, especially regarding TLS security.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

**Example:** Contact a REST API and print one of its returned fields:

```gdscript
func _ready():
    # Create an HTTP request node and connect its completion signal.
    var http_request = HTTPRequest.new()
    add_child(http_request)
    http_request.request_completed.connect(self._http_request_completed)

    # Perform a GET request. The URL below returns JSON as of writing.
    var error = http_request.request("https://httpbin.org/get")
    if error != OK:
        push_error("An error occurred in the HTTP request.")

    # Perform a POST request. The URL below returns JSON as of writing.
    # Note: Don't make simultaneous requests using a single HTTPRequest node.
    # The snippet below is provided for reference only.
    var body = JSON.stringify({"name": "Godette"})
    error = http_request.request("https://httpbin.org/post", [], HTTPClient.METHOD_POST, body)
    if error != OK:
        push_error("An error occurred in the HTTP request.")

# Called when the HTTP request is completed.
func _http_request_completed(result, response_code, headers, body):
    var json = JSON.new()
    json.parse(body.get_string_from_utf8())
    var response = json.get_data()

    # Will print the user agent string used by the HTTPRequest node (as recognized by httpbin.org).
    print(response.headers["User-Agent"])
```

```csharp
public override void _Ready()
{
    // Create an HTTP request node and connect its completion signal.
    var httpRequest = new HttpRequest();
    AddChild(httpRequest);
    httpRequest.RequestCompleted += HttpRequestCompleted;

    // Perform a GET request. The URL below returns JSON as of writing.
    Error error = httpRequest.Request("https://httpbin.org/get");
    if (error != Error.Ok)
    {
        GD.PushError("An error occurred in the HTTP request.");
    }

    // Perform a POST request. The URL below returns JSON as of writing.
    // Note: Don't make simultaneous requests using a single HTTPRequest node.
    // The snippet below is provided for reference only.
    string body = Json.Stringify(new Godot.Collections.Dictionary
    {
        { "name", "Godette" }
    });
    error = httpRequest.Request("https://httpbin.org/post", null, HttpClient.Method.Post, body);
    if (error != Error.Ok)
    {
        GD.PushError("An error occurred in the HTTP request.");
    }
}

// Called when the HTTP request is completed.
private void HttpRequestCompleted(long result, long responseCode, string[] headers, byte[] body)
{
    var json = new Json();
    json.Parse(body.GetStringFromUtf8());
    var response = json.GetData().AsGodotDictionary();

    // Will print the user agent string used by the HTTPRequest node (as recognized by httpbin.org).
    GD.Print((response["headers"].AsGodotDictionary())["User-Agent"]);
}
```

**Example:** Load an image using **HTTPRequest** and display it:

```gdscript
func _ready():
    # Create an HTTP request node and connect its completion signal.
    var http_request = HTTPRequest.new()
    add_child(http_request)
    http_request.request_completed.connect(self._http_request_completed)

    # Perform the HTTP request. The URL below returns a PNG image as of writing.
    var error = http_request.request("https://placehold.co/512.png")
    if error != OK:
        push_error("An error occurred in the HTTP request.")

# Called when the HTTP request is completed.
func _http_request_completed(result, response_code, headers, body):
    if result != HTTPRequest.RESULT_SUCCESS:
        push_error("Image couldn't be downloaded. Try a different image.")

    var image = Image.new()
    var error = image.load_png_from_buffer(body)
    if error != OK:
        push_error("Couldn't load the image.")

    var texture = ImageTexture.create_from_image(image)

    # Display the image in a TextureRect node.
    var texture_rect = TextureRect.new()
    add_child(texture_rect)
    texture_rect.texture = texture
```

```csharp
public override void _Ready()
{
    // Create an HTTP request node and connect its completion signal.
    var httpRequest = new HttpRequest();
    AddChild(httpRequest);
    httpRequest.RequestCompleted += HttpRequestCompleted;

    // Perform the HTTP request. The URL below returns a PNG image as of writing.
    Error error = httpRequest.Request("https://placehold.co/512.png");
    if (error != Error.Ok)
    {
        GD.PushError("An error occurred in the HTTP request.");
    }
}

// Called when the HTTP request is completed.
private void HttpRequestCompleted(long result, long responseCode, string[] headers, byte[] body)
{
    if (result != (long)HttpRequest.Result.Success)
    {
        GD.PushError("Image couldn't be downloaded. Try a different image.");
    }
    var image = new Image();
    Error error = image.LoadPngFromBuffer(body);
    if (error != Error.Ok)
    {
        GD.PushError("Couldn't load the image.");
    }

    var texture = ImageTexture.CreateFromImage(image);

    // Display the image in a TextureRect node.
    var textureRect = new TextureRect();
    AddChild(textureRect);
    textureRect.Texture = texture;
}
```

**Note:** **HTTPRequest** nodes will automatically handle decompression of response bodies. An `Accept-Encoding` header will be automatically added to each of your requests, unless one is already specified. Any response with a `Content-Encoding: gzip` header will automatically be decompressed and delivered to you as uncompressed bytes.

## Tutorials

- [Making HTTP requests](../tutorials/networking/http_request_class.md)

- [TLS certificates](../tutorials/networking/ssl_certificates.md)

## Properties

| [bool](class_bool.md) | [accept_gzip](class_httprequest.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [append_to_download_file](class_httprequest.md) | `false` |
| [int](class_int.md) | [body_size_limit](class_httprequest.md) | `-1` |
| [int](class_int.md) | [download_chunk_size](class_httprequest.md) | `65536` |
| [String](class_string.md) | [download_file](class_httprequest.md) | `""` |
| [bool](class_bool.md) | [keep_partial_download](class_httprequest.md) | `false` |
| [int](class_int.md) | [max_redirects](class_httprequest.md) | `8` |
| [float](class_float.md) | [timeout](class_httprequest.md) | `0.0` |
| [bool](class_bool.md) | [use_threads](class_httprequest.md) | `false` |

## Methods

| \|void\| | [cancel_request](class_httprequest.md)() |
| --- | --- |
| [int](class_int.md) | [get_body_size](class_httprequest.md)() \|const\| |
| [int](class_int.md) | [get_downloaded_bytes](class_httprequest.md)() \|const\| |
| [Status](class_httpclient.md) | [get_http_client_status](class_httprequest.md)() \|const\| |
| [Error](class_@globalscope.md) | [request](class_httprequest.md)(url\: [String](class_string.md), custom_headers\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), method\: [Method](class_httpclient.md) = 0, request_data\: [String](class_string.md) = "") |
| [Error](class_@globalscope.md) | [request_raw](class_httprequest.md)(url\: [String](class_string.md), custom_headers\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), method\: [Method](class_httpclient.md) = 0, request_data_raw\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) |
| \|void\| | [set_http_proxy](class_httprequest.md)(host\: [String](class_string.md), port\: [int](class_int.md)) |
| \|void\| | [set_https_proxy](class_httprequest.md)(host\: [String](class_string.md), port\: [int](class_int.md)) |
| \|void\| | [set_tls_options](class_httprequest.md)(client_options\: [TLSOptions](class_tlsoptions.md)) |

----

## Signals

**request_completed**(result\: [int](class_int.md), response_code\: [int](class_int.md), headers\: [PackedStringArray](class_packedstringarray.md), body\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_httprequest.md)

Emitted when a request is completed.

----

## Enumerations

enum **Result**: [🔗](class_httprequest.md)

[Result](class_httprequest.md) **RESULT_SUCCESS** = `0`

Request successful.

[Result](class_httprequest.md) **RESULT_CHUNKED_BODY_SIZE_MISMATCH** = `1`

Request failed due to a mismatch between the expected and actual chunked body size during transfer. Possible causes include network errors, server misconfiguration, or issues with chunked encoding.

[Result](class_httprequest.md) **RESULT_CANT_CONNECT** = `2`

Request failed while connecting.

[Result](class_httprequest.md) **RESULT_CANT_RESOLVE** = `3`

Request failed while resolving.

[Result](class_httprequest.md) **RESULT_CONNECTION_ERROR** = `4`

Request failed due to connection (read/write) error.

[Result](class_httprequest.md) **RESULT_TLS_HANDSHAKE_ERROR** = `5`

Request failed on TLS handshake.

[Result](class_httprequest.md) **RESULT_NO_RESPONSE** = `6`

Request does not have a response (yet).

[Result](class_httprequest.md) **RESULT_BODY_SIZE_LIMIT_EXCEEDED** = `7`

Request exceeded its maximum size limit, see [body_size_limit](class_httprequest.md).

[Result](class_httprequest.md) **RESULT_BODY_DECOMPRESS_FAILED** = `8`

Request failed due to an error while decompressing the response body. Possible causes include unsupported or incorrect compression format, corrupted data, or incomplete transfer.

[Result](class_httprequest.md) **RESULT_REQUEST_FAILED** = `9`

Request failed (currently unused).

[Result](class_httprequest.md) **RESULT_DOWNLOAD_FILE_CANT_OPEN** = `10`

HTTPRequest couldn't open the download file.

[Result](class_httprequest.md) **RESULT_DOWNLOAD_FILE_WRITE_ERROR** = `11`

HTTPRequest couldn't write to the download file.

[Result](class_httprequest.md) **RESULT_REDIRECT_LIMIT_REACHED** = `12`

Request reached its maximum redirect limit, see [max_redirects](class_httprequest.md).

[Result](class_httprequest.md) **RESULT_TIMEOUT** = `13`

Request failed due to a timeout. If you expect requests to take a long time, try increasing the value of [timeout](class_httprequest.md) or setting it to `0.0` to remove the timeout completely.

----

## Property Descriptions

[bool](class_bool.md) **accept_gzip** = `true` [🔗](class_httprequest.md)

- |void| **set_accept_gzip**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_accepting_gzip**()

If `true`, this header will be added to each request: `Accept-Encoding: gzip, deflate` telling servers that it's okay to compress response bodies.

Any Response body declaring a `Content-Encoding` of either `gzip` or `deflate` will then be automatically decompressed, and the uncompressed bytes will be delivered via [request_completed](class_httprequest.md).

If the user has specified their own `Accept-Encoding` header, then no header will be added regardless of [accept_gzip](class_httprequest.md).

If `false` no header will be added, and no decompression will be performed on response bodies. The raw bytes of the response body will be returned via [request_completed](class_httprequest.md).

----

[bool](class_bool.md) **append_to_download_file** = `false` [🔗](class_httprequest.md)

- |void| **set_append_to_download_file**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_appending_to_download_file**()

If `true` and the server responds with HTTP status code `206 Partial Content`, the response body will be appended to the existing [download_file](class_httprequest.md) instead of overwriting it. If the server responds with `200 OK` (e.g. if it does not support range requests), the file will be overwritten as usual.

This is useful for resuming interrupted downloads when used together with an HTTP `Range` header in the request. See also [keep_partial_download](class_httprequest.md).

----

[int](class_int.md) **body_size_limit** = `-1` [🔗](class_httprequest.md)

- |void| **set_body_size_limit**(value\: [int](class_int.md))
- [int](class_int.md) **get_body_size_limit**()

Maximum allowed size for response bodies. If the response body is compressed, this will be used as the maximum allowed size for the decompressed body.

----

[int](class_int.md) **download_chunk_size** = `65536` [🔗](class_httprequest.md)

- |void| **set_download_chunk_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_download_chunk_size**()

The size of the buffer used and maximum bytes to read per iteration. See [HTTPClient.read_chunk_size](class_httpclient.md).

Set this to a lower value (e.g. 4096 for 4 KiB) when downloading small files to decrease memory usage at the cost of download speeds.

----

[String](class_string.md) **download_file** = `""` [🔗](class_httprequest.md)

- |void| **set_download_file**(value\: [String](class_string.md))
- [String](class_string.md) **get_download_file**()

The file to download into. Will output any received file into it.

----

[bool](class_bool.md) **keep_partial_download** = `false` [🔗](class_httprequest.md)

- |void| **set_keep_partial_download**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_keeping_partial_download**()

If `true`, the partially downloaded file set via [download_file](class_httprequest.md) will not be deleted when the request fails or is canceled. This allows resuming an interrupted download later by sending a new request with an HTTP `Range` header and [append_to_download_file](class_httprequest.md) set to `true`.

If `false` (the default), incomplete download files are automatically deleted on failure or cancellation.

----

[int](class_int.md) **max_redirects** = `8` [🔗](class_httprequest.md)

- |void| **set_max_redirects**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_redirects**()

Maximum number of allowed redirects.

----

[float](class_float.md) **timeout** = `0.0` [🔗](class_httprequest.md)

- |void| **set_timeout**(value\: [float](class_float.md))
- [float](class_float.md) **get_timeout**()

The duration to wait before a request times out, in seconds (independent of [Engine.time_scale](class_engine.md)). If [timeout](class_httprequest.md) is set to `0.0`, the request will never time out.

For simple requests, such as communication with a REST API, it is recommended to set [timeout](class_httprequest.md) to a value suitable for the server response time (commonly between `1.0` and `10.0`). This will help prevent unwanted timeouts caused by variation in response times while still allowing the application to detect when a request has timed out. For larger requests such as file downloads, it is recommended to set [timeout](class_httprequest.md) to `0.0`, disabling the timeout functionality. This will help prevent large transfers from failing due to exceeding the timeout value.

----

[bool](class_bool.md) **use_threads** = `false` [🔗](class_httprequest.md)

- |void| **set_use_threads**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_threads**()

If `true`, multithreading is used to improve performance.

----

## Method Descriptions

|void| **cancel_request**() [🔗](class_httprequest.md)

Cancels the current request.

----

[int](class_int.md) **get_body_size**() |const| [🔗](class_httprequest.md)

Returns the response body length.

**Note:** Some Web servers may not send a body length. In this case, the value returned will be `-1`. If using chunked transfer encoding, the body length will also be `-1`.

----

[int](class_int.md) **get_downloaded_bytes**() |const| [🔗](class_httprequest.md)

Returns the number of bytes this HTTPRequest downloaded.

----

[Status](class_httpclient.md) **get_http_client_status**() |const| [🔗](class_httprequest.md)

Returns the current status of the underlying [HTTPClient](class_httpclient.md).

----

[Error](class_@globalscope.md) **request**(url\: [String](class_string.md), custom_headers\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), method\: [Method](class_httpclient.md) = 0, request_data\: [String](class_string.md) = "") [🔗](class_httprequest.md)

Creates request on the underlying [HTTPClient](class_httpclient.md). If there is no configuration errors, it tries to connect using [HTTPClient.connect_to_host()](class_httpclient.md) and passes parameters onto [HTTPClient.request()](class_httpclient.md).

Returns [@GlobalScope.OK](class_@globalscope.md) if request is successfully created. (Does not imply that the server has responded), [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if not in the tree, [@GlobalScope.ERR_BUSY](class_@globalscope.md) if still processing previous request, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if given string is not a valid URL format, or [@GlobalScope.ERR_CANT_CONNECT](class_@globalscope.md) if not using thread and the [HTTPClient](class_httpclient.md) cannot connect to host.

**Note:** When `method` is [HTTPClient.METHOD_GET](class_httpclient.md), the payload sent via `request_data` might be ignored by the server or even cause the server to reject the request (check [RFC 7231 section 4.3.1](https://datatracker.ietf.org/doc/html/rfc7231#section-4.3.1) for more details). As a workaround, you can send data as a query string in the URL (see [String.uri_encode()](class_string.md) for an example).

**Note:** It's recommended to use transport encryption (TLS) and to avoid sending sensitive information (such as login credentials) in HTTP GET URL parameters. Consider using HTTP POST requests or HTTP headers for such information instead.

----

[Error](class_@globalscope.md) **request_raw**(url\: [String](class_string.md), custom_headers\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), method\: [Method](class_httpclient.md) = 0, request_data_raw\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) [🔗](class_httprequest.md)

Creates request on the underlying [HTTPClient](class_httpclient.md) using a raw array of bytes for the request body. If there is no configuration errors, it tries to connect using [HTTPClient.connect_to_host()](class_httpclient.md) and passes parameters onto [HTTPClient.request()](class_httpclient.md).

Returns [@GlobalScope.OK](class_@globalscope.md) if request is successfully created. (Does not imply that the server has responded), [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if not in the tree, [@GlobalScope.ERR_BUSY](class_@globalscope.md) if still processing previous request, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if given string is not a valid URL format, or [@GlobalScope.ERR_CANT_CONNECT](class_@globalscope.md) if not using thread and the [HTTPClient](class_httpclient.md) cannot connect to host.

----

|void| **set_http_proxy**(host\: [String](class_string.md), port\: [int](class_int.md)) [🔗](class_httprequest.md)

Sets the proxy server for HTTP requests.

The proxy server is unset if `host` is empty or `port` is -1.

----

|void| **set_https_proxy**(host\: [String](class_string.md), port\: [int](class_int.md)) [🔗](class_httprequest.md)

Sets the proxy server for HTTPS requests.

The proxy server is unset if `host` is empty or `port` is -1.

----

|void| **set_tls_options**(client_options\: [TLSOptions](class_tlsoptions.md)) [🔗](class_httprequest.md)

Sets the [TLSOptions](class_tlsoptions.md) to be used when connecting to an HTTPS server. See [TLSOptions.client()](class_tlsoptions.md).
