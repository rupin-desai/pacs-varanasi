import { ObjectId } from "mongodb";

import { getDb } from "@/lib/mongodb";

export const REGISTRATIONS_COLLECTION = "registrations";

export type RegistrationDocument = {
  _id?: ObjectId;
  fullName: string;
  email: string;
  mobile: string;
  speciality: string;
  state: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
};

let indexesPromise: Promise<void> | null = null;

export async function getRegistrationsCollection() {
  const db = await getDb();

  return db.collection<RegistrationDocument>(REGISTRATIONS_COLLECTION);
}

export async function ensureDatabaseIndexes() {
  if (!indexesPromise) {
    indexesPromise = (async () => {
      const registrations = await getRegistrationsCollection();

      await registrations.createIndex(
        { createdAt: -1 },
        { name: "registration_created_at_desc" }
      );
      await registrations.createIndex(
        { email: 1 },
        { name: "registration_email" }
      );
    })();
  }

  return indexesPromise;
}
