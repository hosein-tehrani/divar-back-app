const optionController = require("./option.controller");

const router = require("express").Router();

router.post("/", optionController.create);
router.get("/", optionController.find);
router.get("/:id", optionController.findById);
router.get("/by-category/:categoryId", optionController.findByCategory);
router.get("/by-category-slug/:slug", optionController.findByCategorySlug);
router.delete("/:id", optionController.deleteOptionById);

module.exports = {
  OptionRouter: router,
};
