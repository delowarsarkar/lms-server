import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IPromoCode } from './promoCode.interface';
import { PromoCodeService } from './promoCode.service';

const addPromoCode = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  const result = await PromoCodeService.addPromoCode(data);

  sendResponse<IPromoCode>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'PromoCode added successfully!',
    data: result,
  });
});

const getAllPromoCode = catchAsync(async (req: Request, res: Response) => {
  const result = await PromoCodeService.getAllPromoCode();

  sendResponse<IPromoCode[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'PromoCode fetched successfully!',
    data: result,
  });
});

const getPromoCodeByCourseId = catchAsync(
  async (req: Request, res: Response) => {
    const { courseId } = req.params;

    const result = await PromoCodeService.getPromoCodeByCourseId(courseId);

    sendResponse<IPromoCode>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'PromoCode fetched successfully!',
      data: result,
    });
  }
);

const deletePromoCode = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await PromoCodeService.deletePromoCode(id);

  sendResponse<IPromoCode>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'PromoCode deleted successfully!',
    data: result,
  });
});

export const PromoCodeController = {
  addPromoCode,
  getAllPromoCode,
  getPromoCodeByCourseId,
  deletePromoCode,
};
