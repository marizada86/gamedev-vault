---
title: "Making HTTP requests"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/networking/http_request_class.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/networking/http_request_class.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/networking/http_request_class.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d45ab79a54c23682983222cc46f542e288b3d88ed76d0eaed1a1e84db799b5c2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Making HTTP requests

## Why use HTTP?

[HTTP requests](https://developer.mozilla.org/en-US/docs/Web/HTTP) are useful
to communicate with web servers and other non-Godot programs.

Compared to Godot's other networking features (like
[High-level multiplayer](high_level_multiplayer.md)),
HTTP requests have more overhead and take more time to get going,
so they aren't suited for real-time communication, and aren't great to send
lots of small updates as is common for multiplayer gameplay.

HTTP, however, offers interoperability with external
web resources and is great at sending and receiving large amounts
of data, for example to transfer files like game assets. These assets can then
be loaded using
[runtime file loading and saving](../io/runtime_file_loading_and_saving.md).

So HTTP may be useful for your game's login system, lobby browser,
to retrieve some information from the web or to download game assets.

## HTTP requests in Godot

The [HTTPRequest](../../classes/class_httprequest.md) node is the easiest way to make HTTP requests in Godot.
It is backed by the more low-level [HTTPClient](../../classes/class_httpclient.md),
for which a tutorial is available [here](http_client_class.md).

For this example, we will make an HTTP request to GitHub to retrieve the name
of the latest Godot release.

> **Warning**
> When exporting to **Android**, make sure to enable the **Internet**
> permission in the Android export preset before exporting the project or
> using one-click deploy. Otherwise, network communication of any kind will be
> blocked by the Android OS.

## Preparing the scene

Create a new empty scene, add a root [Node](../../classes/class_node.md) and add a script to it.
Then add an [HTTPRequest](../../classes/class_httprequest.md) node as a child.

*[image not included]*

## Scripting the request

When the project is started (so in `_ready()`), we're going to send an HTTP request
to Github using our [HTTPRequest](../../classes/class_httprequest.md) node,
and once the request completes, we're going to parse the returned JSON data,
look for the `name` field and print that to console.

```gdscript
extends Node

func _ready():
    $HTTPRequest.request_completed.connect(_on_request_completed)
    $HTTPRequest.request("https://api.github.com/repos/godotengine/godot/releases/latest")

func _on_request_completed(result, response_code, headers, body):
    var json = JSON.parse_string(body.get_string_from_utf8())
    print(json["name"])
```

```csharp
using Godot;
using System.Text;

public partial class MyNode : Node
{
    public override void _Ready()
    {
        HttpRequest httpRequest = GetNode<HttpRequest>("HTTPRequest");
        httpRequest.RequestCompleted += OnRequestCompleted;
        httpRequest.Request("https://api.github.com/repos/godotengine/godot/releases/latest");
    }

    private void OnRequestCompleted(long result, long responseCode, string[] headers, byte[] body)
    {
        Godot.Collections.Dictionary json = Json.ParseString(Encoding.UTF8.GetString(body)).AsGodotDictionary();
        GD.Print(json["name"]);
    }
}
```

Save the script and the scene, and run the project.
The name of the most recent Godot release on Github should be printed to the output log.
For more information on parsing JSON, see the class references for [JSON](../../classes/class_json.md).

Note that you may want to check whether the `result` equals `RESULT_SUCCESS`
and whether a JSON parsing error occurred, see the JSON class reference and
[HTTPRequest](../../classes/class_httprequest.md) for more.

You have to wait for a request to finish before sending another one.
Making multiple request at once requires you to have one node per request.
A common strategy is to create and delete HTTPRequest nodes at runtime as necessary.

## Sending data to the server

Until now, we have limited ourselves to requesting data from a server.
But what if you need to send data to the server? Here is a common way of doing it:

```gdscript
var json = JSON.stringify(data_to_send)
var headers = ["Content-Type: application/json"]
$HTTPRequest.request(url, headers, HTTPClient.METHOD_POST, json)
```

```csharp
string json = Json.Stringify(dataToSend);
string[] headers = ["Content-Type: application/json"];
HttpRequest httpRequest = GetNode<HttpRequest>("HTTPRequest");
httpRequest.Request(url, headers, HttpClient.Method.Post, json);
```

## Setting custom HTTP headers

Of course, you can also set custom HTTP headers. These are given as a string array,
with each string containing a header in the format `"header: value"`.
For example, to set a custom user agent (the HTTP `User-Agent` header) you could use the following:

```gdscript
$HTTPRequest.request("https://api.github.com/repos/godotengine/godot/releases/latest", ["User-Agent: YourCustomUserAgent"])
```

```csharp
HttpRequest httpRequest = GetNode<HttpRequest>("HTTPRequest");
httpRequest.Request("https://api.github.com/repos/godotengine/godot/releases/latest", ["User-Agent: YourCustomUserAgent"]);
```

> **Danger**
> Be aware that someone might analyze and decompile your released application and
> thus may gain access to any embedded authorization information like tokens, usernames, or passwords.
> That means it is usually not a good idea to embed things such as database
> access credentials inside your game.
> Avoid providing information useful to an attacker whenever possible.
