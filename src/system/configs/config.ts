import dotenv from "dotenv";

dotenv.config();

export const config = {
  client: "postgresql",
  database: {
    host: process.env.DATABASE_HOST,
    port: process.env.DATABASE_PORT,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PW,
    databaseName: process.env.DATABASE_NAME,
  },
  secret: {
    secretKey: process.env.SECRET_KEY,
  },

  cors: {
    origin: process.env.CORS_ORIGIN,
  },

  azureConfig: {
    connectionString: process.env.CONNECTION_STRING,
  },
};
