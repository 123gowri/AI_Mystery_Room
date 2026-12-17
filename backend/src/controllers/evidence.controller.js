import Mystery from '../models/Mystery.js';
import { ApiError, success } from '../utils/apiResponse.js';

export async function list(req, res) { const mystery = await Mystery.findOne({ _id: req.params.id, userId: req.user._id }).select('evidence'); if (!mystery) throw new ApiError(404, 'This mystery was not found.', 'MYSTERY_NOT_FOUND'); return success(res, { evidence: mystery.evidence }); }
export async function getOne(req, res) { const mystery = await Mystery.findOne({ _id: req.params.id, userId: req.user._id }).select('evidence'); if (!mystery) throw new ApiError(404, 'This mystery was not found.', 'MYSTERY_NOT_FOUND'); const evidence = mystery.evidence.find((item) => item.evidenceId === req.params.evidenceId); if (!evidence) throw new ApiError(404, 'This evidence was not found.', 'EVIDENCE_NOT_FOUND'); return success(res, { evidence }); }
