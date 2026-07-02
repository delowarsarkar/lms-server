import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IGetAssignment } from './getAssignment.interface';
import { GetAssignmentService } from './getAssignment.service';

const addGetAssignment = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await GetAssignmentService.addGetAssignment(data);

  sendResponse<IGetAssignment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Your assignment added successfully!',
    data: result,
  });
});

const getGetAssignmentByCourseId = catchAsync(
  async (req: Request, res: Response) => {
    const courseId = req.params.courseId;
    const result = await GetAssignmentService.getGetAssignmentByCourseId(
      courseId
    );

    sendResponse<IGetAssignment[]>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Your course wise assignment fetched successfully!',
      data: result,
    });
  }
);

const getGetAssignmentByStudentId = catchAsync(
  async (req: Request, res: Response) => {
    const studentId = req.params.studentId;
    const result = await GetAssignmentService.getGetAssignmentByStudentId(
      studentId
    );

    sendResponse<IGetAssignment[]>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Your student wise assignment fetched successfully!',
      data: result,
    });
  }
);

const deleteGetAssignment = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await GetAssignmentService.deleteGetAssignment(id);

  sendResponse<IGetAssignment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Your assignment deleted successfully!',
    data: result,
  });
});

const updateGetAssignment = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await GetAssignmentService.updateGetAssignment(id, data);

  sendResponse<IGetAssignment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Your assignment updated successfully!',
    data: result,
  });
});

export const GetAssignmentController = {
  addGetAssignment,
  deleteGetAssignment,
  updateGetAssignment,
  getGetAssignmentByCourseId,
  getGetAssignmentByStudentId,
};
