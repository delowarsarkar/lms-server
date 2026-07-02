import { Schema, model } from 'mongoose';
import { IGetAssignment } from './getAssignment.interface';

const getAssignmentSchema = new Schema<IGetAssignment>(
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
    assignmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Assignment',
      required: true,
    },
    description: {
      type: String,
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

export const GetAssignment = model<IGetAssignment>('GetAssignment', getAssignmentSchema);
