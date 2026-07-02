import { Model, Types } from 'mongoose';

export type IAssignment = {
  courseId: Types.ObjectId;
  description: string;
};

export type AssignmentModel = Model<IAssignment, Record<string, unknown>>;
