import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import { LiveClassPaymentService } from './liveClassPayment.service';
import sendResponse from '../../../shared/sendResponse';
import httpStatus from 'http-status';
import { ILiveClassOrder } from './liveClassPayment.interface';

const paymentOrder = catchAsync(async (req: Request, res: Response) => {
  const order = req.body;

  await LiveClassPaymentService.paymentOrder(order, res);
});

const paymentSuccess = catchAsync(async (req: Request, res: Response) => {
  const { transectionId } = req.query;

  await LiveClassPaymentService.paymentSuccess(transectionId, res);
});

const paymentFail = catchAsync(async (req: Request, res: Response) => {
  const { transectionId } = req.query;

  await LiveClassPaymentService.paymentFail(transectionId, res);
});

const paymentCancel = catchAsync(async (req: Request, res: Response) => {
  const { transectionId } = req.query;

  await LiveClassPaymentService.paymentCancel(transectionId, res);
});

const getSingleOrder = catchAsync(async (req: Request, res: Response) => {
  const transectionId = req.params.transectionId;

  const result = await LiveClassPaymentService.getSingleOrder(transectionId);

  sendResponse<ILiveClassOrder>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Order by transection id fetched successfully',
    data: result,
  });
});

const getOrdersByStudentId = catchAsync(async (req: Request, res: Response) => {
  const studentId = req.params.studentId;

  const result = await LiveClassPaymentService.getOrdersByStudentId(studentId);

  sendResponse<ILiveClassOrder[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Order by student id fetched successfully',
    data: result,
  });
});

const getOrdersByCourseId = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;

  const result = await LiveClassPaymentService.getOrdersByCourseId(courseId);

  sendResponse<ILiveClassOrder[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Order by course id fetched successfully',
    data: result,
  });
});

export const LiveClassPaymentController = {
  paymentOrder,
  paymentSuccess,
  paymentFail,
  getSingleOrder,
  getOrdersByStudentId,
  getOrdersByCourseId,
  paymentCancel,
};
