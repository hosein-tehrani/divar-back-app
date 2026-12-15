const { AuthRouter } = require("../modules/auth/auth.routes");
const { categoryRouter } = require("../modules/category/category.route");
const { OptionRouter } = require("../modules/option/option.route");
const { userRouter } = require("../modules/user/user.routes");

const appRouter = require("express").Router();
appRouter.use("/auth", AuthRouter);
appRouter.use("/user", userRouter);
appRouter.use("/category", categoryRouter);
appRouter.use("/option", OptionRouter);
appRouter.use("/", (req, res) => {
  res.render("./pages/index.ejs");
});
module.exports = appRouter;
