import { Request, RequestHandler, Response } from 'express';
import httpStatus from 'http-status';
import { paginationFields } from '../../../constants/pagination';
import catchAsync from '../../../shared/catchAsync';
import pick from '../../../shared/pick';
import sendResponse from '../../../shared/sendResponse';
import { courseFilterableFields } from './course.constant';
import { ICourse } from './course.interface';
import { CourseService } from './course.service';
import { IUser } from '../user/user.interface';

const addCourse: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const data = req.body;
    const result = await CourseService.addCourse(data);

    sendResponse<ICourse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Course added successfully!',
      data: result,
    });
  }
);

const getSingleCourse: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await CourseService.getSingleCourse(id);

    sendResponse<ICourse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Course retrieved successfully!',
      data: result,
    });
  }
);

const getAllCourse = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, courseFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await CourseService.getAllCourse(filters, paginationOptions);

  sendResponse<ICourse[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Courses retrieved successfully !',
    meta: result.meta,
    data: result.data,
  });
});

const updateCourse = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const updatedData = req.body;

  const result = await CourseService.updateCourse(id, updatedData);

  sendResponse<ICourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course updated successfully !',
    data: result,
  });
});

const deleteCourse = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await CourseService.deleteCourse(id);

  sendResponse<ICourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course deleted successfully !',
    data: result,
  });
});

const addLesson = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;

  const result = await CourseService.addLesson(id, data);

  sendResponse<ICourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Lesson added successfully !',
    data: result,
  });
});

const deleteLesson = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;
  const lessonId = req.params.lessonId;

  const result = await CourseService.deleteLesson(courseId, lessonId);

  sendResponse<ICourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Lesson deleted successfully !',
    data: result,
  });
});

const courseCompleted = catchAsync(async (req: Request, res: Response) => {
  const userId = req.params.userId;
  const courseId = req.params.courseId;

  const result = await CourseService.courseCompleted(userId, courseId);

  sendResponse<IUser>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course completed successfully !',
    data: result,
  });
});

export const CourseController = {
  addCourse,
  getSingleCourse,
  getAllCourse,
  updateCourse,
  deleteCourse,
  addLesson,
  deleteLesson,
  courseCompleted,
};
