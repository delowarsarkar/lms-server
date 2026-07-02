import { Request, RequestHandler, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IQuizzes } from './courseQuiz.interface';
import { QuizService } from './courseQuiz.service';

const addQuiz: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const data = req.body;
    const result = await QuizService.addQuiz(data);

    sendResponse<IQuizzes>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Quiz added successfully!',
      data: result,
    });
  }
);

const getAllQuiz = catchAsync(async (req: Request, res: Response) => {
  const result = await QuizService.getAllQuiz();

  sendResponse<IQuizzes[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Quizzes fetched successfully!',
    data: result,
  });
});

const getSingleQuiz = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;

  const result = await QuizService.getSingleQuiz(courseId);

  sendResponse<IQuizzes>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Quiz fetched successfully!',
    data: result,
  });
});


const updateQuiz = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;
  const quizId = req.params.quizId;
  const data = req.body;

  const result = await QuizService.updateQuiz(courseId, quizId, data);

  sendResponse<IQuizzes>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Quiz updated successfully!',
    data: result,
  });
});

const deleteQuiz = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;
  const quizId = req.params.quizId;

  const result = await QuizService.deleteQuiz(courseId, quizId);

  sendResponse<IQuizzes>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Quiz deleted successfully!',
    data: result,
  });
});

export const QuizController = {
  addQuiz,
  getAllQuiz,
  updateQuiz,
  deleteQuiz,
  getSingleQuiz
};
