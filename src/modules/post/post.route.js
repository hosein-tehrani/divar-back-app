const { upload } = require("../../common/utils/multer");
const postController = require("./post.controller");
const router = require("express").Router();

router.post("/create", upload.any(), postController.create);
router.get("/create", postController.createPostForm);
router.get("/", postController.find);
router.delete("/:id", postController.remove);

module.exports = {
  postRouter: router,
};
