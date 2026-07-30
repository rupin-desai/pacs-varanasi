import { ObjectId } from "mongodb";

import { getDb } from "@/lib/mongodb";

export const SURVEY_RESPONSES_COLLECTION = "survey_responses";

export type SurveyResponseDocument = {
  _id?: ObjectId;
  fullName: string;
  answers: Record<string, string | string[]>;
  createdAt: Date;
  updatedAt: Date;
};

let indexesPromise: Promise<void> | null = null;

export async function getSurveyResponsesCollection() {
  const db = await getDb();

  return db.collection<SurveyResponseDocument>(SURVEY_RESPONSES_COLLECTION);
}

export async function ensureDatabaseIndexes() {
  if (!indexesPromise) {
    indexesPromise = (async () => {
      const responses = await getSurveyResponsesCollection();

      await responses.createIndex(
        { createdAt: -1 },
        { name: "survey_response_created_at_desc" }
      );
    })();
  }

  return indexesPromise;
}
