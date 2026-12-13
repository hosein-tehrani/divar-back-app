const authorization = require("../../common/gaurd/authorization.gaurd");
const authController = require("./auth.controller");

const router = require("express").Router();
router.post("/send-otp", authController.sendOtp);
router.post("/check-otp", authController.checkOtp);
router.get("/logout", authorization, authController.logout);
module.exports = {
  AuthRouter: router,
};
