import { Types } from 'mongoose';
import { IAssignment } from '../assignment/assignment.interface';
import { IUser } from '../user/user.interface';
import { ICourse } from '../course/course.interface';

export type IGetAssignment = {
  studentId: Types.ObjectId | IUser;
  courseId: Types.ObjectId | ICourse;
  assignmentId: Types.ObjectId | IAssignment;
  description: string;
};
