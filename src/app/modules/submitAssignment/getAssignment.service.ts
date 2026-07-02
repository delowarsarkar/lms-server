import { IGetAssignment } from './getAssignment.interface';
import { GetAssignment } from './getAssignment.model';

const addGetAssignment = async (data: IGetAssignment) => {
  const result = await GetAssignment.create(data);

  return result;
};

const getGetAssignmentByCourseId = async (courseId: string) => {
  const result = await GetAssignment.find({ courseId: courseId })
    .populate('studentId')
    .populate('assignmentId')
    .populate('courseId');

  return result;
};

const getGetAssignmentByStudentId = async (studentId: string) => {
  const result = await GetAssignment.find({ studentId: studentId })
    .populate('studentId')
    .populate('assignmentId')
    .populate('courseId');

  return result;
};

const deleteGetAssignment = async (id: string) => {
  const result = await GetAssignment.findByIdAndDelete(id);

  return result;
};

const updateGetAssignment = async (
  id: string,
  data: Partial<IGetAssignment>
) => {
  const result = await GetAssignment.findByIdAndUpdate(id, data, { new: true });

  return result;
};

export const GetAssignmentService = {
  addGetAssignment,
  deleteGetAssignment,
  updateGetAssignment,
  getGetAssignmentByCourseId,
  getGetAssignmentByStudentId,
};
