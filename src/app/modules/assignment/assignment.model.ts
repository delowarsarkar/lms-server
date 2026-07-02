import { Schema, model } from 'mongoose';
import { AssignmentModel, IAssignment } from './assignment.interface';

const AssignmentSchema = new Schema<IAssignment, AssignmentModel>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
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

export const Assignment = model<IAssignment, AssignmentModel>(
  'Assignment',
  AssignmentSchema
);
