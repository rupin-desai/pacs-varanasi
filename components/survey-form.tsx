"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  SURVEY_QUESTIONS,
  SURVEY_SUBTITLE,
  SURVEY_TITLE,
  type SurveyQuestion,
} from "@/lib/survey-data";

type SingleAnswers = Record<string, string>;
type MultiAnswers = Record<string, string[]>;

const OTHER_VALUE = "__other__";

const controlClassName =
  "h-14 w-full rounded-full border-[1.5px] border-[#b6cff2] bg-white px-6 text-[1.05rem] font-medium text-[#17345c] shadow-none placeholder:text-[#36598c] focus-visible:border-[#114fbb] focus-visible:ring-3 focus-visible:ring-[#114fbb]/15";

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[0.98rem] font-medium transition",
        selected
          ? "border-[#114fbb] bg-[#eef5ff] text-[#114fbb] shadow-[0_10px_24px_rgba(17,79,187,0.14)]"
          : "border-[#d5e3f7] bg-white text-[#17345c] hover:border-[#9dc0f0] hover:bg-[#f6faff]",
      ].join(" ")}
    >
      <span
        aria-hidden
        className={[
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
          selected ? "border-[#114fbb] bg-[#114fbb]" : "border-[#b6cff2] bg-white",
        ].join(" ")}
      >
        {selected ? (
          <span className="h-2 w-2 rounded-full bg-white" />
        ) : null}
      </span>
      <span>{children}</span>
    </button>
  );
}

