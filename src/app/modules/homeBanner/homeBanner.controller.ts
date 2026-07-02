import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IHomeBanner } from './homeBanner.interface';
import { HomeBannerService } from './homeBanner.service';

const addHomeBanner = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  const result = await HomeBannerService.addHomeBanner(data);

  sendResponse<IHomeBanner>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Home Banner added successfully!',
    data: result,
  });
});

const getHomeBanners = catchAsync(async (req: Request, res: Response) => {
  const result = await HomeBannerService.getHomeBanners();

  sendResponse<IHomeBanner[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Home Banners fetched successfully!',
    data: result,
  });
});

const updateHomeBanner = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  const result = await HomeBannerService.updateHomeBanner(id, data);

  sendResponse<IHomeBanner>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Home Banner updated successfully!',
    data: result,
  });
});

export const HomeBannerController = {
  addHomeBanner,
  getHomeBanners,
  updateHomeBanner,
};
