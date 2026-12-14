const { AuthRouter } = require("../modules/auth/auth.routes");
const { categoryRouter } = require("../modules/category/category.route");
const { OptionRouter } = require("../modules/option/option.route");
const { userRouter } = require("../modules/user/user.routes");

const appRouter = require("express").Router();
appRouter.use("/auth", AuthRouter);
appRouter.use("/user", userRouter);
appRouter.use("/category", categoryRouter);
appRouter.use("/option", OptionRouter);
module.exports = appRouter;