export function SurveyForm() {
  const [step, setStep] = useState<"name" | "survey">("name");
  const [fullName, setFullName] = useState("");

  const [single, setSingle] = useState<SingleAnswers>({});
  const [multi, setMulti] = useState<MultiAnswers>({});
  const [otherText, setOtherText] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const questions = useMemo(() => SURVEY_QUESTIONS as readonly SurveyQuestion[], []);

  function startSurvey(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim()) {
      setErrorMessage("Please enter your name to begin.");
      return;
    }
    setErrorMessage(null);
    setStep("survey");
  }

  function selectSingle(question: SurveyQuestion, value: string) {
    setSingle((current) => ({ ...current, [question.key]: value }));
  }

  function toggleMulti(question: SurveyQuestion, value: string) {
    setMulti((current) => {
      const existing = current[question.key] ?? [];
      const isSelected = existing.includes(value);
      const max = question.maxSelections ?? question.options.length;

      if (isSelected) {
        return {
          ...current,
          [question.key]: existing.filter((v) => v !== value),
        };
      }

      if (existing.length >= max && value !== OTHER_VALUE) {
        return current;
      }

      return { ...current, [question.key]: [...existing, value] };
    });
  }

  function buildAnswer(question: SurveyQuestion): string | string[] {
    const other = otherText[question.key]?.trim() ?? "";

    if (question.type === "single") {
      const value = single[question.key] ?? "";
      if (value === OTHER_VALUE) return other;
      return value;
    }

    const values = multi[question.key] ?? [];
    return values.map((v) => (v === OTHER_VALUE ? other : v)).filter(Boolean);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Client-side completeness check.
    for (const question of questions) {
      const answer = buildAnswer(question);
      const empty = Array.isArray(answer) ? answer.length === 0 : !answer;
      if (empty) {
        setErrorMessage(`Please answer: ${question.title}.`);
        return;
      }
    }

    const answers: Record<string, string | string[]> = {};
    for (const question of questions) {
      answers[question.key] = buildAnswer(question);
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: fullName.trim(), answers }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "Submission failed.");
      }

      setSuccessMessage("Thank you! Your survey response has been recorded.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_24px_60px_rgba(10,71,168,0.12)]">
        <CardContent className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
            ✓
          </div>
          <CardTitle className="text-2xl font-semibold text-[color:var(--color-primary)]">
            Response Recorded
          </CardTitle>
          <p className="max-w-sm text-sm leading-6 text-[color:var(--color-muted-ink)]">
            {successMessage}
          </p>
        </CardContent>
      </Card>
    );
  }

  if (step === "name") {
    return (
      <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_24px_60px_rgba(10,71,168,0.12)]">
        <CardHeader className="space-y-3 pb-0">
          <div className="inline-flex w-fit rounded-full border border-[color:var(--color-border-soft)] bg-[color:var(--color-surface-soft)] px-3 py-1 text-[11px] font-semibold tracking-[0.22em] text-[color:var(--color-primary)] uppercase">
            Post Meeting Survey
          </div>
          <div>
            <CardTitle className="text-3xl font-semibold text-[color:var(--color-primary)]">
              {SURVEY_TITLE}
            </CardTitle>
            <CardDescription className="mt-2 text-sm leading-6 text-[color:var(--color-muted-ink)]">
              Please enter your name to begin the {SURVEY_SUBTITLE.toLowerCase()}.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <form className="space-y-4" onSubmit={startSurvey}>
            <Input
              required
              autoFocus
              className={controlClassName}
              placeholder="Enter Your Name *"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />
            {errorMessage ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                {errorMessage}
              </div>
            ) : null}
            <Button
              className="h-14 w-full rounded-2xl bg-[linear-gradient(135deg,var(--color-primary),#0c59d0)] text-base font-semibold tracking-[0.08em] text-white uppercase shadow-[0_18px_35px_rgba(17,79,187,0.28)] hover:opacity-95"
              type="submit"
            >
              Start Survey
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_24px_60px_rgba(10,71,168,0.12)]">
      <CardHeader className="space-y-2 pb-0">
        <div className="inline-flex w-fit rounded-full border border-[color:var(--color-border-soft)] bg-[color:var(--color-surface-soft)] px-3 py-1 text-[11px] font-semibold tracking-[0.22em] text-[color:var(--color-primary)] uppercase">
          {SURVEY_SUBTITLE}
        </div>
        <CardTitle className="text-2xl font-semibold text-[color:var(--color-primary)]">
          Hello, {fullName.trim()}
        </CardTitle>
        <CardDescription className="text-sm leading-6 text-[color:var(--color-muted-ink)]">
          Please answer all {questions.length} questions below.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form className="space-y-8" onSubmit={handleSubmit}>
          {questions.map((question) => {
            const singleValue = single[question.key] ?? "";
            const multiValues = multi[question.key] ?? [];
            const showOtherInput = question.allowOther
              ? question.type === "single"
                ? singleValue === OTHER_VALUE
                : multiValues.includes(OTHER_VALUE)
              : false;

            return (
              <div key={question.key} className="space-y-3">
                <div>
                  <p className="text-sm font-semibold tracking-[0.16em] text-[color:var(--color-accent-red)] uppercase">
                    Q{question.order}. {question.title}
                  </p>
                  <p className="mt-1 text-[0.98rem] leading-6 text-[#17345c]">
                    {question.prompt}
                  </p>
                </div>

                <div className="space-y-2">
                  {question.options.map((option) => {
                    const selected =
                      question.type === "single"
                        ? singleValue === option
                        : multiValues.includes(option);

                    return (
                      <OptionButton
                        key={option}
                        selected={selected}
                        onClick={() =>
                          question.type === "single"
                            ? selectSingle(question, option)
                            : toggleMulti(question, option)
                        }
                      >
                        {option}
                      </OptionButton>
                    );
                  })}

                  {question.allowOther ? (
                    <OptionButton
                      selected={
                        question.type === "single"
                          ? singleValue === OTHER_VALUE
                          : multiValues.includes(OTHER_VALUE)
                      }
                      onClick={() =>
                        question.type === "single"
                          ? selectSingle(question, OTHER_VALUE)
                          : toggleMulti(question, OTHER_VALUE)
                      }
                    >
                      Other
                    </OptionButton>
                  ) : null}
                </div>

                {showOtherInput ? (
                  <Input
                    className={controlClassName}
                    placeholder="Please specify"
                    value={otherText[question.key] ?? ""}
                    onChange={(event) =>
                      setOtherText((current) => ({
                        ...current,
                        [question.key]: event.target.value,
                      }))
                    }
                  />
                ) : null}
              </div>
            );
          })}

          {errorMessage ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
              {errorMessage}
            </div>
          ) : null}

          <Button
            disabled={submitting}
            className="h-14 w-full rounded-2xl bg-[linear-gradient(135deg,var(--color-primary),#0c59d0)] text-base font-semibold tracking-[0.08em] text-white uppercase shadow-[0_18px_35px_rgba(17,79,187,0.28)] hover:opacity-95"
            type="submit"
          >
            {submitting ? "Submitting..." : "Submit Survey"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
