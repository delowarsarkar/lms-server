import httpStatus from 'http-status';
import { SortOrder } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import { IGenericResponse } from '../../../interfaces/common';
import { IPaginationOptions } from '../../../interfaces/pagination';
import { User } from '../user/user.model';
import { courseSearchableFields } from './course.constant';
import { FileDetails, ICourse, ICourseFilters } from './course.interface';
import { Course } from './course.model';

const addCourse = async (courseData: ICourse): Promise<ICourse> => {
  const result = (await Course.create(courseData)).populate('instructor');

  return result;
};

const getSingleCourse = async (id: string): Promise<ICourse | null> => {
  const result = await Course.findById({ _id: id }).populate('instructor');

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course does not exist');
  }

  return result;
};

const getAllCourse = async (
  filters: ICourseFilters,
  paginationOptions: IPaginationOptions
): Promise<IGenericResponse<ICourse[]>> => {
  const { limit, page, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const { searchTerm, rating: ratingData, ...filtersData } = filters;

  const andConditions = [];
  console.log(ratingData);

 if (ratingData) {
   const minRating = parseFloat(ratingData);
   const maxRating = parseInt(ratingData) + 1;
   andConditions.push({
     'rating.total_rating': { $gte: minRating, $lt: maxRating },
   });
 }

  //  partial match
  if (searchTerm) {
    andConditions.push({
      $or: courseSearchableFields.map(field => ({
        [field]: {
          $regex: searchTerm,
          $options: 'i',
        },
      })),
    });
  }

  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }

  const sortConditions: { [key: string]: SortOrder } = {};
  if (sortBy && sortOrder) {
    if (sortOrder === 'asc' || sortOrder === 'desc') {
      sortConditions[sortBy] = sortOrder as SortOrder;
    }
  }
  // console.log(sortBy);
  // console.log(andConditions);
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await Course.find(whereConditions)
    .populate('instructor')
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await Course.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};

const updateCourse = async (
  id: string,
  payload: Partial<ICourse>
): Promise<ICourse | null> => {
  const isBookExist = await Course.findOne({ _id: id });
  if (!isBookExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book does not exist');
  }

  const result = await Course.findOneAndUpdate({ _id: id }, payload, {
    new: true,
  });

  return result;
};

const deleteCourse = async (id: string): Promise<ICourse | null> => {
  const result = await Course.findOneAndDelete({ _id: id });

  return result;
};

// lesson ------------

const addLesson = async (id: string, payload: FileDetails) => {
  const isCourseExit = await Course.findById(id);

  if (!isCourseExit) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found');
  }

  const result = await Course.findOneAndUpdate(
    { _id: id },
    { $push: { lessons: payload } },
    { new: true }
  );

  return result;
};

const deleteLesson = async (id: string, lessonId: string) => {
  const isCourseExit = await Course.findById(id);

  if (!isCourseExit) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found');
  }

  const result = await Course.findOneAndUpdate(
    { _id: id },
    { $pull: { lessons: { _id: lessonId } } },
    { new: true }
  );

  return result;
};

const courseCompleted = async (userId: string, id: string) => {
  const isCourseExit = await Course.findById(id);

  if (!isCourseExit) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found');
  }

  const result = await User.findByIdAndUpdate(
    { _id: userId },
    { $push: { completedCourses: { course: id } } },
    { new: true }
  ).populate('completedCourses.course');

  return result;
};

export const CourseService = {
  addCourse,
  getSingleCourse,
  getAllCourse,
  updateCourse,
  deleteCourse,
  addLesson,
  deleteLesson,
  courseCompleted
};
