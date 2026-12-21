const categoryController = require("./category.controller");

const router = require("express").Router();

router.post("/", categoryController.create);
router.get("/", categoryController.find);
router.get("/:id", categoryController.findById);
router.get("/findBySlug/:slug", categoryController.findBySlug);
router.delete("/:id", categoryController.remove);

module.exports = {
  categoryRouter: router,
};
