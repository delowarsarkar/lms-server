import { Model, Types } from 'mongoose';
import { IUser } from '../user/user.interface';

export type IWebFeedback = {
  studentId: Types.ObjectId | IUser;
  description: string;
  rating: number;
};

export type WebFeedbackModel = Model<IWebFeedback, Record<string, unknown>>;