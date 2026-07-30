// First-page image rendered from the Varanasi symposium save-the-date PDF.
export const EVENT_IMAGE_PATH = "/varanasi-page-1.jpg";

export const SURVEY_TITLE = "SARD-ILD National Symposium";
export const SURVEY_SUBTITLE = "Post Meeting Survey";

export type SurveyQuestion = {
  key: string;
  order: number;
  title: string;
  prompt: string;
  type: "single" | "multi";
  options: readonly string[];
  maxSelections?: number;
  allowOther?: boolean;
};

export const SURVEY_QUESTIONS = [
  {
    key: "knowledgeGain",
    order: 1,
    title: "Knowledge Gain",
    prompt:
      "As a result of SARD ILD meeting, how has your understanding of SARD-ILD improved?",
    type: "single",
    options: [
      "Significantly improved",
      "Moderately improved",
      "Slightly improved",
      "No change",
    ],
  },
  {
    key: "practiceChangeIntent",
    order: 2,
    title: "Practice Change Intent",
    prompt:
      "Following this symposium, how likely are you to change your clinical practice in managing SARD-ILD?",
    type: "single",
    options: ["Definitely will", "Likely", "Unsure", "Unlikely", "Definitely not"],
  },
  {
    key: "mostValuableLearning",
    order: 3,
    title: "Most Valuable Learning",
    prompt: "Which session had the greatest impact on your clinical practice?",
    type: "single",
    options: [
      "Early Screening & Diagnosis",
      "HRCT Interpretation",
      "Multidisciplinary Management",
      "Treatment Strategies",
      "Progressive Pulmonary Fibrosis",
      "Case-based Discussion",
      "Panel Discussion",
    ],
  },
  {
    key: "confidenceAfterMeeting",
    order: 4,
    title: "Confidence After Meeting",
    prompt:
      "How confident are you now in identifying patients with SARD-ILD early? (1 = Low, 5 = Highly confident)",
    type: "single",
    options: ["1", "2", "3", "4", "5"],
  },
  {
    key: "remainingEducationalNeed",
    order: 5,
    title: "Remaining Educational Need",
    prompt: "Which area would you like more education on?",
    type: "single",
    options: [
      "Early Screening",
      "HRCT Pattern Recognition",
      "Rheumatology Collaboration",
      "Treatment Selection",
      "Antifibrotic Therapy",
      "Monitoring Disease Progression",
      "Difficult Cases",
    ],
  },
  {
    key: "futureMeetingTopics",
    order: 6,
    title: "Future ILD Meeting Topics",
    prompt:
      "Which topic(s) would you most like to see covered in future ILD scientific meetings? (Select up to 3)",
    type: "multi",
    maxSelections: 3,
    allowOther: true,
    options: [
      "SARD-ILD",
      "Progressive Pulmonary Fibrosis (PPF)",
      "IPF",
      "CTD-ILD",
      "RA-ILD",
      "Systemic Sclerosis-ILD",
      "Myositis-ILD",
      "HRCT Interpretation",
      "MDT Case Discussions",
      "Antifibrotic Therapy",
      "Biomarkers",
      "Difficult Case Discussions",
    ],
  },
  {
    key: "biggestChallenge",
    order: 7,
    title: "Biggest Challenge in Managing SARD-ILD",
    prompt:
      "What is the biggest challenge you face in managing SARD-ILD in your clinical practice? (Select one)",
    type: "single",
    allowOther: true,
    options: [
      "Early diagnosis",
      "Access to HRCT",
      "MDT coordination",
      "Choosing the right therapy",
      "Monitoring disease progression",
      "Patient adherence",
      "Cost/access to treatment",
    ],
  },
] as const satisfies readonly SurveyQuestion[];

export type SurveyQuestionKey = (typeof SURVEY_QUESTIONS)[number]["key"];
