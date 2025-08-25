import mongoose from "mongoose";

const SupervisorSchema = new mongoose.Schema(
  { 
    name: { type: String, required: true },
    phone: {type: Number, require:true },
    email: { type: String, required: true, unique: true },
    interns: [{ type: mongoose.Schema.Types.ObjectId, ref:"Intern" }],
    departement: { type: String },
    photo: { type: String}, 
  },
  { timestamps: true }
);

export const Supervisor = mongoose.model("Supervisor", SupervisorSchema);
