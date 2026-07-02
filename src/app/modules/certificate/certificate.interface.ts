import { Model, Types } from 'mongoose';
import { ICourse } from '../course/course.interface';
import { IUser } from '../user/user.interface';

export type ICertificate = {
  studentId: Types.ObjectId | IUser;
  studentEmail: string;
  courseId: Types.ObjectId | ICourse;
  certificateId: string;
  description?: string;
};

export type CertificateModel = Model<ICertificate, Record<string, unknown>>;
