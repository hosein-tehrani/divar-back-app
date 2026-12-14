const dotenv = require("dotenv");
const express = require("express");
const swaggerConfig = require("./src/configs/swagger.config");
const appRouter = require("./src/routes");
const notFoundHandler = require("./src/common/not-found.handler");
const allExceptionHandler = require("./src/common/all-exceptions");
const cookieParser = require("cookie-parser");
const cors = require("cors");
dotenv.config();
async function main() {
  const port = process.env.PORT;
  const app = express();
  app.use(
    cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser(process.env.COOKIE_SECRET_KEY));
  require("./src/configs/mongoose.config");
  app.use(appRouter);
  swaggerConfig(app);
  notFoundHandler(app)
  allExceptionHandler(app);
  app.listen(port, () => {
    console.log(`server: http://localhost:${port}`);
  });
}
main();
