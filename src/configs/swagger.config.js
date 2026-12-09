const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUI = require("swagger-ui-express");
const swaggerConfig = (app) => {
  const swaggerDocument = swaggerJsDoc({
    definition: {
      openapi: "3.0.1",
      info: {
        title: "divar",
        description: "divar backend express app",
        version: "1.0.0",
      },
    },
    apis: [process.cwd() + "/src/modules/**/*.swagger.js"],
  });
  const swagger = swaggerUI.setup(swaggerDocument, {});
  app.use("/swagger", swaggerUI.serve, swagger);
};
module.exports = swaggerConfig;
