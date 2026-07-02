import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IQuiz, IQuizzes } from './courseQuiz.interface';
import { Quizzes } from './courseQuiz.model';

const addQuiz = async (payload: IQuizzes) => {
  const { courseId } = payload;

  const isExist = await Quizzes.findOne({ courseId });

  if (isExist) {
    const quizzes = payload.quizzes || [];
    const totalQuizzes = [...(isExist?.quizzes || []), ...quizzes];
    const updatedResult = await Quizzes.updateOne(
      { courseId },
      {
        $set: {
          quizzes: totalQuizzes,
        },
      },
      { new: true }
    );
    if (updatedResult?.modifiedCount > 0) {
      return await Quizzes.findOne({ courseId });
    } else {
      return isExist || null;
    }
  }

  const result = await Quizzes.create(payload);
  return result;
};

const getAllQuiz = async (): Promise<IQuizzes[]> => {
  const result = await Quizzes.find();

  return result;
};

const getSingleQuiz = async (courseId: string): Promise<IQuizzes | null> => {
  const result = await Quizzes.findOne({ courseId });

  return result;
};

const updateQuiz = async (
  courseId: string,
  quizIdToUpdate: string,
  payload: IQuiz
) => {
  const quiz = await Quizzes.findOne({
    courseId: courseId,
    'quizzes._id': quizIdToUpdate,
  });

  if (!quiz) {
    throw new ApiError(httpStatus.NOT_FOUND, 'This course has no quizzes');
  }

  const result = await Quizzes.updateOne(
    { courseId, 'quizzes._id': quizIdToUpdate },
    {
      $set: {
        'quizzes.$.question': payload.question,
        'quizzes.$.options': payload.options,
        'quizzes.$.correctAns': payload.correctAns,
      },
    }
  );

  if (result.modifiedCount === 0) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      'Course not found or no modifications were made'
    );
  } else {
    return await Quizzes.findOne({ courseId });
  }
};

const deleteQuiz = async (
  courseId: string,
  quizIdToDelete: string
): Promise<IQuizzes | null> => {
  const result = await Quizzes.updateOne(
    { courseId },
    { $pull: { quizzes: { _id: quizIdToDelete } } }
  );

  if (result.modifiedCount === 0) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Quiz not found.');
  } else {
    return await Quizzes.findOne({ courseId });
  }
};

export const QuizService = {
  addQuiz,
  getAllQuiz,
  updateQuiz,
  deleteQuiz,
  getSingleQuiz,
};
