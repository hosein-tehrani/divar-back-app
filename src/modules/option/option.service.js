const autoBind = require("auto-bind");
const slugify = require("slugify");
const optionModel = require("./option.model");
const OptionMessages = require("./option.message");
const createHttpError = require("http-errors");
const { isTrue } = require("../../common/utils/functions");
const { isFalse } = require("../../common/utils/functions");
const categoryService = require("../category/category.service");
const { isValidObjectId } = require("mongoose");

class OptionService {
  #model;
  #categoryService;
  constructor() {
    autoBind(this);
    this.#model = optionModel;
    this.#categoryService = categoryService;
  }
  async createOption(optionDto) {
    const category = await this.#categoryService.checkExistById(
      optionDto.category,
    );
    optionDto.category = category._id;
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
    if (isTrue(optionDto.required)) optionDto.required = true;
    if (isFalse(optionDto.required)) optionDto.required = false;
    const option = await this.#model.create(optionDto);
    return option;
  }
  async updateOption(id, optionDto) {
    const existOption = await this.checkExistById(id);
    if (optionDto.category && isValidObjectId(optionDto.category)) {
      const category = await this.#categoryService.checkExistById(
        optionDto.category,
      );
      category
        ? (optionDto.category = category._id)
        : delete optionDto.category;
    } else {
      delete optionDto.category;
    }
    if (optionDto.key) {
      optionDto.key = slugify(optionDto.key, {
        trim: true,
        lower: true,
        replacement: "_",
      });
      let categoryId = existOption.category;
      if (optionDto.category) categoryId = optionDto.category;
      await this.checkExistInCategory(optionDto.key, categoryId);
    }
    if (optionDto.list !== undefined) {
      if (typeof optionDto.list === "string") {
        optionDto.list = optionDto.list ? optionDto.list.split(",") : [];
      } else if (!Array.isArray(optionDto?.list)) {
        delete optionDto.list;
      }
    }
    if (optionDto?.required && isTrue(optionDto.required))
      optionDto.required = true;
    else if (optionDto?.required && isFalse(optionDto.required))
      optionDto.required = false;
    else delete optionDto.required;
    console.log("optionDto:", optionDto);
    console.log("list:", optionDto.list);
    console.log("isArray:", Array.isArray(optionDto.list));
    return await this.#model.updateOne({ _id: id }, { $set: optionDto });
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
    await this.#categoryService.checkExistById(category);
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
  async checkExistById(id) {
    const option = await this.#model.findById(id);
    if (!option) throw new createHttpError.NotFound(OptionMessages.notFound);
    return option;
  }

  async deleteOptionById(id) {
    await this.checkExistById(id);
    return await this.#model.deleteOne({ _id: id });
  }
}

module.exports = new OptionService();
