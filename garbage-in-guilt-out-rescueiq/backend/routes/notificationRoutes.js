
import express from "express";
import Notification from "../models/Notification.js";

const router = express.Router();

// GET: Retrieve notification history
router.get("/", async (req, res) => {
  try {
    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      count: notifications.length,
      notifications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve notifications."
    });
  }
});

// POST: Create a notification after an NGO match
router.post("/", async (req, res) => {
  try {
    const {
      title,
      message,
      foodName,
      ngoName
    } = req.body;

    if (!title || !message || !foodName || !ngoName) {
      return res.status(400).json({
        success: false,
        message: "All notification fields are required."
      });
    }

    const notification = await Notification.create({
      title,
      message,
      foodName,
      ngoName
    });

    res.status(201).json({
      success: true,
      message: "Notification saved successfully.",
      notification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to save notification."
    });
  }
});

// PATCH: Mark a notification as read
router.patch("/:id/read", async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true, runValidators: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found."
      });
    }

    res.json({
      success: true,
      notification
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to update notification."
    });
  }
});

export default router;
