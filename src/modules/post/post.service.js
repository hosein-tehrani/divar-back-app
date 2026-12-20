const autoBind = require("auto-bind");
const slugify = require("slugify");
const postModel = require("./post.model");
const createHttpError = require("http-errors");
const PostMessages = require("./post.message");
const { isValidObjectId, Types } = require("mongoose");
const optionModel = require("../option/option.model");
const optionService = require("../option/option.service");

class PostService {
  #model;
  #optionService;
  constructor() {
    autoBind(this);
    this.#model = postModel;
    this.#optionService = optionService;
  }
  async createCat(payload) {
    if (payload?.parent && isValidObjectId(payload.parent)) {
      const existPost = await this.checkExistById(payload.parent);
      payload.parent = existPost._id;
      payload.parents = [
        ...new Set(
          [existPost._id.toString()]
            .concat(existPost.parents.map((id) => id.toString()))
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
  async getCategoryOptions(id) {
    const options = this.#optionService.findByCategoryId(id)
    return options
  }
  async checkExistById(id) {
    const post = await this.#model.findById(id);
    if (!post)
      throw new createHttpError.NotFound(PostMessages.notFound);
    return post;
  }
  async checkExistBySlug(slug) {
    const post = await this.#model.findOne({ slug });
    if (!post)
      throw new createHttpError.NotFound(PostMessages.notFound);
    return post;
  }
  async alreadyExistBySlug(slug) {
    const post = await this.#model.findOne({ slug });
    if (post)
      throw new createHttpError.Conflict(PostMessages.alreadyExistBySlug);
    return null;
  }
}
module.exports = new PostService();
