const autoBind = require("auto-bind");
const postService = require("./post.service");
const postMessages = require("./post.message");

class PostController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = postService;
  }
  async createPostForm(req,res,next) {
    try {
      res.render("./pages/panel/create-post.ejs")
    } catch (error) {
      next(error)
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
        message: PostMessages.removed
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
