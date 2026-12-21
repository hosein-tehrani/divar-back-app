const multer = require("multer");
const fs = require("fs");
const path = require("path");
const createHttpError = require("http-errors");
const storage = multer.diskStorage({
  destination(req, file, cb) {
    fs.mkdirSync(path.join(process.cwd(), "public", "uploads"), {
      recursive: true,
    });
    cb(null, "public/uploads");
  },
  filename(req, file, cb) {
    const whitelistFormat = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
    ];
    if (!whitelistFormat.includes(file.mimetype)) {
      cb(new createHttpError.BadRequest("not supported file extention"));
    } else {
      const ext = path.extname(file.originalname);
      const filename = new Date().getTime().toString() + ext;
      cb(null, filename);
    }
  },
});
const upload = multer({
  storage,
  defParamCharset: "utf8",
  limits: {
    fileSize: 5 * 1000 * 1000,
  },
});
module.exports = {
  upload,
};
