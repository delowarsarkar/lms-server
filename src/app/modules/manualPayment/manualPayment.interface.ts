import { Types } from 'mongoose';

export type IManualPayment = {
  studentId: Types.ObjectId;
  courseId: Types.ObjectId;
  transectionId: string;
  paid: boolean;
  amount: number;
  paymentMethod: string;
  userNumber: string;
  merchentNumber: string;
  image: string;
};
