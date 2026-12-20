const autoBind = require("auto-bind");
const postService = require("./post.service");
const postMessages = require("./post.message");
const categoryModel = require("./../category/category.model");
const categoryService = require("./../category/category.service");
class PostController {
  #service;
  #categoryModel;
  #categoryService;
  constructor() {
    autoBind(this);
    this.#service = postService;
    this.#categoryModel = categoryModel;
    this.#categoryService = categoryService;
  }
  async createPostForm(req, res, next) {
    try {
      let { slug } = req.query;
      let options;
      let match = { parent: null };
      if (slug) {
        const category = await this.#categoryService.checkExistBySlug(slug);
        match = { parent: category._id };
        options = await this.#service.getCategoryOptions(category._id);
      }
      const categories = await this.#categoryModel.aggregate([
        {
          $match: match,
        },
      ]);
      console.log({ options });

      res.render("./pages/panel/create-post.ejs", {
        categories,
        slug,
        options,
      });
    } catch (error) {
      next(error);
    }
  }
  async create(req, res, next) {
    try {
      const { name, icon, parent, slug } = req.body;
      await this.#service.createCat({ name, icon, parent, slug });
      return res.status(201).json({
        message: postMessages.postCreated,
      });
    } catch (error) {
      next(error);
    }
  }
  async remove(req, res, next) {
    try {
      return res.status(200).json({
        message: PostMessages.removed,
      });
    } catch (error) {
      next(error);
    }
  }
  async find(req, res, next) {
    try {
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new PostController();
