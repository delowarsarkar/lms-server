import { Model, Types } from "mongoose";

type Options = {
  option1: string;
  option2: string;
  option3: string;
  option4: string;
};

export type IQuiz = {
  question: string;
  options: Options;
  correctAns: string;
};

export type IQuizzes = {
  courseId: Types.ObjectId
  quizzes?: IQuiz[]
}


export type QuizzesModel = Model<IQuizzes, Record<string, unknown>>;