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
      console.log(req);

      await this.#service.sendOtp(mobile);
      return res.status(200).json({
        message: authMessages.sendOtpSuccessfully,
      });
    } catch (error) {
      next(error);
    }
  }
  async checkOtp(req, res, next) {
    try {
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new AuthController();
