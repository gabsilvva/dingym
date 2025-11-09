import fastify from "fastify";
import { db } from "./database.ts";

const app = fastify();

app.get("/hello", async (req, res) => {
  const tables = await db("sqlite_schema").select("*");
  console.log(tables);
});

app.listen({ port: 3000 }).then(() => console.log("Running on port 3000"));
