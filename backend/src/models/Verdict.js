import mongoose from 'mongoose';

const verdictSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, mysteryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mystery', required: true }, selectedSuspectId: { type: String, required: true }, reasoning: { type: String, required: true }, isCorrect: { type: Boolean, required: true }, reasoningScore: { type: Number, default: 0 }, logicScore: { type: Number, default: 0 }, finalScore: { type: Number, required: true }, AIExplanation: { type: String, default: '' }, evaluation: mongoose.Schema.Types.Mixed, submittedAt: { type: Date, default: Date.now } }, { timestamps: true });
verdictSchema.index({ userId: 1, mysteryId: 1 }, { unique: true });
export default mongoose.model('Verdict', verdictSchema);
