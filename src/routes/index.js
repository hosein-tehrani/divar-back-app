const { AuthRouter } = require("../modules/auth/auth.routes");
const { categoryRouter } = require("../modules/category/category.route");
const { OptionRouter } = require("../modules/option/option.route");
const { postRouter } = require("../modules/post/post.route");
const { userRouter } = require("../modules/user/user.routes");

const appRouter = require("express").Router();
appRouter.use("/auth", AuthRouter);
appRouter.use("/user", userRouter);
appRouter.use("/post", postRouter);
appRouter.use("/category", categoryRouter);
appRouter.use("/option", OptionRouter);
appRouter.get("/", (req, res) => {
  res.locals.layout = "./layouts/website/main.ejs";
  res.render("./pages/home/index.ejs");
});
appRouter.get("/panel", (req, res) => {
  res.render("./pages/panel/dashboard.ejs");
});
appRouter.get("/auth/login", (req, res) => {
  res.locals.layout = "./layouts/auth/main.ejs";
  res.render("./pages/auth/login.ejs");
});
module.exports = appRouter;
