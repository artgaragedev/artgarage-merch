import { ExecArgs } from "@medusajs/framework/types";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import {
  createRegionsWorkflow,
  createTaxRegionsWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

export default async function setupMdRegion({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const storeModuleService = container.resolve(Modules.STORE);
  const regionModuleService = container.resolve(Modules.REGION);

  const [store] = await storeModuleService.listStores();

  logger.info("Setting MDL as default store currency (keeping EUR/USD supported)...");
  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        supported_currencies: [
          { currency_code: "mdl", is_default: true },
          { currency_code: "eur" },
          { currency_code: "usd" },
        ],
      },
    },
  });

  const existingMd = await regionModuleService.listRegions({ name: "Moldova" });
  if (existingMd.length) {
    logger.info(`Region "Moldova" already exists (${existingMd[0].id}) — skipping create.`);
  } else {
    logger.info("Creating region: Moldova (MDL)...");
    await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "Moldova",
            currency_code: "mdl",
            countries: ["md"],
            payment_providers: ["pp_system_default"],
          },
        ],
      },
    });
  }

  logger.info("Creating tax region for MD...");
  const { data: taxRegions } = await query.graph({
    entity: "tax_region",
    fields: ["id", "country_code"],
    filters: { country_code: "md" },
  });
  if (taxRegions.length) {
    logger.info("Tax region for MD already exists — skipping.");
  } else {
    await createTaxRegionsWorkflow(container).run({
      input: [{ country_code: "md", provider_id: "tp_system" }],
    });
  }

  logger.info("✔ Moldova region setup complete.");
}
