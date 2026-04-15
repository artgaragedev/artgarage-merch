import type { ExecArgs } from "@medusajs/framework/types";
import { resolveProductSource, syncProducts } from "../lib/product-sync";

export default async function run({ container }: ExecArgs) {
  const source = resolveProductSource();
  const report = await syncProducts(container, source);
  if (report.errors.length) {
    process.exitCode = 1;
  }
}
