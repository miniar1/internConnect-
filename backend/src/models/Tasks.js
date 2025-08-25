import mongoose from "mongoose";
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description:{type:String},
    internship: {type:mongoose.Schema.Types.ObjectId, ref:"Internship", required: true},
    deadline: {type: Date, required: ture},
    status: {
    type: String,
    enum: ["To-do", "In-progress", "Done", "Overdue"],
    default: "To-do"
  }
}, { timestamps: true });
export const Task = mongoose.model("Task", TaskSchema);