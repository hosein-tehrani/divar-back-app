
const { AuthRouter } = require("../modules/auth/auth.routes");
const { userRouter } = require("../modules/user/user.routes");

const appRouter = require("express").Router();
appRouter.use("/auth", AuthRouter);
appRouter.use("/user", userRouter);
module.exports = appRouter;
