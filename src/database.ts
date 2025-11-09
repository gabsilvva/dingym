import { knex, Knex } from "knex";

export const config: Knex.Config = {
  client: "better-sqlite3",
  connection: {
    filename: "./database.sqlite",
  },
  useNullAsDefault: true,
  migrations: {
    
  }
};
export const db = knex(config);
