const autoBind = require("auto-bind");
const optionService = require("./option.service");
const OptionMessages = require("./option.message");

class OptionController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = optionService;
  }
  async create(req, res, next) {
    try {
      const { title, key, guide, type, list, category, required } = req.body;
      await this.#service.createOption({
        title,
        key,
        guide,
        type,
        list,
        category,
        required,
      });
      res.status(201).json({
        message: OptionMessages.OptionCreated,
      });
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const { title, key, guide, type, list, category, required } = req.body;
      const { id } = req.params;
      await this.#service.updateOption(id,{
        title,
        key,
        guide,
        type,
        list,
        category,
        required,
      });
      res.status(200).json({
        message: OptionMessages.OptionUpdated,
      });
    } catch (error) {
      next(error);
    }
  }
  async find(req, res, next) {
    try {
      const options = await this.#service.find();
      res.status(200).json(options);
    } catch (error) {
      next(error);
    }
  }
  async findById(req, res, next) {
    try {
      const { id } = req.params;
      const option = await this.#service.findById(id);
      res.status(200).json(option);
    } catch (error) {
      next(error);
    }
  }
  async findByCategory(req, res, next) {
    try {
      const { categoryId } = req.params;
      const options = await this.#service.findByCategoryId(categoryId);
      res.status(200).json(options);
    } catch (error) {
      next(error);
    }
  }
  async findByCategorySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const options = await this.#service.findByCategorySlug(slug);
      res.status(200).json(options);
    } catch (error) {
      next(error);
    }
  }
  async deleteOptionById(req, res, next) {
    try {
      const { id } = req.params;
      await this.#service.deleteOptionById(id);
      res.status(201).json({
        message: OptionMessages.optionDeleted,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OptionController();
