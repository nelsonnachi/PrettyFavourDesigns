import { neon } from "@neondatabase/serverless";

const production = neon(process.env.PRODUCTION_DATABASE_URL);
const recovery = neon(process.env.RECOVERY_DATABASE_URL);

async function main() {
  if (!process.env.PRODUCTION_DATABASE_URL || !process.env.RECOVERY_DATABASE_URL) {
    throw new Error("Database connection strings are missing.");
  }

  console.log("Checking recovery data...");

  const categories = await recovery`
    SELECT id, name, slug, description, position,
           is_active, created_at, updated_at
    FROM categories
    ORDER BY position, name
  `;

  const colors = await recovery`
    SELECT id, name, hex_code, is_active, created_at
    FROM colors
    ORDER BY name
  `;

  console.log("Recovered categories:", categories.length);
  console.log("Recovered colors:", colors.length);

  if (categories.length !== 8 || colors.length !== 10) {
    throw new Error("Recovery record counts do not match. Transfer cancelled.");
  }

  const productionCategories = await production`
    SELECT COUNT(*)::int AS total FROM categories
  `;

  const productionColors = await production`
    SELECT COUNT(*)::int AS total FROM colors
  `;

  if (
    Number(productionCategories[0].total) !== 0 ||
    Number(productionColors[0].total) !== 0
  ) {
    throw new Error("Production categories or colors are no longer empty. Transfer cancelled.");
  }

  console.log("Production is empty. Starting transfer...");

  await production`
    INSERT INTO categories (
      id, name, slug, description, position,
      is_active, created_at, updated_at
    )
    SELECT
      id, name, slug, description, position,
      is_active, created_at, updated_at
    FROM jsonb_to_recordset(${JSON.stringify(categories)}::jsonb)
    AS x(
      id uuid,
      name text,
      slug text,
      description text,
      position integer,
      is_active boolean,
      created_at timestamptz,
      updated_at timestamptz
    )
  `;

  console.log("Categories restored.");

  await production`
    INSERT INTO colors (
      id, name, hex_code, is_active, created_at
    )
    SELECT
      id, name, hex_code, is_active, created_at
    FROM jsonb_to_recordset(${JSON.stringify(colors)}::jsonb)
    AS x(
      id uuid,
      name text,
      hex_code text,
      is_active boolean,
      created_at timestamptz
    )
  `;

  console.log("Colors restored.");

  const finalCategories = await production`
    SELECT COUNT(*)::int AS total FROM categories
  `;

  const finalColors = await production`
    SELECT COUNT(*)::int AS total FROM colors
  `;

  console.log("\nTRANSFER COMPLETE");
  console.log("Production categories:", finalCategories[0].total);
  console.log("Production colors:", finalColors[0].total);
}

main().catch((error) => {
  console.error("TRANSFER FAILED:", error.message);
  process.exitCode = 1;
});
