const authorization = require("../../common/gaurd/authorization.gaurd");
const userController = require("./user.controller");

const router = require("express").Router();
router.get("/whoami", authorization, userController.whoami);
module.exports = {
  userRouter: router,
};
