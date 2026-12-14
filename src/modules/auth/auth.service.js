const autoBind = require("auto-bind");
const jwt = require("jsonwebtoken");
const userModel = require("../user/user.model");
const { randomInt } = require("crypto");
const createHttpError = require("http-errors");
const { authMessages } = require("./auth.messages");
class AuthService {
  #model;
  constructor() {
    autoBind(this);
    this.#model = userModel;
  }
  async sendOtp(mobile) {
    const now = new Date().getTime();
    const otp = {
      code: randomInt(10000, 99999),
      expiresIn: now + 1000 * 60 * 2,
    };
    const user = await this.#model.findOne({ mobile });
    console.log({ user });
    if (!user) {
      const newUser = await this.#model.create({ mobile, otp });
      return newUser;
    }
    if (user.otp && user.otp.expiresIn > now)
      throw new createHttpError.BadRequest(authMessages.otpCodeNotExpired);
    user.otp = otp;
    await user.save();
    // return user;
    return otp;
  }
  async checkOtp(mobile, code) {
    const now = new Date().getTime();
    const user = await this.findUserByMobile(mobile);

    if (!user?.otp || user.otp.expiresIn < now)
      throw new createHttpError.Unauthorized(authMessages.otpCodeExpired);
    if (user.otp.code !== code)
      throw new createHttpError.Unauthorized(authMessages.otpCodeUncorrect);
    if (!user.verifiedMobile) {
      user.verifiedMobile = true;
    }
    user.jwt = await this.createJWT({ mobile, id: user._id });
    await user.save();
    return user.jwt;
  }
  async findUserByMobile(mobile) {
    const user = await this.#model.findOne({ mobile });
    if (!user) throw new createHttpError.NotFound(authMessages.userNotFound);
    return user;
  }
  async createJWT(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "1m" });
  }
}
module.exports = new AuthService();
