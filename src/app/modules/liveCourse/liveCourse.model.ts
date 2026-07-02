import { Schema, model } from 'mongoose';
import { FileDetails, ILiveCourse, Topic } from './liveCourse.interface';

const fileDetailsSchema = new Schema<FileDetails>({
  title: {
    type: String,
    required: true,
  },
  vurl: {
    type: String,
    required: true,
  },
});

const topicDetailsSchema = new Schema<Topic>({
  topic: {
    type: String,
    required: true,
  },
  details: [fileDetailsSchema],
});

const liveCourseSchema = new Schema<ILiveCourse>(
  {
    title: {
      type: String,
      required: true,
    },
    batch:{
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    instructor: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    estimatedMonths: {
      type: String,
      required: true,
    },
    liveSupport: {
      type: String,
      required: true,
    },
    estimateLiveClass: {
      type: String,
      required: true,
    },
    hours: {
      type: String,
      required: true,
    },
    classDays: {
      type: String,
      required: true,
    },
    liveSupportTime: {
      type: String,
      required: true,
    },
    introVideoUrl: {
      type: String,
      required: true,
    },
    paymentConditions: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number,
    },
    description: {
      type: String,
      required: true,
    },
    published: {
      type: Boolean,
      default: true,
    },
    whatWillYouLearn: {
      type: [String],
      required: true,
    },

    files: [topicDetailsSchema],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const LiveCourse = model<ILiveCourse>('LiveCourse', liveCourseSchema);
