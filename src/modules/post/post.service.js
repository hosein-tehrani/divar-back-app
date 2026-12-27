const autoBind = require("auto-bind");
const postModel = require("./post.model");
const optionService = require("../option/option.service");
const { isValidObjectId, Types } = require("mongoose");
const createHttpError = require("http-errors");
const postMessages = require("./post.message");
const categoryModel = require("../category/category.model");

class PostService {
  #model;
  #optionService;
  #categoryModel;
  constructor() {
    autoBind(this);
    this.#model = postModel;
    this.#optionService = optionService;
    this.#categoryModel = categoryModel;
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
  async getAll(options) {
    const { category, search } = options;
    let query = {};
    if (category) {
      const result = await this.#categoryModel.findOne({ slug: category });
      if (result) {
        let children = await this.#categoryModel.find({
          parents: result._id,
        });

        children = children.map((item) => item._id);
        query.category = {
          $in: [result._id, ...children],
        };
        console.log({ category, result, children, query });
      } else {
        return [];
      }
    }
    if (search) {
      let searchReg = new RegExp(search, "ig");
      query["$or"] = [{ title: searchReg }, { content: searchReg }];
    }
    const posts = this.#model.find(
      query,
      {},
      {
        sort: {
          _id: -1, //sort
        },
      },
    );
    return posts;
  }
  async remove(id) {
    const result = await this.#model.deleteOne({ _id: id });
    return result;
  }
}
module.exports = new PostService();
