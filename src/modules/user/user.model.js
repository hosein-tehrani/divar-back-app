const { default: mongoose } = require("mongoose");
const otpSchema = new mongoose.Schema({
  code: { type: String, required: false, default: undefined },
  expiresIn: { type: Number, required: false, default: 0 },
});
const UserSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: false },
    mobile: { type: String, required: true, unique: true },
    otp: { type: otpSchema },
    jwt: { type: String },
    verifiedMobile: { type: Boolean, required: true, default: false },
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("User", UserSchema);
module.exports = userModel;
