import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IQuizResult } from './quizResult.interface';
import { QuizResultService } from './quizResult.service';

const addQuizResult = catchAsync(async (req: Request, res: Response) => {
  const result = await QuizResultService.addQuizResult(req.body);

  sendResponse<IQuizResult>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Result added successfully!',
    data: result,
  });
});

const getResultByStudentIdAndCourseID = catchAsync(
  async (req: Request, res: Response) => {
    const studentId = req.params.studentId;
    const courseId = req.params.courseId;

    const result = await QuizResultService.getResultByStudentIdAndCourseID(
      studentId,
      courseId
    );

    sendResponse<IQuizResult>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Result fetched successfully!',
      data: result,
    });
  }
);

const getResultsByCourseId = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;
  const result = await QuizResultService.getResultsByCourseId(courseId);

  sendResponse<IQuizResult[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Results fetched successfully!',
    data: result,
  });
});

const updateQuizResult = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const payload = req.body;

  const result = await QuizResultService.updateQuizResult(id, payload);

  sendResponse<IQuizResult>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Result updated successfully!',
    data: result,
  });
});

const deleteQuizResult = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await QuizResultService.deleteQuizResult(id);

  sendResponse<IQuizResult>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Result deleted successfully!',
    data: result,
  });
});

export const QuizResultController = {
  getResultByStudentIdAndCourseID,
  addQuizResult,
  getResultsByCourseId,
  updateQuizResult,
  deleteQuizResult,
};
