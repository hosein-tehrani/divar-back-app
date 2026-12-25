const cookieConstants = require("../../common/constants/cookie.enum");
const { authMessages } = require("./auth.messages");
const authService = require("./auth.service");
const autoBind = require("auto-bind");
class AuthController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = authService;
  }
  async sendOtp(req, res, next) {
    try {
      const { mobile } = req.body;

      const otp = await this.#service.sendOtp(mobile);

      return res.status(200).json({
        // message: authMessages.sendOtpSuccessfully,
        message: `your otp code is ${otp.code}`, //baraye inke agar front react bood code ro bebine
      });
    } catch (error) {
      next(error);
    }
  }
  async checkOtp(req, res, next) {
    try {
      const { mobile, code } = req.body;

      const jwt = await this.#service.checkOtp(mobile, code);
      return res
        .cookie(cookieConstants.accessToken, jwt, {
          maxAge: 1000 * 60 * 60 * 24,
          httpOnly: true,
          secure: process.env.NOD_ENV === "production",
        })
        .status(200)
        .json({
          message: authMessages.loginSuccessfully,
          access_token: jwt,
        });
    } catch (error) {
      next(error);
    }
  }
  async logout(req, res, next) {
    try {
      return res.clearCookie(cookieConstants.accessToken).status(200).json({
        message: authMessages.logoutSuccessfully,
      });
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new AuthController();
