import { Request, RequestHandler, Response } from 'express';
import httpStatus from 'http-status';
import { paginationFields } from '../../../constants/pagination';
import catchAsync from '../../../shared/catchAsync';
import pick from '../../../shared/pick';
import sendResponse from '../../../shared/sendResponse';
import { IWebFeedback } from './webFeedback.interface';
import { WebFeedbackService } from './webFeedback.service';

const addWebFeedback: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const data = req.body;
    const result = await WebFeedbackService.addWebFeedback(data);

    sendResponse<IWebFeedback>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Feedback added successfully!',
      data: result,
    });
  }
);

const getFeedbackByStudentId = catchAsync(
  async (req: Request, res: Response) => {
    const paginationOptions = pick(req.query, paginationFields);
    const studentId = req.params.studentId;

    const result = await WebFeedbackService.getFeedbackByStudentId(
      paginationOptions,
      studentId
    );

    sendResponse<IWebFeedback[]>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Feedback by studentId retrieved successfully !',
      meta: result.meta,
      data: result.data,
    });
  }
);

const updateWebFeedback = catchAsync(async (req: Request, res: Response) => {
  const feedbackId = req.params.feedbackId;
  const updatedData = req.body;

  const result = await WebFeedbackService.updateWebFeedback(
    feedbackId,
    updatedData
  );

  sendResponse<IWebFeedback>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Feedback updated successfully !',
    data: result,
  });
});

const deleteWebFeedback = catchAsync(async (req: Request, res: Response) => {
  const feedbackId = req.params.feedbackId;

  const result = await WebFeedbackService.deleteWebFeedback(feedbackId);

  sendResponse<IWebFeedback>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Feedback deleted successfully !',
    data: result,
  });
});

const getAllWebFeedback = catchAsync(async (req: Request, res: Response) => {
  const result = await WebFeedbackService.getAllWebFeedback();

  sendResponse<IWebFeedback[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Feedbacks fetched successfully !',
    data: result,
  });
});

export const WebFeedbackController = {
  addWebFeedback,
  getFeedbackByStudentId,
  updateWebFeedback,
  deleteWebFeedback,
  getAllWebFeedback,
};
