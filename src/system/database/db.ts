import knexConfig from "../configs/knex.ts";

export async function connectDatabase(): Promise<void> {
  try {
    await knexConfig.raw("select 1+1 as result");
    console.log("Database is connected");
  } catch (error) {
    console.error("Database connection failed", error);
  }
}

export default knexConfig;
