import { Types } from "mongoose";
import { IUser } from "../user/user.interface";

export type FileDetails = {
  _id?: Types.ObjectId;
  title: string;
  vurl: string;
};

export type Topic = {
  _id?: Types.ObjectId;
  topic: string;
  details?: FileDetails[];
};

export type ILiveCourse = {
  title: string;
  batch: string;
  thumbnail: string;
  instructor: Types.ObjectId | IUser;
  estimatedMonths: string;
  liveSupport: string;
  estimateLiveClass: string;
  hours: string;
  classDays: string;
  liveSupportTime: string;
  introVideoUrl: string;
  paymentConditions: string;
  price: number;
  discountPrice?: number;
  description: string;
  published: boolean;
  whatWillYouLearn: string[];

  files?: Topic[];
};