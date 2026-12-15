const autoBind = require("auto-bind");
const slugify = require("slugify");
const optionModel = require("./option.model");
const categoryModel = require("../category/category.model");
const OptionMessages = require("./option.message");
const CategoryMessages = require("../category/category.message");
const createHttpError = require("http-errors");

class OptionService {
  #model;
  #categoryModel;
  constructor() {
    autoBind(this);
    this.#model = optionModel;
    this.#categoryModel = categoryModel;
  }
  async createOption(optionDto) {
    const category = await this.checkCategoryExistById(optionDto.category);
    optionDto.key = slugify(optionDto.key, {
      trim: true,
      lower: true,
      replacement: "_",
    });
    await this.checkExistInCategory(optionDto.key, optionDto.category);
    if (optionDto?.list && typeof optionDto.list === "string") {
      optionDto.list = optionDto.list.split(",");
    } else if (!Array.isArray(optionDto?.list)) {
      optionDto.list = [];
    }
    const option = await this.#model.create(optionDto);
    return option;
  }
  async find() {
    const options = this.#model
      .find({}, { __v: 0 }, { _id: -1 })
      .populate({ path: "category", select: { name: 1, slug: 1 } });
    return options;
  }
  async findById(id) {
    const option = await this.#model
      .findById(id, { __v: 0 })
      .populate({ path: "category", select: { name: 1, slug: 1 } });
    if (!option) throw new createHttpError.NotFound(OptionMessages.notFound);
    return option;
  }
  async findByCategoryId(category) {
    await this.checkCategoryExistById(category);
    const options = await this.#model
      .find({ category }, { __v: 0 })
      .populate({ path: "category", select: { name: 1, slug: 1 } });
    return options;
  }
  async findByCategorySlug(slug) {
    const options = await this.#model.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: "$category",
      },
      {
        $addFields: {
          categorySlug: "$category.slug",
        },
      },
      {
        $project: {
          "category._id": 0,
          "category.parent": 0,
          "category.parents": 0,
          "category.slug": 0,
          __v: 0,
        },
      },
      {
        $match: {
          categorySlug: slug,
        },
      },
    ]);
    return options;
  }
  async checkExistInCategory(key, category) {
    const option = await this.#model.findOne({ category, key });
    if (option)
      throw new createHttpError.Conflict(OptionMessages.alreadyExistInCategory);
    return null;
  }
  async checkCategoryExistById(id) {
    const category = await this.#categoryModel.findById(id);
    console.log({ id, category });

    if (!category)
      throw new createHttpError.NotFound(CategoryMessages.notFound);
    return category;
  }

  async deleteOptionById(id) {
    await this.findById(id);
    return await this.#model.deleteOne({ _id: id });
  }
}

module.exports = new OptionService();
