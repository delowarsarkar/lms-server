import { Types } from "mongoose";
import { IUser } from "../user/user.interface";
import { ICourse } from "../course/course.interface";

export type IQuizResult = {
    studentId: Types.ObjectId | IUser;
    courseId: Types.ObjectId | ICourse;
    result: number;
    totalQuiz: number;
}