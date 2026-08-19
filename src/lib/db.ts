import path from "path";
import { Orm } from "./orm";

const dbPath = path.join(process.cwd(), "prisma", "dev.db");

const globalForDb = globalThis as unknown as { nsiOrm?: Orm };

export const db = globalForDb.nsiOrm ?? new Orm(dbPath);

if (process.env.NODE_ENV !== "production") globalForDb.nsiOrm = db;
