const { Schema, model, Types } = require("mongoose");

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    images: { type: [String], required: false, default: [] },
    category: { type: Types.ObjectId, ref: "Category", required: true },
    province: { type: String, required: true },
    city: { type: String, required: true },
    district: { type: String, required: true },
    cordinates: { type: [Number], required: true },
  },
  {
    timestamps: true,
  },
);

const postModel = model("post", postSchema);

module.exports = postModel;
