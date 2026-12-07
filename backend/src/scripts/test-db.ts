import { prisma } from "../config/database.js";

async function main(): Promise<void> {
  try {
    const result = await prisma.$queryRaw<
      Array<{
        version: string;
        database_name: string;
        connected_user: string;
      }>
    >`
      SELECT
        VERSION() AS version,
        DATABASE() AS database_name,
        CURRENT_USER() AS connected_user
    `;

    console.log("Database connection successful!");
    console.table(result);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Database connection failed:", error);
  process.exitCode = 1;
});
