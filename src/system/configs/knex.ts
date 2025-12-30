import knex from "knex";
import { config } from "./config.ts";

const knexConfig = knex({
  client: "pg",
  connection: {
    host: config.database.host,
    port: Number(config.database.port),
    user: config.database.user,
    password: config.database.password,
    database: config.database.databaseName,
    ssl: {
      rejectUnauthorized: false,
    },
  },
});

export default knexConfig;
