export type ContentStatus = "not_started" | "draft" | "review" | "approved";

export interface OfficialTopic {
  id: string;
  number: number;
  title: string;
  status?: ContentStatus;
  isWeak?: boolean;
  accuracy?: number;
}

export interface CompetencyArea {
  id: string;
  name: string;
  weightagePercent: number;
  topicCount: number;
  topics: OfficialTopic[];
}

export interface NSCTOfficialSyllabus {
  schemaVersion: string;
  title: string;
  sourceType: string;
  verifiedAt: string;
  source: {
    organization: string;
    documentTitle: string;
    annexure: string;
    officialWebPage: string;
    officialPdf: string;
    notes: string;
  };
  summary: {
    competencyAreaCount: number;
    officialTopicCount: number;
    totalWeightagePercent: number;
  };
  competencyAreas: CompetencyArea[];
  packagePurpose: string;
}

export interface PracticeQuestion {
  id: string;
  type: "mcq";
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface ReferenceItem {
  title: string;
  url: string;
  publisher?: string;
  relevance?: string;
}

export interface LessonContent {
  simpleExplanation: string;
  keyConcepts: string[];
  workedExample?: {
    scenario: string;
    codeSnippet?: string;
    explanation: string;
  };
  commonMistakes: string[];
  quickRevision: string[];
}

export interface LearningModule {
  id: string; // matches official topic id
  competencyAreaId: string;
  officialTopicTitle: string;
  contentType: "nsct_pulse_supplementary";
  status: ContentStatus;
  contentOwnership: "NSCT Pulse";
  learningObjectives: string[];
  lesson: LessonContent;
  practice: {
    questions: PracticeQuestion[];
  };
  references: ReferenceItem[];
  scopeNotes: string[];
}
