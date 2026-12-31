import { Schema, models, model, Types } from "mongoose";

export interface INotification {
  recipient: string; // who recieved it
  actor: string; // who made action
  type: "like" | "comment";
  tweetId?: Types.ObjectId; // link to tweet
  read: boolean; // default: false
  createdAt: Date; //from timestamps: true
}

const NotificationSchema = new Schema<INotification>({
  recipient: { type: String, required: true }, // who recieved it
  actor: { type: String, required: true }, // who made action
  type: { type: String, required: true },
  tweetId: { type: Schema.Types.ObjectId, required: true }, // link to tweet
  read: { type: Boolean, default: false },
  createdAt: { type: Date, required: true },
});

const Notification =
  models.Notification ||
  model<INotification>("Notifications", NotificationSchema);

export default Notification;
