const postController = require("./post.controller");
const router = require("express").Router();

router.post("/", postController.create);
router.get("/create", postController.createPostForm);
router.get("/", postController.find);
router.delete("/:id", postController.remove);

module.exports = {
  postRouter: router,
};
