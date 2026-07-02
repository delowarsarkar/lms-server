import { Model, Types } from 'mongoose';
import { IUser } from '../user/user.interface';

export type FileDetails = {
  title: string;
  vurl: string;
};

export type ICourse = {
  title: string;
  price: number;
  thumbnail: string;
  introvdo: string;
  level: string;
  badge: string;
  discountPrice?: number;
  language: string;
  accessibility: string;
  details: {
    description: string;
    certificate_details?: string | null;
    for_whom?: string | null;
  };
  rating: {
    total_rating?: number | null;
    total_people?: number | null;
  };
  totalEnrolled: number;
  totalLessons: number;
  duration: string;
  type: string;
  instructor: Types.ObjectId | IUser;
  category: string;
  files?: [
    {
      title: string;
      details: FileDetails[];
    }
  ];
};

export type CourseModel = Model<ICourse, Record<string, unknown>>;

export type ICourseFilters = {
  searchTerm?: string;
  rating?: string;
  category?: string;
  type?: string;
};
