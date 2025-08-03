import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribed: { type: Boolean, default: true },
  site: { type: String, required: true },
  unsubscribeLink: { type: String },
});

export const SubscriptionModel = mongoose.model(
  "Subscription",
  subscriptionSchema
);
