const dotenv = require("dotenv");
const express = require("express");
const swaggerConfig = require("./src/configs/swagger.config");
dotenv.config();
async function main() {
  const port = process.env.PORT;
  const app = express();
  require("./src/configs/mongoose.config");
  swaggerConfig(app);
  app.listen(port, () => {
    console.log(`server: http://localhost:${port}`);
  });
}
main();
