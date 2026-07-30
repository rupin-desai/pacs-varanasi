import { MongoClient } from "mongodb";

import { getMongoConfig } from "@/lib/config";

declare global {
  var __mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getMongoClient() {
  if (!global.__mongoClientPromise) {
    const { uri } = getMongoConfig();
    const client = new MongoClient(uri);
    global.__mongoClientPromise = client.connect();
  }

  return global.__mongoClientPromise;
}

export async function getDb() {
  const client = await getMongoClient();
  const { dbName } = getMongoConfig();

  return client.db(dbName);
}
