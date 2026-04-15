import type { ProductSource } from "../types";
import { MockProductSource } from "./mock";
import { OneCProductSource } from "./one-c";

export type SourceKind = "mock" | "1c";

export function resolveProductSource(kind: SourceKind = pickFromEnv()): ProductSource {
  switch (kind) {
    case "mock":
      return new MockProductSource();
    case "1c":
      return new OneCProductSource({
        endpoint: process.env.ONEC_ENDPOINT,
        username: process.env.ONEC_USERNAME,
        password: process.env.ONEC_PASSWORD,
      });
    default:
      throw new Error(`Unknown product source kind: ${kind}`);
  }
}

function pickFromEnv(): SourceKind {
  const v = (process.env.PRODUCT_SOURCE ?? "mock").toLowerCase();
  if (v === "mock" || v === "1c") return v;
  throw new Error(`Invalid PRODUCT_SOURCE="${v}" — expected "mock" or "1c"`);
}

export { MockProductSource, OneCProductSource };
