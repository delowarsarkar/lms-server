import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IAssignmentResult } from './assignmentResult.interface';
import { AssignmenrResult } from './assignmentResult.model';

const addAssignmentResult = async (
  payload: IAssignmentResult
): Promise<IAssignmentResult> => {
  const result = await AssignmenrResult.create(payload);

  return result;
};

const getResultByStudentIdAndCourseID = async (
  studentId: string,
  courseId: string
): Promise<IAssignmentResult | null> => {
  // console.log(courseId, studentId);
  const result = await AssignmenrResult.findOne({
    $and: [{ studentId: studentId }, { courseId: courseId }],
  })
    .populate('studentId')
    .populate('courseId')

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Result not found');
  }

  return result;
};

const getResultsByCourseId = async (
  courseId: string
): Promise<IAssignmentResult[]> => {
  const result = await AssignmenrResult.find({ courseId })
    .populate('studentId')
    .populate('courseId');
  return result;
};

const updateAssignmentResult = async (
  id: string,
  payload: Partial<IAssignmentResult>
): Promise<IAssignmentResult | null> => {
  const result = await AssignmenrResult.findByIdAndUpdate(id, payload, {
    new: true,
  })
    .populate('studentId')
    .populate('courseId')
    .populate('assignmentId');
  //   console.log(result);
  return result;
};

const deleteAssignmentResult = async (
  id: string
): Promise<IAssignmentResult | null> => {
  const result = await AssignmenrResult.findByIdAndDelete(id);

  return result;
};

export const AssignmentResultService = {
  getResultByStudentIdAndCourseID,
  getResultsByCourseId,
  addAssignmentResult,
  updateAssignmentResult,
  deleteAssignmentResult,
};
