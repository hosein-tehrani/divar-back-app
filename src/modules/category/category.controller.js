const autoBind = require("auto-bind");
const categoryService = require("./category.service");
const CategoryMessages = require("./category.message");

class CategoryController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = categoryService;
  }
  async create(req, res, next) {
    try {
      const { name, icon, parent, slug } = req.body;
      await this.#service.createCat({ name, icon, parent, slug });
      return res.status(201).json({
        message: CategoryMessages.categoryCreated,
      });
    } catch (error) {
      next(error);
    }
  }
  async find(req, res, next) {
    try {
      const categories = await this.#service.find();
      return res.status(200).json(categories);
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new CategoryController();
