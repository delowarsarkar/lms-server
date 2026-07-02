import { Types } from 'mongoose';
import { ICourse } from '../course/course.interface';

export type IPromoCode = {
  courseId: Types.ObjectId | ICourse;
  promoCode: string;
  discount: number;
  image: string;
};
