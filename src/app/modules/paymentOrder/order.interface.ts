import { Model, Types } from 'mongoose';

export type IPaymentData = {
  studentEmail: string;
  courseId: Types.ObjectId;
  price: number;
};

export type IOrder = {
  studentId: Types.ObjectId;
  courseId: Types.ObjectId;
  transectionId: string;
  sessionkey?: string;
  paid: boolean;
  amount: number;
};

export type OrderModel = Model<IOrder, Record<string, unknown>>;
