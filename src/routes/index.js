const { AuthRouter } = require("../modules/auth/auth.routes");

const appRouter = require("express").Router();
appRouter.use("/auth", AuthRouter);
module.exports = appRouter;
