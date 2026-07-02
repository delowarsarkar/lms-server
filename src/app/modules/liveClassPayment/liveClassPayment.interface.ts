import { Model, Types } from 'mongoose';
import { ILiveCourse } from '../liveCourse/liveCourse.interface';

export type ILiveClassPayment = {
  studentEmail: string;
  liveClassId: Types.ObjectId | ILiveCourse;
  price: number;
};

export type ILiveClassOrder = {
  studentId: Types.ObjectId;
  liveClassId: Types.ObjectId | ILiveCourse;
  transectionId: string;
  sessionkey?: string;
  paid: boolean;
  amount: number;
};

export type LiveClassOrderModel = Model<ILiveClassOrder, Record<string, unknown>>;
