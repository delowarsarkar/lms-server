import { Model, Types } from 'mongoose';
import { ICourse } from '../course/course.interface';
import { IUser } from '../user/user.interface';

export type ICourseReview = {
  studentId: Types.ObjectId | IUser;
  courseId: Types.ObjectId | ICourse;
  description: string;
  rating: number;
};

export type CourseReviewModel = Model<ICourseReview, Record<string, unknown>>;