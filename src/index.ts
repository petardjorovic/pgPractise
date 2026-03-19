import "dotenv/config";
import express, { Request, Response } from "express";
import apiRouter from "./routes";
// import {
//   createCarsTable,
//   createPersonsTable,
//   createUsersTable,
// } from "./concepts/basic-queries";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

// async function testBasicQueries() {
//   try {
//     await createUsersTable();
//     await createCarsTable();
//     await createPersonsTable();
//   } catch (error) {
//     console.error(`Error occurred while creating tables: ${error}`);
//   }
// }

// testBasicQueries();

app.get("/health", (req: Request, res: Response) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});

app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
