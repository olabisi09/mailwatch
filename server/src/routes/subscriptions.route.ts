import express from "express";
import { SubscriptionModel } from "../models/subscription.model";
import { APIResponse, Subscription } from "../types";
import { errorResponse, successResponse } from "../helpers";

const router = express.Router();

router.get("/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const subscription = await SubscriptionModel.findOne({ email });
    if (!subscription) {
      // use APIResponse
      return res.status(404).json(errorResponse(404, "Subscription not found"));
    }
    return res
      .status(200)
      .json(
        successResponse(200, "Subscription fetched successfully", subscription)
      );
  } catch (error) {
    console.error("Error fetching subscription:", error);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal server error",
    });
  }
});

router.post("/", async (req, res) => {
  const { email, site } = req.body as Subscription;
  if (!email || !site) {
    return res
      .status(400)
      .json(errorResponse(400, "Email and site are required"));
  }

  try {
    const existingSubscription = await SubscriptionModel.findOne({ email });
    if (existingSubscription) {
      return res
        .status(409)
        .json(errorResponse(409, "Subscription already exists"));
    }

    const newSubscription = new SubscriptionModel({
      email,
      site,
    });

    await newSubscription.save();
    return res
      .status(201)
      .json(
        successResponse(
          201,
          "Subscription created successfully",
          newSubscription
        )
      );
  } catch (error) {
    console.error("Error creating subscription:", error);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal server error",
    });
  }
});

router.delete("/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const subscription = await SubscriptionModel.findOneAndDelete({ email });
    if (!subscription) {
      return res.status(404).json(errorResponse(404, "Subscription not found"));
    }
    return res
      .status(200)
      .json(
        successResponse(200, "Subscription deleted successfully", subscription)
      );
  } catch (error) {
    console.error("Error deleting subscription:", error);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal server error",
    });
  }
});

export default router;
