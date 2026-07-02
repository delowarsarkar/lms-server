import { Types } from "mongoose";
import { IUser } from "../user/user.interface";
import { ICourse } from "../course/course.interface";
import { IAssignment } from "../assignment/assignment.interface";

export type IAssignmentResult = {
    studentId: Types.ObjectId | IUser;
    courseId: Types.ObjectId | ICourse;
    assignmentId: Types.ObjectId | IAssignment;
    result: number;
    totalNumb: number;
}