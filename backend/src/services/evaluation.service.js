import { generateJson } from './gemini.service.js';

export async function evaluateReasoning({ mystery, selectedSuspectId, reasoning, isCorrect }) {
  try {
    const result = await generateJson(`Evaluate this detective's reasoning. Return JSON with numeric reasoningScore from 0 to 30, logicScore from 0 to 10, and explanation string of 2-4 sentences. Do not decide culprit correctness; it is already ${isCorrect}. Consider the evidence connections and quality of argument.\nCase solution: ${mystery.solution.evaluationGuide}\nEvidence: ${JSON.stringify(mystery.evidence)}\nSelected suspect: ${selectedSuspectId}\nReasoning: ${reasoning}`);
    const reasoningScore = Math.max(0, Math.min(30, Math.round(Number(result.reasoningScore) || 0)));
    const logicScore = Math.max(0, Math.min(10, Math.round(Number(result.logicScore) || 0)));
    return { reasoningScore, logicScore, explanation: String(result.explanation || 'Your reasoning has been reviewed against the evidence.') };
  } catch (error) {
    if (error.status === 503) throw error;
    return { reasoningScore: 0, logicScore: 0, explanation: 'Your culprit selection has been verified. A reasoning score could not be generated this time.' };
  }
}
