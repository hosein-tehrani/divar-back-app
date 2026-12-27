const autoBind = require("auto-bind");
const postService = require("./post.service");
const postMessages = require("./post.message");
const categoryModel = require("./../category/category.model");
const categoryService = require("./../category/category.service");
const provinces = require("../../common/data/provinces.json");
const cities = require("../../common/data/cities.json");
const { Types } = require("mongoose");
class PostController {
  #service;
  #categoryModel;
  #categoryService;
  success_message;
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
      let category = {};
      if (slug) {
        category = await this.#categoryService.checkExistBySlug(slug);
        match = { parent: category._id };
        options = await this.#service.getCategoryOptions(category._id);
      }
      const categories = await this.#categoryModel.aggregate([
        {
          $match: match,
        },
      ]);

      res.render("./pages/panel/create-post.ejs", {
        categories,
        slug,
        options,
        provinces,
        cities,
        category: category._id,
      });
    } catch (error) {
      next(error);
    }
  }
  async create(req, res, next) {
    try {
      const userId = req.user._id;
      const images = req.files?.map((img) => img?.path?.slice(7));
      const {
        post_title: title,
        description: content,
        lat,
        lng,
        province,
        city,
        category,
      } = req.body;
      delete req.body["description"];
      delete req.body["lat"];
      delete req.body["lng"];
      delete req.body["post_title"];
      delete req.body["province"];
      delete req.body["city"];
      delete req.body["images"];
      delete req.body["category"];
      const options = req.body;

      await this.#service.create({
        userId,
        title,
        images,
        content,
        lat,
        lng,
        options,
        cordinates: [lat, lng],
        province,
        city,
        category: new Types.ObjectId(category),
      });
      this.success_message = postMessages.postCreated;
      return res.redirect("/post/my");
    } catch (error) {
      next(error);
    }
  }
  async remove(req, res, next) {
    try {
      const { id } = req.params;
      await this.#service.findById(id);
      await this.#service.remove(id);
      return res.status(200).json({
        message: postMessages.removed,
      });
    } catch (error) {
      next(error);
    }
  }
  async removeInHtml(req, res, next) {
    try {
      const { id } = req.params;
      await this.#service.findById(id);
      await this.#service.remove(id);
      this.success_message = postMessages.removed;
      return res.redirect("/post/my");
    } catch (error) {
      next(error);
    }
  }

  async findMyPosts(req, res, next) {
    try {
      const userId = req.user._id;
      const posts = await this.#service.findMyPosts(userId);
      res.render("./pages/panel/posts.ejs", {
        posts,
        count: posts.length,
        success_message: this.success_message || null,
        error_message: null,
      });
      this.success_message = null;
    } catch (error) {
      next(error);
    }
  }
  async showDetailedPost(req, res, next) {
    try {
      const { id } = req.params;
      const post = await this.#service.findById(id);
      console.log({ post });

      res.locals.layout = "./layouts/website/main.ejs";
      res.render("./pages/home/post.ejs", {
        post,
      });
    } catch (error) {
      next(error);
    }
  }
  async allPosts(req, res, next) {
    try {
      const query = req.query
      const posts = await this.#service.getAll(query);

      res.locals.layout = "./layouts/website/main.ejs";
      res.render("./pages/home/index.ejs", {
        posts,
      });
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new PostController();
