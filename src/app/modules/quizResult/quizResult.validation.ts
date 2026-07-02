import { z } from 'zod';

const quizResultSchema = z.object({
  body: z.object({
    studentId: z.string({
      required_error: 'Student ID is required',
    }),
    courseId: z.string({
      required_error: 'Course ID is required',
    }),
    result: z.number({
      required_error: 'Result is required',
    }),
    totalQuiz: z.number({
      required_error: 'Total quiz is required',
    }),
  }),
});

const updateQuizResultSchema = z.object({
  body: z.object({
    studentId: z.string().optional(),
    courseId: z.string().optional(),
    result: z.number().optional(),
    totalQuiz: z.number().optional(),
  }),
});

export const QuizResultValidation = {
  quizResultSchema,
  updateQuizResultSchema
};
