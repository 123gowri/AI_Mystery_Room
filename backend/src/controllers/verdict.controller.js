import Mystery from '../models/Mystery.js';
import Verdict from '../models/Verdict.js';
import { evaluateReasoning } from '../services/evaluation.service.js';
import { ApiError, success } from '../utils/apiResponse.js';

const report = (verdict, mystery) => ({ isCorrect: verdict.isCorrect, selectedSuspectId: verdict.selectedSuspectId, reasoning: verdict.reasoning, reasoningScore: verdict.reasoningScore, logicScore: verdict.logicScore, finalScore: verdict.finalScore, explanation: verdict.AIExplanation, culpritId: mystery.solution.culpritId, motive: mystery.solution.motive, incidentExplanation: mystery.solution.incidentExplanation, actualTimeline: mystery.solution.actualTimeline, evidenceReasoning: mystery.solution.evidenceReasoning, redHerringExplanation: mystery.solution.redHerringExplanation });
export async function submit(req, res) {
  const mystery = await Mystery.findOne({ _id: req.params.id, userId: req.user._id }).select('+solution');
  if (!mystery) throw new ApiError(404, 'This mystery was not found.', 'MYSTERY_NOT_FOUND');
  if (!mystery.suspects.some((suspect) => suspect.suspectId === req.body.selectedSuspectId)) throw new ApiError(400, 'Choose a suspect from this case.', 'INVALID_SUSPECT');
  if (await Verdict.exists({ mysteryId: mystery._id, userId: req.user._id })) throw new ApiError(409, 'A verdict has already been submitted for this case.', 'VERDICT_ALREADY_SUBMITTED');
  const isCorrect = req.body.selectedSuspectId === mystery.solution.culpritId;
  const evaluation = await evaluateReasoning({ mystery, selectedSuspectId: req.body.selectedSuspectId, reasoning: req.body.reasoning, isCorrect });
  const finalScore = (isCorrect ? 60 : 0) + evaluation.reasoningScore + evaluation.logicScore;
  let verdict;
  try { verdict = await Verdict.create({ userId: req.user._id, mysteryId: mystery._id, selectedSuspectId: req.body.selectedSuspectId, reasoning: req.body.reasoning, isCorrect, reasoningScore: evaluation.reasoningScore, logicScore: evaluation.logicScore, finalScore, AIExplanation: evaluation.explanation, evaluation }); }
  catch (error) { if (error.code === 11000) throw new ApiError(409, 'A verdict has already been submitted for this case.', 'VERDICT_ALREADY_SUBMITTED'); throw error; }
  mystery.status = 'completed'; await mystery.save();
  return success(res, { result: report(verdict, mystery) }, 'Verdict evaluated.');
}
export async function getResult(req, res) { const verdict = await Verdict.findOne({ mysteryId: req.params.id, userId: req.user._id }); if (!verdict) throw new ApiError(403, 'Submit your final verdict to unseal the solution.', 'SOLUTION_SEALED'); const mystery = await Mystery.findOne({ _id: req.params.id, userId: req.user._id }).select('+solution'); if (!mystery) throw new ApiError(404, 'This mystery was not found.', 'MYSTERY_NOT_FOUND'); return success(res, { result: report(verdict, mystery) }); }
