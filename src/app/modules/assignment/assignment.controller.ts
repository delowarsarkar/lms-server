import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { AssignmentService } from './assignment.service';

const createAssignment = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  const result = await AssignmentService.createAssignment(data);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignment created successfully !',
    data: result,
  });
});

const updateAssignment = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;

  const result = await AssignmentService.updateAssignment(id, data);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignment updated successfully !',
    data: result,
  });
});

const deleteAssignment = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await AssignmentService.deleteAssignment(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignment deleted successfully !',
    data: result,
  });
});

const getSingleAssignment = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await AssignmentService.getSingleAssignment(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignment fetched successfully !',
    data: result,
  });
});

const getAllAssignments = catchAsync(async (req: Request, res: Response) => {
  const result = await AssignmentService.getAllAssignments();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignments fetched successfully !',
    data: result,
  });
});

const getAssignmentByStudentId = catchAsync(async (req: Request, res: Response) => {
  const studentId = req.params.studentId;

  const result = await AssignmentService.getAssignmentByStudentId(studentId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignments fetched successfully !',
    data: result,
  });
})

export const AssignmentController = {
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getSingleAssignment,
  getAllAssignments,
  getAssignmentByStudentId,
};
