---
title: "Introduction"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/best_practices/introduction_best_practices.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/best_practices/introduction_best_practices.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/best_practices/introduction_best_practices.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 33eb109da0bf03a5cf431e88954deacdf83b0df326e47a7b0ce18a8b2d2aa340
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Introduction

This series is a collection of best practices to help you work efficiently with
Godot.

Godot allows for a great amount of flexibility in how you structure a project's
codebase and break it down into scenes. Each approach has its pros and
cons, and they can be hard to weigh until you've worked with the engine for long enough.

There are always many ways to structure your code and solve specific programming
problems. It would be impossible to cover them all here.

That is why each article starts from a real-world problem. We will break down
each problem in fundamental questions, suggest solutions, analyze the pros and
cons of each option, and highlight the best course of action for the problem at hand.

You should start by reading [Applying object-oriented principles in Godot](what_are_godot_classes.md). It explains how
Godot's nodes and scenes relate to classes and objects in other
Object-Oriented programming languages. It will help you make sense of the rest of the series.

> **Note**
> The best practices in Godot rely on Object-Oriented design principles. We
> use tools like the [single responsibility](https://en.wikipedia.org/wiki/Single_responsibility_principle) principle and
> [encapsulation](https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)).
