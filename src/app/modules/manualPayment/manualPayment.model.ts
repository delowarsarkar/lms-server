import { Schema, model } from 'mongoose';
import { IManualPayment } from './manualPayment.interface';

const manualPaymentSchema = new Schema<IManualPayment>({
  studentId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  courseId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'Course',
  },
  transectionId: {
    type: String,
    required: true,
  },
  paid: {
    type: Boolean,
    required: true,
    default: false,
  },
  amount: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  userNumber: {
    type: String,
    required: true,
  },
  merchentNumber: {
    type: String,
  },
  image: {
    type: String,
  },
},
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  });

export const ManualPayment = model<IManualPayment>(
  'ManualPayment',
  manualPaymentSchema
);
