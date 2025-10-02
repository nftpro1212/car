import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  telegramId: { type: String, required: true, unique: true },
  username: String,
  isPremium: { type: Boolean, default: false },
  premiumMonth: Date,
  referrals: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
