import {
  ensureDatabaseIndexes,
  getSurveyResponsesCollection,
  type SurveyResponseDocument,
} from "@/lib/database";
import { SURVEY_QUESTIONS } from "@/lib/survey-data";
import { surveyResponseSchema } from "@/lib/validation";

export async function createSurveyResponse(payload: unknown) {
  await ensureDatabaseIndexes();
  const values = surveyResponseSchema.parse(payload);
  const responses = await getSurveyResponsesCollection();
  const now = new Date();

  await responses.insertOne({
    fullName: values.fullName.trim(),
    answers: values.answers as Record<string, string | string[]>,
    createdAt: now,
    updatedAt: now,
  });

  return { ok: true as const };
}

function formatAnswer(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value.join(", ");
  }

  return value ?? "";
}

export async function getSurveyDashboardData() {
  await ensureDatabaseIndexes();
  const responses = await getSurveyResponsesCollection();

  const [totalResponses, rows] = await Promise.all([
    responses.countDocuments({}),
    responses
      .find({})
      .project<SurveyResponseDocument>({
        _id: 1,
        fullName: 1,
        answers: 1,
        createdAt: 1,
        updatedAt: 1,
      })
      .sort({ createdAt: -1 })
      .toArray(),
  ]);

  return {
    totalResponses,
    questions: SURVEY_QUESTIONS.map((question) => ({
      key: question.key,
      title: question.title,
    })),
    responses: rows.map((row) => ({
      id: row._id?.toString() ?? "",
      fullName: row.fullName,
      createdAt: row.createdAt,
      answers: SURVEY_QUESTIONS.reduce<Record<string, string>>(
        (acc, question) => {
          acc[question.key] = formatAnswer(row.answers?.[question.key]);
          return acc;
        },
        {}
      ),
    })),
  };
}
