import { Model, Types } from 'mongoose';
import { ICourse } from '../course/course.interface';
import { ILiveCourse } from '../liveCourse/liveCourse.interface';

export type ICompleted = {
  course: Types.ObjectId | ICourse;
}

export type ISocialAccounts = {
  facebook?: string;
  linkedIn?: string;
  twitter?: string;
  website?: string;
};

type IEnrolled = {
  courseId: Types.ObjectId | ICourse;
}

export type IEnrolledLiveClass = {
  liveCourseId: Types.ObjectId | ILiveCourse;
  topics?: string[];
};

export type IUser = {
  name: string;
  email: string;
  emailVerified: boolean; // *not provide from frontend
  role: 'user' | 'student' | 'instructor' | 'super_admin'; // *not provide from frontend

  password?: string; //! another api for update
  phoneNumber?: string;
  profileImg?: string;
  address?: string;
  skill?: string;
  gender?: 'Male' | 'Female' | 'Others';
  age?: string;
  bio?: string;
  enrolledCourses?: IEnrolled[];
  enrolledLiveClass?: IEnrolledLiveClass[];
  completedCourses?: ICompleted[];

  socialAcc?: ISocialAccounts;
};

export type UserModel = Model<IUser, Record<string, unknown>>;

export type UserToAdmin = {
  role: string;
};


export type IPasswordChange = {
  oldPassword: string;
  newPassword: string;
};
