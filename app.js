const dotenv = require("dotenv");
const path = require("path");
const express = require("express");
const swaggerConfig = require("./src/configs/swagger.config");
const appRouter = require("./src/routes");
const notFoundHandler = require("./src/common/not-found.handler");
const allExceptionHandler = require("./src/common/all-exceptions");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const expressEjsLayouts = require("express-ejs-layouts");
const moment = require("jalali-moment");
const methodOverride = require("method-override");
dotenv.config();
async function main() {
  const port = process.env.PORT;
  const app = express();
  //app configs
  app.use(
    cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      credentials: true,
    }),
  );
  app.use(express.static("public"));
  app.use(
    "/vendor/sweetalert2",
    express.static(path.join(__dirname, "node_modules/sweetalert2/dist")),
  );
  app.use(expressEjsLayouts);
  app.use(methodOverride("_method"));
  app.set("view engine", "ejs");
  app.set("layout", "./layouts/panel/main.ejs");
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  //package setups
  app.use(cookieParser(process.env.COOKIE_SECRET_KEY));
  app.locals.moment = moment; // jalali moment
  //mongoose config
  require("./src/configs/mongoose.config");

  //swagger setup
  swaggerConfig(app);
  // routes
  app.use(appRouter);
  //error handlers
  notFoundHandler(app);
  allExceptionHandler(app);
  app.listen(port, () => {
    console.log(`server: http://localhost:${port}`);
  });
}
main();
