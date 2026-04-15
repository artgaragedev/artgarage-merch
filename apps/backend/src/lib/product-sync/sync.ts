import type { MedusaContainer } from "@medusajs/framework/types";
import { ContainerRegistrationKeys, Modules, ProductStatus } from "@medusajs/framework/utils";
import {
  createProductsWorkflow,
  updateProductsWorkflow,
} from "@medusajs/medusa/core-flows";
import type { ProductSource, SourceProduct, SyncReport } from "./types";

/**
 * Pulls products from a ProductSource and upserts them into Medusa.
 * Matching strategy: external_id stored as product.metadata.external_id.
 * Idempotent — safe to run repeatedly.
 */
export async function syncProducts(
  container: MedusaContainer,
  source: ProductSource
): Promise<SyncReport> {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);

  const report: SyncReport = {
    source: source.name,
    fetched: 0,
    created: 0,
    updated: 0,
    skipped: 0,
    errors: [],
    durationMs: 0,
  };
  const t0 = Date.now();

  logger.info(`[sync:${source.name}] fetching products...`);
  const items = await source.fetchProducts();
  report.fetched = items.length;
  logger.info(`[sync:${source.name}] fetched ${items.length} products`);

  const [defaultSalesChannel] = await salesChannelModuleService.listSalesChannels({
    name: "Default Sales Channel",
  });

  const { data: existing } = await query.graph({
    entity: "product",
    fields: ["id", "handle", "metadata"],
  });
  const byExternalId = new Map<string, { id: string; handle: string }>();
  for (const p of existing) {
    const ext = (p.metadata as Record<string, unknown> | null)?.external_id;
    if (typeof ext === "string") byExternalId.set(ext, { id: p.id, handle: p.handle });
  }

  for (const item of items) {
    try {
      const hit = byExternalId.get(item.external_id);
      if (hit) {
        await updateProductsWorkflow(container).run({
          input: {
            selector: { id: hit.id },
            update: toUpdatePayload(item),
          },
        });
        report.updated++;
        logger.info(`[sync:${source.name}] updated ${item.external_id} (${hit.id})`);
      } else {
        await createProductsWorkflow(container).run({
          input: {
            products: [toCreatePayload(item, defaultSalesChannel?.id)],
          },
        });
        report.created++;
        logger.info(`[sync:${source.name}] created ${item.external_id}`);
      }
    } catch (e) {
      const message = formatError(e);
      report.errors.push({ external_id: item.external_id, message });
      logger.error(`[sync:${source.name}] failed ${item.external_id}: ${message}`);
    }
  }

  report.durationMs = Date.now() - t0;
  logger.info(
    `[sync:${source.name}] done in ${report.durationMs}ms — ` +
      `fetched:${report.fetched} created:${report.created} updated:${report.updated} errors:${report.errors.length}`
  );
  return report;
}

function formatError(e: unknown): string {
  if (e instanceof Error) return e.stack ?? e.message;
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
}

function toCreatePayload(p: SourceProduct, salesChannelId?: string) {
  return {
    title: p.title,
    subtitle: p.subtitle,
    description: p.description,
    handle: p.handle,
    status: p.status === "published" ? ProductStatus.PUBLISHED : ProductStatus.DRAFT,
    thumbnail: p.thumbnail,
    images: (p.images ?? []).map((url) => ({ url })),
    options: p.options?.length
      ? p.options.map((o) => ({ title: o.title, values: o.values }))
      : [{ title: "Default", values: ["Default"] }],
    variants: p.variants.map((v) => ({
      title: v.title,
      sku: v.sku,
      barcode: v.barcode,
      weight: v.weight,
      manage_inventory: typeof v.stock === "number",
      prices: v.prices.map((pr) => ({ currency_code: pr.currency_code, amount: pr.amount })),
      options: v.options ?? { Default: "Default" },
    })),
    sales_channels: salesChannelId ? [{ id: salesChannelId }] : undefined,
    metadata: { external_id: p.external_id, source: "sync" },
  };
}

function toUpdatePayload(p: SourceProduct) {
  return {
    title: p.title,
    subtitle: p.subtitle,
    description: p.description,
    status: p.status === "published" ? ProductStatus.PUBLISHED : ProductStatus.DRAFT,
    thumbnail: p.thumbnail,
    metadata: { external_id: p.external_id, source: "sync" },
  };
}
