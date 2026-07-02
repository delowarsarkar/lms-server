import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { ManualPaymentService } from './manualPayment.service';

const addManualPayment = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  // if (!req.file || !req.file.filename) {
  //   return sendResponse(res, {
  //     statusCode: httpStatus.BAD_REQUEST,
  //     success: false,
  //     message: 'No file uploaded',
  //   });
  // }

  // const image = req.file.filename;

  const result = await ManualPaymentService.addManualPayment(data);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Manual payment added successfully',
    data: result,
  });
});

const paymentSuccess = catchAsync(async (req: Request, res: Response) => {
  const { orderId } = req.params;

  console.log(orderId);

  const result = await ManualPaymentService.paymentSuccess(orderId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Payment success',
    data: result,
  });
});

const getPayments = catchAsync(async (req: Request, res: Response) => {
  const result = await ManualPaymentService.getPayments();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Get payments successfully',
    data: result,
  });
});

const getPaymentById = catchAsync(async (req: Request, res: Response) => {
  const { paymentId } = req.params;

  const result = await ManualPaymentService.getPaymentById(paymentId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Get payment successfully',
    data: result,
  });
});

export const ManualPaymentController = {
  addManualPayment,
  paymentSuccess,
  getPayments,
  getPaymentById,
};
