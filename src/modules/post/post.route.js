const authorization = require("../../common/gaurd/authorization.gaurd");
const { upload } = require("../../common/utils/multer");
const postController = require("./post.controller");
const router = require("express").Router();

router.post(
  "/create",
  authorization,
  upload.array("images", 10),
  postController.create,
);
router.get("/create", authorization, postController.createPostForm);
router.get("/my", authorization, postController.findMyPosts);
// router.get("/", postController.find);
router.delete("/:id", authorization, postController.remove);
router.get("/delete/:id", authorization, postController.removeInHtml);
router.get("/:id", postController.showDetailedPost);
router.get("/", postController.allPosts);

module.exports = {
  postRouter: router,
};
