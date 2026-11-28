export const ASSISTANT_HISTORY_LIMIT = 3;
export const ASSISTANT_QUESTION_LIMIT = 800;
export const ASSISTANT_ANSWER_LIMIT = 1600;

export type AssistantExchange = {
  question: string;
  answer: string;
};

export function isContextualQuestion(question: string) {
  return /\b(?:it|that|they|those|them|this|these|the first|the second|the other)\b/i.test(question)
    || /^(?:and\b|what about\b|how long\b|how much\b|what next\b)/i.test(question.trim())
    || /^(?:pricing|costs?|budget|timeline|next steps|examples|training|support)[?.! ]*$/i.test(question.trim());
}
