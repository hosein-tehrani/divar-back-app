const { Schema, Types, model } = require("mongoose");

const categorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, index: true },
    icon: { type: String, required: true },
    parent: { type: Types.ObjectId, ref: "Category", required: false },
    parents: {
      type: [Types.ObjectId],
      required: false,
      default: [],
    },
  },
  { versionKey: false, id: false, toJSON: { virtuals: true } },
);
categorySchema.virtual("children", {
  ref: "Category",
  localField: "_id",
  foreignField: "parent",
});
function autoPopulate() {
  this.populate([{ path: "children" }]);
}
categorySchema.pre("find", autoPopulate).pre("findOne", autoPopulate);
const categoryModel = model("Category", categorySchema);
module.exports = categoryModel;
