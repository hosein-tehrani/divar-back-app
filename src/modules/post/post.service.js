const autoBind = require("auto-bind");
const postModel = require("./post.model");
const optionService = require("../option/option.service");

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
  async getCategoryOptions(id) {
    const options = this.#optionService.findByCategoryId(id);
    return options;
  }
}
module.exports = new PostService();
