const { Schema, model, Types } = require("mongoose");

const optionSchema = new Schema({
  title: { type: String, required: true },
  key: { type: String, required: true },
  guide: { type: String, required: false },
  type: {
    type: String,
    enum: ["number", "string", "array", "boolean"],
    required: true,
  },
  required: {type: Boolean,required: false, default: false},
  list: { type: Array, required: false, default: [] },
  category: { type: Types.ObjectId, ref: "Category", required: true },
});

const optionModel = model("option", optionSchema)
module.exports = optionModel;