import { Schema, model } from 'mongoose';
import { IWebFeedback, WebFeedbackModel } from './webFeedback.interface';

const webFeedbackSchema = new Schema<IWebFeedback, WebFeedbackModel>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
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

export const WebFeedback = model<IWebFeedback, WebFeedbackModel>(
  'WebFeedback',
  webFeedbackSchema
);
