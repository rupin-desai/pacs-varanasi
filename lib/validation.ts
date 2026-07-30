import { z } from "zod";

import { SURVEY_QUESTIONS, type SurveyQuestion } from "@/lib/survey-data";

function buildAnswersSchema() {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const question of SURVEY_QUESTIONS as readonly SurveyQuestion[]) {
    const allowed = new Set<string>(question.options);

    if (question.type === "single") {
      shape[question.key] = z
        .string()
        .trim()
        .min(1, `${question.title} is required`)
        .refine(
          (v) => allowed.has(v) || (question.allowOther ? v.length > 0 : false),
          { message: `Select a valid option for ${question.title}` }
        );
    } else {
      const max = question.maxSelections ?? question.options.length;
      shape[question.key] = z
        .array(z.string().trim().min(1))
        .min(1, `Select at least one option for ${question.title}`)
        .max(max, `Select up to ${max} options for ${question.title}`)
        .refine(
          (values) =>
            values.every(
              (v) => allowed.has(v) || (question.allowOther ? v.length > 0 : false)
            ),
          { message: `Select valid options for ${question.title}` }
        );
    }
  }

  return z.object(shape);
}

export const surveyAnswersSchema = buildAnswersSchema();

export const surveyResponseSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(120, "Name is too long"),
  answers: surveyAnswersSchema,
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export function formatZodError(error: z.ZodError) {
  return error.issues.map((issue) => issue.message).join(" ");
}
