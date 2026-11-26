import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: [1, 'Name must be at least 1 characters long'],
    maxlength: [100, 'Name must be at most 100 characters long']
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true,
    select: false
  },
  role: {
    type: String,
    enum: ["candidate", "recruiter"],
    default: "candidate"
  }
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;