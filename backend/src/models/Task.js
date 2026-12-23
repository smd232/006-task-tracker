// Task.js: the shape of one record in the "tasks" collection
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["Pending", "Done"], default: "Pending" },
  },
  { timestamps: true }
);

// Send "id" to the frontend instead of "_id"
taskSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    return ret;
  },
});

module.exports = mongoose.model("Task", taskSchema);
