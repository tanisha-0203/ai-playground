export type Mode = 'summarizer' | 'bug-analyzer' | 'code-reviewer' | 'qa';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface SummarizerResponse {
  mainPoint: string;
  keyPoints: string[];
  conclusion: string;
}

export interface BugAnalyzerResponse {
  bugFound: string;
  reason: string;
  fix: string;
  correctedCode: string;
}

export interface CodeReviewerResponse {
  rating: string;
  goodParts: string[];
  improvements: string[];
  suggestion: string;
}

export interface QAResponse {
  answer: string;
}

export type AIResponse =
  | SummarizerResponse
  | BugAnalyzerResponse
  | CodeReviewerResponse
  | QAResponse;