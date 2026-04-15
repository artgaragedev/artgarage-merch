import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { ProductSource, SourceProduct } from "../types";

const here = dirname(fileURLToPath(import.meta.url));
const DEFAULT_FIXTURE = resolve(here, "../fixtures/products.json");

export class MockProductSource implements ProductSource {
  readonly name = "mock";

  constructor(private readonly fixturePath: string = DEFAULT_FIXTURE) {}

  async fetchProducts(): Promise<SourceProduct[]> {
    const raw = await readFile(this.fixturePath, "utf8");
    return JSON.parse(raw) as SourceProduct[];
  }
}
