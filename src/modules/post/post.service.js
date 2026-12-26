const autoBind = require("auto-bind");
const postModel = require("./post.model");
const optionService = require("../option/option.service");
const { isValidObjectId, Types } = require("mongoose");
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
    const [post] = await this.#model.aggregate([
      { $match: { _id: new Types.ObjectId(id) } },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: {
          path: "$user",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          userMobile: "$user.mobile",
        },
      },
      {
        $project: {
          user: 0,
        },
      },
    ]);
    if (!post) throw new createHttpError.NotFound(postMessages.notFound);
    return post;
  }
  async getCategoryOptions(id) {
    const options = this.#optionService.findByCategoryId(id);
    return options;
  }
  async getAll(option) {
    const posts = this.#model.find({});
    return posts;
  }
  async remove(id) {
    const result = await this.#model.deleteOne({ _id: id });
    return result;
  }
}
module.exports = new PostService();
