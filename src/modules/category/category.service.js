const autoBind = require("auto-bind");
const slugify = require("slugify");
const categoryModel = require("./category.model");
const createHttpError = require("http-errors");
const CategoryMessages = require("./category.message");
const { isValidObjectId, Types } = require("mongoose");
const optionModel = require("../option/option.model");

class CategoryService {
  #model;
  #optionModel;
  constructor() {
    autoBind(this);
    this.#model = categoryModel;
    this.#optionModel = optionModel;
  }
  async createCat(payload) {
    if (payload?.parent && isValidObjectId(payload.parent)) {
      const existCategory = await this.checkExistById(payload.parent);
      payload.parent = existCategory._id;
      payload.parents = [
        ...new Set(
          [existCategory._id.toString()]
            .concat(existCategory.parents.map((id) => id.toString()))
            .map((id) => new Types.ObjectId(id)),
        ),
      ];
    }
    if (payload?.slug) {
      payload.slug = slugify(payload.slug);
      await this.alreadyExistBySlug(payload.slug);
    } else {
      payload.slug = slugify(payload.name);
    }
    const cat = await this.#model.create(payload);
    return cat;
  }
  async find() {
    const categories = await this.#model.find({ parent: { $exists: false } });
    return categories;
  }
  async remove(id) {
    await this.checkExistById(id);
    await this.#optionModel.deleteMany({ category: id });
    await this.#model.deleteOne({ _id: id });
    return true;
  }
  async checkExistById(id) {
    const category = await this.#model.findById(id);
    if (!category)
      throw new createHttpError.NotFound(CategoryMessages.notFound);
    return category;
  }
  async checkExistBySlug(slug) {
    const category = await this.#model.findOne({ slug });
    console.log({ category });

    if (!category)
      throw new createHttpError.NotFound(CategoryMessages.notFound);
    return category;
  }
  async alreadyExistBySlug(slug) {
    const category = await this.#model.findOne({ slug });
    if (category)
      throw new createHttpError.Conflict(CategoryMessages.alreadyExistBySlug);
    return null;
  }
}
module.exports = new CategoryService();
