import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      min: 3,
      max: 64,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      min: 8,
      max: 64,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "user", "guest"],
      default: "guest",
    },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.generateAuthToken = function () {
  const token = jwt.sign(
    { user: this._id, name: this.name, role: this.role },
    process.env.JWT_SECRET_KEY
  );
  return token;
};

const User = mongoose.model("User", userSchema);

export default User;
