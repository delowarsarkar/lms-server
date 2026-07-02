import { z } from 'zod';

const getAssignmentZodValidation = z.object({
  body: z.object({
    studentId: z.string({
      required_error: 'Student ID is required',
    }),
    courseId: z.string({
      required_error: 'Course ID is required',
    }),
    assignmentId: z.string({
      required_error: 'Assignment ID is required',
    }),
    description: z.string({
      required_error: 'Description is required',
    }),
  }),
});

const updateGetAssignmentZodValidation = z.object({
  body: z.object({
    studentId: z.string().optional(),
    courseId: z.string().optional(),
    assignmentId: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const GetAssignmentValidation = {
  getAssignmentZodValidation,
  updateGetAssignmentZodValidation
};
