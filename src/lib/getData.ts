import fs from "fs";
import path from "path";
import { DataUser } from "../types/data-types";

export async function getData(): Promise<DataUser> {
  const filePath = path.join(process.cwd(), "public", "data", "my-data.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const dataParse: DataUser = JSON.parse(jsonData);

  return dataParse;
}
