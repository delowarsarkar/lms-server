import z from 'zod';

const addFeedbackSchema = z.object({
  body: z.object({
    studentId: z.string({
      required_error: 'Student ID is required.',
    }),
    description: z.string({
      required_error: 'Description is required.',
    }),
    rating: z.number({
      required_error: 'Rating is required.',
    }),
  }),
});

const updateFeedbackSchema = z.object({
  body: z.object({
    studentId: z.string().optional(),
    description: z.string().optional(),
    rating: z.number().optional(),
  }),
});

export const WebFeedbackValidation = {
  addFeedbackSchema,
  updateFeedbackSchema
};
