import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { Orders } from '../paymentOrder/order.model';
import { IAssignment } from './assignment.interface';
import { Assignment } from './assignment.model';

const createAssignment = async (data: IAssignment): Promise<IAssignment> => {
  const result = await Assignment.create(data);

  return result;
};

const updateAssignment = async (
  id: string,
  data: Partial<IAssignment>
): Promise<IAssignment | null> => {
  const result = await Assignment.findByIdAndUpdate(id, data, { new: true });

  return result;
};

const deleteAssignment = async (id: string): Promise<IAssignment | null> => {
  const result = await Assignment.findByIdAndDelete(id);
  return result;
};

const getSingleAssignment = async (id: string): Promise<IAssignment | null> => {
  const result = await Assignment.findById(id);

  return result;
};

const getAllAssignments = async (): Promise<IAssignment[]> => {
  const result = await Assignment.find();
  return result;
};

const getAssignmentByStudentId = async (
  studentId: string
): Promise<IAssignment[]> => {
  const inOrder = await Orders.find({ studentId }, { courseId: 1, _id: 0 });
  // console.log(inOrder);

  if (!inOrder.length || inOrder.length === 0) {
    throw new ApiError(httpStatus.NOT_FOUND, 'This user hasn not bought any course yet');
  }

  const AssignmentstsByCourseID: IAssignment[] = [];

  for (let i = 0; i < inOrder.length; i++) {
    const courseId = inOrder[i]?.courseId.toString();
    // console.log(courseId , i);

    const assignment = await Assignment.findOne({ courseId: courseId }).populate('courseId');

    if (assignment) {
      AssignmentstsByCourseID.push(assignment);
    }
  }

  // console.log(AssignmentstsByCourseID);
  return AssignmentstsByCourseID;
};


export const AssignmentService = {
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getSingleAssignment,
  getAllAssignments,
  getAssignmentByStudentId,
};
