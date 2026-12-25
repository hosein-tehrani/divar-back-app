const autoBind = require("auto-bind");
const postModel = require("./post.model");
const optionService = require("../option/option.service");
const { isValidObjectId } = require("mongoose");
const createHttpError = require("http-errors");
const postMessages = require("./post.message");

class PostService {
  #model;
  #optionService;
  constructor() {
    autoBind(this);
    this.#model = postModel;
    this.#optionService = optionService;
  }
  async create(payload) {
    return await this.#model.create(payload);
  }
  async findMyPosts(userId) {
    if (userId && isValidObjectId(userId)) {
      return await this.#model.find({ userId });
    }
    throw new createHttpError.BadRequest(postMessages.invalidRequest);
  }
  async findById(id) {
    const option = await this.#model.findById(id)
    if (!option) throw new createHttpError.NotFound(postMessages.notFound);
    return option;
  }
  async getCategoryOptions(id) {
    const options = this.#optionService.findByCategoryId(id);
    return options;
  }
  async remove(id) {
    const result = await this.#model.deleteOne({ _id: id });
    return result;
  }
}
module.exports = new PostService();
