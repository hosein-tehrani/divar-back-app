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
      await this.#service.sendOtp(mobile);
      return {
        message: authMessages.sendOtpSuccessfully,
      };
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
