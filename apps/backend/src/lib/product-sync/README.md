# Product Sync

Pluggable product sync layer. Pulls catalog from an external source and upserts it into Medusa.

## Why an abstraction

Client uses 1C for master catalog but we don't have credentials yet. The `ProductSource` interface lets us:

- Develop & test the sync pipeline against a `MockProductSource` (reads a JSON fixture)
- Swap to `OneCProductSource` when 1C access lands — no changes elsewhere

## Components

- `types.ts` — `SourceProduct`, `ProductSource`, `SyncReport`
- `sources/mock.ts` — reads `fixtures/products.json`
- `sources/one-c.ts` — stub; implement `fetchProducts()` once 1C endpoint is available
- `sync.ts` — `syncProducts(container, source)` → upserts via Medusa core workflows, matches by `metadata.external_id`

## Run locally

```bash
# mock (default)
pnpm --filter backend sync:products

# 1c (stub — will throw until implemented)
PRODUCT_SOURCE=1c pnpm --filter backend sync:products
```

## Implementing 1C

When credentials arrive, fill in `OneCProductSource.fetchProducts()`:

1. Fetch catalog (CommerceML XML via HTTP basic auth, or OData REST).
2. Map to `SourceProduct[]` — normalize SKU, prices, stock, options.
3. Return. `syncProducts` handles create/update decisions.

No changes needed in `sync.ts` or consumer code.
