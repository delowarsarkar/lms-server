import { Schema, model } from 'mongoose';
import { AnnouncementModel, IAnnouncement } from './announcement.interface';

const AnnouncementSchema = new Schema<IAnnouncement, AnnouncementModel>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const Announcement = model<IAnnouncement, AnnouncementModel>(
  'Announcement',
  AnnouncementSchema
);
