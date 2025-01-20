import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
    {
        receiver: {
            type: String,
            required: true,
        },
        sender: {
            type: String,
            required: true,
        },
        doc: {
            type: mongoose.Schema.ObjectId,
            required: true,
        },
        notification: {
            type: String,
            required: true,
        },
        message: {
            type: String,
        },
        isRead: {
            type: Boolean,
            default: false, // Track whether the notification has been read
        },
    },
    { timestamps: true }
);

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
