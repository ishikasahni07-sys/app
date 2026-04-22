import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  mobile: String,
  gender: String,
  state: String,
  pincode: String,

  isVerified: { type: Boolean, default: false },

  otp: String,
  otpExpiry: Date,

  resetOTP: String,
  resetOTPExpiry: Date,

}, { timestamps: true });

export default mongoose.model("User", userSchema);