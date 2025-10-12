import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
//   name: {type: String, required: [true, "Name is required"],trim: true,},
  name: {type: String, required: true},
  email: { type:String, required: true, unique: true },
  password: { type: String, required: true }
});

const User= mongoose.model("User", userSchema);
export default User;