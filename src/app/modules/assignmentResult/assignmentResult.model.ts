import { Schema, model } from 'mongoose';
import { IAssignmentResult } from './assignmentResult.interface';

const assignmentResultSchema = new Schema<IAssignmentResult>(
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
    result: {
      type: Number,
      required: true,
    },
    totalNumb: {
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

export const AssignmenrResult = model<IAssignmentResult>(
  'AssignmenrResult',
  assignmentResultSchema
);
