import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { CertificateService } from './certificate.service';

const generateCertificate = catchAsync(async (req: Request, res: Response) => {
  const studentId = req.params.studentId;
  const courseId = req.params.courseId;

  const result = await CertificateService.generateCertificate(
    studentId,
    courseId
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Certificate created successfully !',
    data: result,
  });
});

const checkCertificate = catchAsync(async (req: Request, res: Response) => {
  const certificateId = req.params.certificateId;

  const result = await CertificateService.checkCertificate(certificateId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Certificate found successfully !',
    data: result,
  });
});

export const CertificateController = {
  generateCertificate,
  checkCertificate,
};
