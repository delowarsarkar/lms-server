import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { certificateDescriptionService } from './cerDes.service';

const addCertificateDescription = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await certificateDescriptionService.addCertificateDescription(req.body);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: ' Description added successfully !',
      data: result,
    });
  }
);

const getCertificateDescription = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await certificateDescriptionService.getCertificateDescription();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: ' Description fetched successfully !',
      data: result,
    });
  }
);

const getRandomlyCertificateDescription = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await certificateDescriptionService.getRandomlyCertificateDescription();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Randomly Description fetched successfully !',
      data: result,
    });
  }
);

const deleteCertificateDescription = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await certificateDescriptionService.deleteCertificateDescription(
        req.params.id
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: ' Description deleted successfully !',
      data: result,
    });
  }
);

export const certificateDescriptionController = {
  addCertificateDescription,
  getCertificateDescription,
  getRandomlyCertificateDescription,
  deleteCertificateDescription,
};
