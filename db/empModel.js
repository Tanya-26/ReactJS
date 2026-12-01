const mongoose = require("mongoose");

const empSchema = new mongoose.Schema(
  {
    _id: {
      type: Number,
      required: true,
      min: 0,
      max: 1000,
    },
    name: {
      type: String,
      minlength: 3,
      maxlength: 50,
    },
    position: {
      type: String,
      default: "Software engineer",
    },
    address: String,
  },
  {
    timestamps: true,
  },
);

const emp = mongoose.model("emp", empSchema, "emp");
module.exports = emp;
