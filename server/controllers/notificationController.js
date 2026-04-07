const Notification = require('../models/Notification');

// @desc Get all notifications for a user
const getNotifications = async (req, res, next) => {
  try {
    const notifs = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(notifs);
  } catch (error) { next(error); }
};

// @desc Mark a single notification as read
const markAsRead = async (req, res, next) => {
  try {
    const notif = await Notification.findById(req.params.id);
    
    if (!notif) {
      res.status(404); throw new Error('Notification not found');
    }
    if (notif.userId.toString() !== req.user._id.toString()) {
      res.status(401); throw new Error('User not authorized');
    }

    notif.isRead = true;
    await notif.save();
    
    res.json(notif);
  } catch (error) { next(error); }
};

module.exports = { getNotifications, markAsRead };
