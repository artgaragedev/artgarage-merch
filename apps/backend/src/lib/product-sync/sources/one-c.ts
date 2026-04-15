import type { ProductSource, SourceProduct } from "../types";

/**
 * 1C / CommerceML source — real implementation pending client access.
 * Expected format: CommerceML XML (import.xml + offers.xml) or OData REST.
 * Once credentials are provided, implement fetchProducts() to:
 *   1. Pull catalog XML/JSON from 1C endpoint
 *   2. Parse to SourceProduct[] (normalize SKU, prices, stock)
 *   3. Return; upstream sync handles upsert into Medusa
 */
export class OneCProductSource implements ProductSource {
  readonly name = "1c";

  constructor(private readonly _config: { endpoint?: string; username?: string; password?: string } = {}) {}

  async fetchProducts(): Promise<SourceProduct[]> {
    throw new Error(
      "OneCProductSource.fetchProducts is not implemented yet — waiting for 1C credentials from client."
    );
  }
}
