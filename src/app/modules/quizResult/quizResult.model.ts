import { Schema, model } from 'mongoose';
import { IQuizResult } from './quizResult.interface';

const quizSchema = new Schema<IQuizResult>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    result: {
      type: Number,
      required: true,
    },
    totalQuiz: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const QuizResult = model<IQuizResult>('QuizResult', quizSchema);
