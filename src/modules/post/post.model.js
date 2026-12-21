const { Schema, model, Types } = require("mongoose");

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    images: { type: [String], required: false, default: [] },
    category: { type: Types.ObjectId, ref: "Category", required: true },
    province: { type: String, required: false },
    city: { type: String, required: false },
    cordinates: { type: [Number], required: true },
    options: {type: Object, default: {}}
  },
  {
    timestamps: true,
  },
);

const postModel = model("post", postSchema);

module.exports = postModel;
