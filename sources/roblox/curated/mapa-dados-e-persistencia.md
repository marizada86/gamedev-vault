---
title: "Map: data and persistence"
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Map: data and persistence (DataStore, save player data) — DRAFT r1

Mapa de leitura para salvar dados. Numeric limits and quotas change; read the linked page and confirm against live documentation.

## Where to read

| Need | Page |
|---|---|
| Basics: create, update, read, increment, remove, metadata, ordered data stores | [Data stores](../docs/cloud-services/data-stores/index.md) |
| Organizing keys and reducing requests | [Best practices for data stores](../docs/cloud-services/data-stores/best-practices.md) |
| Limits and error codes | [Data store error codes and limits](../docs/cloud-services/data-stores/error-codes-and-limits.md) |
| Versioning, listing, caching, scopes | [Versioning, listing and caching](../docs/cloud-services/data-stores/versioning-listing-and-caching.md) |
| Inspecting data outside the game | [Data Stores Manager](../docs/cloud-services/data-stores/data-stores-manager.md), [Observability](../docs/cloud-services/data-stores/observability.md) |
| Purchases tied to player data | [Player data and purchasing](../docs/cloud-services/data-stores/player-data-purchasing.md) |
| Privacy deletion requests | [Right to be forgotten](../docs/cloud-services/data-stores/right-to-be-forgotten.md) |
| Data store vs memory store | [Data stores vs memory stores](../docs/cloud-services/data-stores-vs-memory-stores.md) |
| API reference | [DataStoreService](../docs/reference/engine/classes/DataStoreService.md), [DataStore](../docs/reference/engine/classes/DataStore.md) |

## Facts confirmed in the pages

- Data stores can only be accessed by game servers: use `DataStoreService` within a Script, or a ModuleScript used by a
  Script. Source: [DataStoreService](../docs/reference/engine/classes/DataStoreService.md).
- The best-practices page is organized as: create fewer data stores; use one or few keys per player; use static key patterns and
  prefixes; buffer player data in memory; stagger recurring requests; retry transient failures; **prefer `UpdateAsync` over
  `SetAsync`**; shard hot keys. Source: [Best practices for data stores](../docs/cloud-services/data-stores/best-practices.md)
  (read the section text for the reasoning and conditions; this list only names the headings).
- The main guide has a section "Set vs update" that explains when each applies: [Data stores](../docs/cloud-services/data-stores/index.md).

## Inference (not stated as such in a page)

- Because data stores are server-only, a client that needs to save something must ask the server through a validated remote;
  see [Map: client, server and security](mapa-cliente-servidor-e-seguranca.md).
