import mongoose, { Schema, models, model } from "mongoose";

export interface User {
  username: string;
  email: string;
  password: string;
}

const UserSchema = new Schema<User>({
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
});
