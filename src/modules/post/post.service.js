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
  async getCategoryOptions(id) {
    const options = this.#optionService.findByCategoryId(id);
    return options;
  }
}
module.exports = new PostService();
