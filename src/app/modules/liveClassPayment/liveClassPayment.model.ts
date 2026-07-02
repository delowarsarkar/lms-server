import { Schema, model } from 'mongoose';
import {
  ILiveClassOrder,
  LiveClassOrderModel,
} from './liveClassPayment.interface';

const LiveClassOrderSchema = new Schema<ILiveClassOrder, LiveClassOrderModel>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    liveClassId: {
      type: Schema.Types.ObjectId,
      ref: 'LiveCourse',
      required: true,
    },
    transectionId: {
      type: String,
      required: true,
    },
    sessionkey: {
      type: String,
    },
    paid: {
      type: Boolean,
      required: true,
    },
    amount: {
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

export const LiveClassPayment = model<ILiveClassOrder, LiveClassOrderModel>(
  'LiveClassPayment',
  LiveClassOrderSchema
);
