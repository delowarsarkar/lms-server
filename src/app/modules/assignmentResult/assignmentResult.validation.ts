import { z } from 'zod';

const assignmentResultSchema = z.object({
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
    result: z.number({
      required_error: 'Result is required',
    }),
    totalNumb: z.number({
      required_error: 'Total quiz is required',
    }),
  }),
});

const updateAssignmentResultSchema = z.object({
  body: z.object({
    studentId: z.string().optional(),
    courseId: z.string().optional(),
    assignmentId: z.string().optional(),
    result: z.number().optional(),
    totalQuiz: z.number().optional(),
  }),
});

export const AssignmentResultValidation = {
  assignmentResultSchema,
  updateAssignmentResultSchema,
};
