import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IQuizResult } from './quizResult.interface';
import { QuizResult } from './quizResult.model';

const addQuizResult = async (payload: IQuizResult): Promise<IQuizResult> => {
  const result = await QuizResult.create(payload);

  return result;
};

const getResultByStudentIdAndCourseID = async (
  studentId: string,
  courseId: string
): Promise<IQuizResult | null> => {
    // console.log(courseId, studentId);
  const result = await QuizResult.findOne({
    $and: [{ studentId: studentId }, { courseId: courseId }],
  });

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Result not found');
  }

  return result;
};

const getResultsByCourseId = async (
  courseId: string
): Promise<IQuizResult[]> => {
  const result = await QuizResult.find({ courseId });
  return result;
};

const updateQuizResult = async (
  id: string,
  payload: Partial<IQuizResult>
): Promise<IQuizResult | null> => {
  const result = await QuizResult.findByIdAndUpdate(id, payload, { new: true });
//   console.log(result);
  return result;
};

const deleteQuizResult = async (id: string): Promise<IQuizResult | null> => {
  const result = await QuizResult.findByIdAndDelete(id);

  return result;
};

export const QuizResultService = {
  addQuizResult,
  getResultByStudentIdAndCourseID,
  getResultsByCourseId,
  updateQuizResult,
  deleteQuizResult,
};
