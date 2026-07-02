import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { IAssignmentResult } from './assignmentResult.interface';
import { AssignmentResultService } from './assignmentResult.service';

const addAssignmentResult = catchAsync(async (req: Request, res: Response) => {
  const result = await AssignmentResultService.addAssignmentResult(req.body);

  sendResponse<IAssignmentResult>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignment added successfully!',
    data: result,
  });
});

const getResultByStudentIdAndCourseID = catchAsync(
  async (req: Request, res: Response) => {
    const studentId = req.params.studentId;
    const courseId = req.params.courseId;

    const result =
      await AssignmentResultService.getResultByStudentIdAndCourseID(
        studentId,
        courseId
      );

    sendResponse<IAssignmentResult>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Assignment fetched successfully!',
      data: result,
    });
  }
);

const getResultsByCourseId = catchAsync(async (req: Request, res: Response) => {
  const courseId = req.params.courseId;
  const result = await AssignmentResultService.getResultsByCourseId(courseId);

  sendResponse<IAssignmentResult[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Assignments fetched successfully!',
    data: result,
  });
});

const updateAssignmentResult = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const payload = req.body;

    const result = await AssignmentResultService.updateAssignmentResult(
      id,
      payload
    );

    sendResponse<IAssignmentResult>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Assignment updated successfully!',
      data: result,
    });
  }
);

const deleteAssignmentResult = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;

    const result = await AssignmentResultService.deleteAssignmentResult(id);

    sendResponse<IAssignmentResult>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Assignment deleted successfully!',
      data: result,
    });
  }
);

export const AssignmentResultController = {
  getResultByStudentIdAndCourseID,
  getResultsByCourseId,
  addAssignmentResult,
  updateAssignmentResult,
  deleteAssignmentResult,
};
