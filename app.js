const dotenv = require("dotenv");
const express = require("express");
const swaggerConfig = require("./src/configs/swagger.config");
const appRouter = require("./src/routes");
const notFoundHandler = require("./src/common/not-found.handler");
const allExceptionHandler = require("./src/common/all-exceptions");
dotenv.config();
async function main() {
  const port = process.env.PORT;
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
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
