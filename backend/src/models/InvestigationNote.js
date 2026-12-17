import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, mysteryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mystery', required: true }, content: { type: String, maxlength: 5000, default: '' } }, { timestamps: true });
noteSchema.index({ userId: 1, mysteryId: 1 }, { unique: true });
export default mongoose.model('InvestigationNote', noteSchema);
