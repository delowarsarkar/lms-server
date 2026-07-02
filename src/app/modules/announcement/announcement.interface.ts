import { Model, Types } from 'mongoose';

export type IAnnouncement = {
  courseId: Types.ObjectId;
  description: string;
};

export type AnnouncementModel = Model<IAnnouncement, Record<string, unknown>>;
