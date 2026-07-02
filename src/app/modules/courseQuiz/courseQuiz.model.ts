import { Schema, model } from 'mongoose';
import {
  IQuiz,
  IQuizzes,
  QuizzesModel,
} from './courseQuiz.interface';

const quizSchema = new Schema<IQuiz>({
  question: {
    type: String,
    required: true,
  },
  options: {
    option1: {
      type: String,
      required: true,
    },
    option2: {
      type: String,
      required: true,
    },
    option3: {
      type: String,
      required: true,
    },
    option4: {
      type: String,
      required: true,
    },
  },
  correctAns: {
    type: String,
    required: true,
  },
});

const QuizzesSchema = new Schema<IQuizzes, QuizzesModel>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    quizzes: [quizSchema],
  },

  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const Quizzes = model<IQuizzes, QuizzesModel>('Quizzes', QuizzesSchema);
