export type SourceCurrency = "mdl" | "eur" | "usd";

export type SourcePrice = {
  currency_code: SourceCurrency;
  amount: number;
};

export type SourceVariant = {
  sku: string;
  title: string;
  prices: SourcePrice[];
  stock?: number;
  barcode?: string;
  weight?: number;
  options?: Record<string, string>;
};

export type SourceProduct = {
  external_id: string;
  handle: string;
  title: string;
  subtitle?: string;
  description?: string;
  status: "published" | "draft";
  category?: string;
  tags?: string[];
  images?: string[];
  thumbnail?: string;
  options?: Array<{ title: string; values: string[] }>;
  variants: SourceVariant[];
};

export interface ProductSource {
  readonly name: string;
  fetchProducts(): Promise<SourceProduct[]>;
}

export type SyncReport = {
  source: string;
  fetched: number;
  created: number;
  updated: number;
  skipped: number;
  errors: Array<{ external_id: string; message: string }>;
  durationMs: number;
};
