import mongoose from 'mongoose';

const loyaltyCardSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true,
    unique: true,
  },
  visitCount: {
    type: Number,
    default: 0,
  },
  rewardEvery: {
    type: Number,
    default: 5,
  },
  totalRewards: {
    type: Number,
    default: 0,
  },
  lastVisit: {
    type: Date,
  },
}, { timestamps: true });

const LoyaltyCard = mongoose.model('LoyaltyCard', loyaltyCardSchema);
export default LoyaltyCard;
