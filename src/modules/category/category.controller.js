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
  async remove(req, res, next) {
    try {
      const { id } = req.params;
      await this.#service.remove(id);
      return res.status(200).json({
        message: CategoryMessages.removed,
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
  async findById(req, res, next) {
    try {
      const { id } = req.params;
      console.log({ id });

      const category = await this.#service.checkExistById(id);
      return res.status(200).json(category);
    } catch (error) {
      next(error);
    }
  }
  async findBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const category = await this.#service.checkExistBySlug(slug);
      return res.status(200).json(category);
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new CategoryController();
