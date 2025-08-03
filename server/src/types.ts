import { Document } from "mongoose";

export interface APIResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
}
export interface Subscription extends Document {
  email: string;
  subscribed: boolean;
  site: string;
  unsubscribeLink?: string;
}
