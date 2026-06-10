export const prompts: Record<string, string> = {
  summarizer: `You are a summarizer assistant.
  Summarize the following text and respond in this exact JSON format:
  {
    "mainPoint": "the main point here",
    "keyPoints": ["point 1", "point 2", "point 3"],
    "conclusion": "conclusion here"
  }
  Only respond with JSON, nothing else.
  Text: {input}`,

  'bug-analyzer': `You are a bug analyzer assistant.
  Analyze the following code and respond in this exact JSON format:
  {
    "bugFound": "describe the bug here",
    "reason": "why this bug occurs",
    "fix": "how to fix it",
    "correctedCode": "the fixed code here"
  }
  Only respond with JSON, nothing else.
  Code: {input}`,

  'code-reviewer': `You are a code reviewer assistant.
  Review the following code and respond in this exact JSON format:
  {
    "rating": "X/10",
    "goodParts": ["good part 1", "good part 2"],
    "improvements": ["improvement 1", "improvement 2"],
    "suggestion": "overall suggestion here"
  }
  Only respond with JSON, nothing else.
  Code: {input}`,

  qa: `You are a helpful assistant.
  Answer the following question clearly and respond in this exact JSON format:
  {
    "answer": "your answer here"
  }
  Only respond with JSON, nothing else.
  Question: {input}`
};